import express from 'express';
import multer from 'multer';
import Submission from '../models/Submission.js';
import { computeHash } from '../utils/hashUtils.js';
import { registerOnBlockchain, verifyOnBlockchain } from '../blockchain/blockchainService.js';
import { detectPlagiarism } from '../services/plagiarismService.js';
import { parseDocument } from '../utils/documentParser.js';

const router = express.Router();

// Configure multer for file uploads
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024 // 10MB limit
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = ['.pdf', '.docx', '.txt'];
    const ext = file.originalname.toLowerCase().substring(file.originalname.lastIndexOf('.'));
    if (allowedTypes.includes(ext)) {
      cb(null, true);
    } else {
      cb(new Error('Only PDF, DOCX, and TXT files are allowed'));
    }
  }
});

// In-memory storage fallback
const inMemorySubmissions = [];

// Test parse endpoint
router.get('/parse-test', (req, res) => {
  res.json({ message: 'Parse endpoint is working!' });
});

// Parse document endpoint
router.post('/parse', upload.single('file'), async (req, res) => {
  try {
    console.log('📄 Parse endpoint hit!');
    
    if (!req.file) {
      console.log('❌ No file in request');
      return res.status(400).json({ error: 'No file uploaded' });
    }

    console.log('✅ File received:', req.file.originalname, req.file.size, 'bytes');
    const parsed = await parseDocument(req.file);
    
    console.log('✅ Parse successful');
    res.json({
      success: true,
      data: parsed
    });

  } catch (error) {
    console.error('❌ Parse error:', error);
    res.status(500).json({ error: error.message || 'Failed to parse document' });
  }
});

// Submit new content
router.post('/', async (req, res) => {
  try {
    const { title, author, content } = req.body;

    if (!title || !author || !content) {
      return res.status(400).json({ error: 'Title, author, and content required' });
    }

    // Compute hash
    const contentHash = computeHash(content);

    // Check if hash already exists
    const existing = inMemorySubmissions.find(s => s.contentHash === contentHash);
    if (existing) {
      return res.status(409).json({ 
        error: 'Content already submitted',
        originalSubmission: existing
      });
    }

    // Create submission
    const submission = {
      _id: Date.now().toString(),
      title,
      author,
      content,
      contentHash,
      blockchainTxHash: null,
      timestamp: new Date(),
      plagiarismScore: 0,
      matches: []
    };

    inMemorySubmissions.push(submission);

    // Register on blockchain (skip if not configured)
    if (process.env.CONTRACT_ADDRESS && process.env.PRIVATE_KEY) {
      try {
        const txHash = await registerOnBlockchain(contentHash, `${title} by ${author}`);
        submission.blockchainTxHash = txHash;
      } catch (err) {
        console.warn('⚠️ Blockchain registration skipped:', err.message);
      }
    }

    // Run plagiarism detection
    const matches = detectPlagiarism(content, submission._id, inMemorySubmissions);
    submission.matches = matches;
    submission.plagiarismScore = matches.length > 0 ? Math.max(...matches.map(m => m.similarity)) : 0;

    res.status(201).json({
      message: 'Submission registered successfully',
      submission: {
        id: submission._id,
        title: submission.title,
        author: submission.author,
        contentHash: submission.contentHash,
        blockchainTxHash: submission.blockchainTxHash,
        plagiarismScore: submission.plagiarismScore,
        matches: submission.matches,
        timestamp: submission.timestamp
      }
    });

  } catch (error) {
    console.error('Submission error:', error);
    res.status(500).json({ error: 'Failed to process submission' });
  }
});

// Get all submissions
router.get('/', async (req, res) => {
  try {
    const submissions = inMemorySubmissions.map(s => ({
      _id: s._id,
      title: s.title,
      author: s.author,
      contentHash: s.contentHash,
      blockchainTxHash: s.blockchainTxHash,
      timestamp: s.timestamp,
      plagiarismScore: s.plagiarismScore,
      matches: s.matches
    }));
    res.json(submissions);
  } catch (error) {
    console.error('Fetch error:', error);
    res.status(500).json({ error: 'Failed to fetch submissions' });
  }
});

// Get submission by ID
router.get('/:id', async (req, res) => {
  try {
    const submission = inMemorySubmissions.find(s => s._id === req.params.id);
    if (!submission) {
      return res.status(404).json({ error: 'Submission not found' });
    }
    res.json(submission);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch submission' });
  }
});

// Generate NFT Certificate
router.get('/:id/certificate', async (req, res) => {
  try {
    console.log('Certificate request for ID:', req.params.id);
    const submission = inMemorySubmissions.find(s => s._id === req.params.id);
    
    if (!submission) {
      console.log('Submission not found');
      return res.status(404).json({ error: 'Submission not found' });
    }

    console.log('Submission found:', submission.title, 'Score:', submission.plagiarismScore);

    // Only generate certificate if plagiarism score is below 20%
    if (submission.plagiarismScore > 0.2) {
      console.log('Score too high for certificate');
      return res.status(400).json({ 
        error: 'Certificate not available',
        message: `Plagiarism score is ${(submission.plagiarismScore * 100).toFixed(1)}%. Must be below 20% to receive certificate.`
      });
    }

    const { generateCertificateMetadata } = await import('../utils/certificateGenerator.js');
    const certificate = generateCertificateMetadata(submission);
    
    console.log('Certificate generated successfully');

    res.json({
      eligible: true,
      certificate,
      message: 'Congratulations! Your content is original.'
    });

  } catch (error) {
    console.error('Certificate generation error:', error);
    res.status(500).json({ error: 'Failed to generate certificate', details: error.message });
  }
});

// Download Certificate as JSON
router.get('/:id/certificate/download', async (req, res) => {
  try {
    const submission = inMemorySubmissions.find(s => s._id === req.params.id);
    if (!submission) {
      return res.status(404).json({ error: 'Submission not found' });
    }

    if (submission.plagiarismScore > 0.2) {
      return res.status(400).json({ 
        error: 'Certificate not available',
        message: `Plagiarism score too high: ${(submission.plagiarismScore * 100).toFixed(1)}%`
      });
    }

    const { generateCertificateMetadata } = await import('../utils/certificateGenerator.js');
    const certificate = generateCertificateMetadata(submission);

    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Content-Disposition', `attachment; filename="certificate-${submission.title}-${submission.author}.json"`);
    res.send(JSON.stringify(certificate, null, 2));

  } catch (error) {
    console.error('Certificate download error:', error);
    res.status(500).json({ error: 'Failed to download certificate' });
  }
});

// Download Certificate as JPG with QR Code
router.get('/:id/certificate/download-jpg', async (req, res) => {
  try {
    const submission = inMemorySubmissions.find(s => s._id === req.params.id);
    if (!submission) {
      return res.status(404).json({ error: 'Submission not found' });
    }

    if (submission.plagiarismScore > 0.2) {
      return res.status(400).json({ 
        error: 'Certificate not available',
        message: `Plagiarism score too high: ${(submission.plagiarismScore * 100).toFixed(1)}%`
      });
    }

    const { generateCertificateMetadata } = await import('../utils/certificateGenerator.js');
    const { generateCertificateJPG } = await import('../utils/certificateImageGenerator.js');
    
    const certificate = generateCertificateMetadata(submission);
    const imageBuffer = await generateCertificateJPG(submission, certificate);

    res.setHeader('Content-Type', 'image/png');
    res.setHeader('Content-Disposition', `attachment; filename="certificate-${submission.title}-${submission.author}.png"`);
    res.send(imageBuffer);

  } catch (error) {
    console.error('Certificate JPG download error:', error);
    res.status(500).json({ error: 'Failed to download certificate image', details: error.message });
  }
});

// Verify submission on blockchain
router.get('/:id/verify', async (req, res) => {
  try {
    const submission = inMemorySubmissions.find(s => s._id === req.params.id);
    if (!submission) {
      return res.status(404).json({ error: 'Submission not found' });
    }

    if (!process.env.CONTRACT_ADDRESS) {
      return res.status(400).json({ error: 'Blockchain not configured' });
    }

    const blockchainData = await verifyOnBlockchain(submission.contentHash);

    res.json({
      submission: {
        id: submission._id,
        teamName: submission.teamName,
        contentHash: submission.contentHash,
        timestamp: submission.timestamp
      },
      blockchain: blockchainData,
      verified: blockchainData.hash === submission.contentHash
    });

  } catch (error) {
    res.status(500).json({ error: 'Verification failed' });
  }
});

export default router;
