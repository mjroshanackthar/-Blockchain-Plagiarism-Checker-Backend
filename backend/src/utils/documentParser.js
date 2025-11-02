/**
 * Extract text from PDF
 */
async function extractFromPDF(buffer) {
  try {
    // Dynamic import for pdf-parse
    const pdfParseModule = await import('pdf-parse');
    const pdfParse = pdfParseModule.default || pdfParseModule;
    const data = await pdfParse(buffer);
    return data.text;
  } catch (error) {
    console.error('PDF parse error:', error);
    throw new Error('Failed to parse PDF: ' + error.message);
  }
}

/**
 * Extract text from DOCX
 */
async function extractFromDOCX(buffer) {
  try {
    const mammoth = await import('mammoth');
    const result = await mammoth.default.extractRawText({ buffer });
    return result.value;
  } catch (error) {
    console.error('DOCX parse error:', error);
    throw new Error('Failed to parse DOCX: ' + error.message);
  }
}

/**
 * Extract title from text (first non-empty line or first heading)
 */
function extractTitle(text) {
  const lines = text.split('\n').map(line => line.trim()).filter(line => line.length > 0);
  
  // Get first substantial line (likely the title)
  const title = lines[0] || 'Untitled Document';
  
  // Clean up title (remove extra spaces, limit length)
  return title.substring(0, 200).trim();
}

/**
 * Extract authors from text
 * Looks for common patterns like "by", "Author:", "Authors:", etc.
 */
function extractAuthors(text) {
  const lines = text.split('\n').map(line => line.trim());
  
  // Common author patterns
  const patterns = [
    /^(?:by|author[s]?:?)\s*(.+)$/i,
    /^(.+?)\s*(?:and|,)\s*(.+?)$/i,
  ];
  
  // Check first 10 lines for author information
  for (let i = 0; i < Math.min(10, lines.length); i++) {
    const line = lines[i];
    
    // Skip title line
    if (i === 0) continue;
    
    // Check if line matches author pattern
    for (const pattern of patterns) {
      const match = line.match(pattern);
      if (match) {
        return match[1].trim().substring(0, 200);
      }
    }
    
    // If line looks like names (contains commas or "and")
    if (line.includes(',') || line.toLowerCase().includes(' and ')) {
      // Check if it's not too long (likely authors, not abstract)
      if (line.length < 150 && line.length > 10) {
        return line.substring(0, 200);
      }
    }
  }
  
  return 'Unknown Author';
}

/**
 * Parse document and extract metadata
 */
export async function parseDocument(file) {
  try {
    const buffer = file.buffer;
    const filename = file.originalname.toLowerCase();
    
    console.log('Parsing file:', filename, 'Size:', buffer.length, 'bytes');
    
    let text = '';
    
    // Extract text based on file type
    if (filename.endsWith('.txt')) {
      text = buffer.toString('utf-8');
      console.log('✅ TXT parsed successfully');
    } else if (filename.endsWith('.pdf')) {
      text = await extractFromPDF(buffer);
      console.log('✅ PDF parsed successfully');
    } else if (filename.endsWith('.docx')) {
      text = await extractFromDOCX(buffer);
      console.log('✅ DOCX parsed successfully');
    } else {
      throw new Error('Unsupported file format. Please upload PDF, DOCX, or TXT');
    }
    
    console.log('Extracted text length:', text.length);
    
    if (!text || text.trim().length === 0) {
      throw new Error('No text content found in document');
    }
    
    // Extract metadata
    const title = extractTitle(text);
    const author = extractAuthors(text);
    const content = text.substring(0, 50000); // Limit content to 50k chars
    
    console.log('Parsed - Title:', title, 'Author:', author);
    
    return {
      title,
      author,
      content,
      wordCount: text.split(/\s+/).filter(w => w.length > 0).length,
      charCount: text.length
    };
  } catch (error) {
    console.error('Document parse error:', error);
    throw error;
  }
}
