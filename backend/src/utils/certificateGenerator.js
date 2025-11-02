/**
 * Generate NFT Certificate metadata for original content
 */
export function generateCertificateMetadata(submission) {
  return {
    name: `INNOVATORS BLOCKCHAIN PLAGIARISM VERIFIED CERTIFICATION`,
    description: `This certificate verifies that "${submission.title}" by ${submission.author} has been verified as original content with a plagiarism score of ${(submission.plagiarismScore * 100).toFixed(1)}%. Verified on blockchain.`,
    image: `data:image/svg+xml;base64,${generateCertificateSVG(submission)}`,
    attributes: [
      {
        trait_type: "Project Title",
        value: submission.title
      },
      {
        trait_type: "Author",
        value: submission.author
      },
      {
        trait_type: "Plagiarism Score",
        value: `${(submission.plagiarismScore * 100).toFixed(1)}%`
      },
      {
        trait_type: "Verification Status",
        value: "VERIFIED ORIGINAL"
      },
      {
        trait_type: "Content Hash",
        value: submission.contentHash
      },
      {
        trait_type: "Blockchain TX",
        value: submission.blockchainTxHash || "N/A"
      },
      {
        trait_type: "Verification Date",
        value: new Date(submission.timestamp).toLocaleDateString()
      },
      {
        trait_type: "Certificate ID",
        value: submission._id
      }
    ],
    external_url: submission.blockchainTxHash 
      ? `http://127.0.0.1:8545/tx/${submission.blockchainTxHash}`
      : null
  };
}

/**
 * Generate SVG certificate image
 */
function generateCertificateSVG(submission) {
  const svg = `
    <svg width="1000" height="700" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#667eea;stop-opacity:1" />
          <stop offset="100%" style="stop-color:#764ba2;stop-opacity:1" />
        </linearGradient>
        <filter id="shadow">
          <feDropShadow dx="0" dy="4" stdDeviation="4" flood-opacity="0.3"/>
        </filter>
      </defs>
      
      <rect width="1000" height="700" fill="url(#grad)"/>
      
      <rect x="50" y="50" width="900" height="600" fill="white" rx="20" filter="url(#shadow)"/>
      
      <!-- Border decoration -->
      <rect x="70" y="70" width="860" height="560" fill="none" stroke="#667eea" stroke-width="3" rx="15"/>
      <rect x="80" y="80" width="840" height="540" fill="none" stroke="#764ba2" stroke-width="1" rx="12"/>
      
      <!-- Title -->
      <text x="500" y="130" font-family="Arial, sans-serif" font-size="32" font-weight="bold" text-anchor="middle" fill="#667eea">
        INNOVATORS BLOCKCHAIN
      </text>
      <text x="500" y="165" font-family="Arial, sans-serif" font-size="28" font-weight="bold" text-anchor="middle" fill="#764ba2">
        PLAGIARISM VERIFIED CERTIFICATION
      </text>
      
      <!-- Verified Stamp -->
      <circle cx="850" cy="150" r="50" fill="#28a745" opacity="0.1"/>
      <text x="850" y="145" font-family="Arial, sans-serif" font-size="16" font-weight="bold" text-anchor="middle" fill="#28a745">
        ✓ VERIFIED
      </text>
      <text x="850" y="165" font-family="Arial, sans-serif" font-size="10" text-anchor="middle" fill="#28a745">
        ORIGINAL
      </text>
      
      <!-- Content -->
      <text x="500" y="230" font-family="Arial, sans-serif" font-size="18" text-anchor="middle" fill="#666">
        This is to certify that
      </text>
      
      <!-- Project Title -->
      <text x="500" y="280" font-family="Arial, sans-serif" font-size="36" font-weight="bold" text-anchor="middle" fill="#333">
        "${escapeXml(submission.title)}"
      </text>
      
      <!-- Author -->
      <text x="500" y="330" font-family="Arial, sans-serif" font-size="20" text-anchor="middle" fill="#666">
        by
      </text>
      <text x="500" y="365" font-family="Arial, sans-serif" font-size="28" font-weight="bold" text-anchor="middle" fill="#667eea">
        ${escapeXml(submission.author)}
      </text>
      
      <!-- Verification Details -->
      <text x="500" y="420" font-family="Arial, sans-serif" font-size="18" text-anchor="middle" fill="#666">
        has been verified as original content with
      </text>
      
      <text x="500" y="470" font-family="Arial, sans-serif" font-size="56" font-weight="bold" text-anchor="middle" fill="#28a745">
        ${(submission.plagiarismScore * 100).toFixed(1)}%
      </text>
      
      <text x="500" y="500" font-family="Arial, sans-serif" font-size="20" text-anchor="middle" fill="#666">
        Plagiarism Score
      </text>
      
      <!-- Blockchain Info -->
      <rect x="150" y="540" width="700" height="60" fill="#f8f9fa" rx="8"/>
      <text x="500" y="565" font-family="Arial, sans-serif" font-size="12" text-anchor="middle" fill="#666">
        Content Hash: ${submission.contentHash.substring(0, 32)}...
      </text>
      <text x="500" y="585" font-family="Arial, sans-serif" font-size="12" text-anchor="middle" fill="#666">
        Verified on Blockchain | Certificate ID: ${submission._id}
      </text>
      
      <!-- Footer -->
      <text x="500" y="630" font-family="Arial, sans-serif" font-size="14" text-anchor="middle" fill="#999">
        Verification Date: ${new Date(submission.timestamp).toLocaleDateString()}
      </text>
      
      <text x="500" y="655" font-family="Arial, sans-serif" font-size="10" text-anchor="middle" fill="#ccc">
        Powered by Innovators Blockchain Plagiarism Checker
      </text>
    </svg>
  `;
  
  return Buffer.from(svg).toString('base64');
}

function escapeXml(unsafe) {
  return unsafe.replace(/[<>&'"]/g, (c) => {
    switch (c) {
      case '<': return '&lt;';
      case '>': return '&gt;';
      case '&': return '&amp;';
      case '\'': return '&apos;';
      case '"': return '&quot;';
    }
  });
}

export { generateCertificateSVG };
