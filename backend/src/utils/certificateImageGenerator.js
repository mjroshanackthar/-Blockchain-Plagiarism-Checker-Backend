import puppeteer from 'puppeteer';

/**
 * Generate certificate as high-quality PNG using HTML rendering
 */
export async function generateCertificateJPG(submission, certificateMetadata) {
  const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    
    body {
      width: 1200px;
      height: 900px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: 'Arial', sans-serif;
    }
    
    .certificate {
      width: 1100px;
      height: 800px;
      background: white;
      border-radius: 20px;
      box-shadow: 0 20px 60px rgba(0,0,0,0.3);
      padding: 50px;
      position: relative;
    }
    
    .border {
      position: absolute;
      top: 20px;
      left: 20px;
      right: 20px;
      bottom: 20px;
      border: 4px solid #667eea;
      border-radius: 15px;
    }
    
    .border-inner {
      position: absolute;
      top: 25px;
      left: 25px;
      right: 25px;
      bottom: 25px;
      border: 2px solid #764ba2;
      border-radius: 12px;
    }
    
    .content {
      position: relative;
      z-index: 10;
      text-align: center;
      padding: 40px;
    }
    
    .title {
      color: #667eea;
      font-size: 42px;
      font-weight: bold;
      margin-bottom: 10px;
      letter-spacing: 2px;
    }
    
    .subtitle {
      color: #764ba2;
      font-size: 36px;
      font-weight: bold;
      margin-bottom: 40px;
      letter-spacing: 1px;
    }
    
    .verified-stamp {
      position: absolute;
      top: 60px;
      right: 80px;
      width: 120px;
      height: 120px;
      background: rgba(40, 167, 69, 0.1);
      border-radius: 50%;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
    }
    
    .verified-stamp .check {
      color: #28a745;
      font-size: 24px;
      font-weight: bold;
    }
    
    .verified-stamp .text {
      color: #28a745;
      font-size: 14px;
      font-weight: bold;
    }
    
    .certify-text {
      color: #666;
      font-size: 18px;
      margin: 30px 0 20px 0;
    }
    
    .project-title {
      color: #333;
      font-size: 32px;
      font-weight: bold;
      margin: 20px 0;
      line-height: 1.4;
    }
    
    .by-text {
      color: #666;
      font-size: 16px;
      margin: 15px 0 10px 0;
    }
    
    .author-name {
      color: #667eea;
      font-size: 24px;
      font-weight: bold;
      margin-bottom: 30px;
    }
    
    .verification-text {
      color: #666;
      font-size: 18px;
      margin: 20px 0;
    }
    
    .score {
      color: #28a745;
      font-size: 72px;
      font-weight: bold;
      margin: 20px 0 10px 0;
    }
    
    .score-label {
      color: #666;
      font-size: 20px;
      margin-bottom: 30px;
    }
    
    .info-box {
      background: #f8f9fa;
      padding: 20px;
      border-radius: 10px;
      margin: 30px 0;
      text-align: left;
    }
    
    .info-box p {
      color: #666;
      font-size: 12px;
      line-height: 1.6;
      margin: 5px 0;
    }
    
    .footer {
      position: absolute;
      bottom: 30px;
      left: 50px;
      right: 50px;
      text-align: center;
    }
    
    .footer p {
      color: #999;
      font-size: 14px;
      margin: 5px 0;
    }
    
    .footer .powered {
      color: #ccc;
      font-size: 11px;
    }
  </style>
</head>
<body>
  <div class="certificate">
    <div class="border"></div>
    <div class="border-inner"></div>
    
    <div class="verified-stamp">
      <div class="check">✓ VERIFIED</div>
      <div class="text">ORIGINAL</div>
    </div>
    
    <div class="content">
      <div class="title">INNOVATORS BLOCKCHAIN</div>
      <div class="subtitle">PLAGIARISM VERIFIED CERTIFICATION</div>
      
      <div class="certify-text">This is to certify that</div>
      
      <div class="project-title">"${submission.title}"</div>
      
      <div class="by-text">by</div>
      <div class="author-name">${submission.author}</div>
      
      <div class="verification-text">has been verified as original content with</div>
      
      <div class="score">${(submission.plagiarismScore * 100).toFixed(1)}%</div>
      <div class="score-label">Plagiarism Score</div>
      
      <div class="info-box">
        <p><strong>Content Hash:</strong> ${submission.contentHash.substring(0, 48)}...</p>
        <p><strong>Verified on Blockchain</strong> | Certificate ID: ${submission._id}</p>
      </div>
    </div>
    
    <div class="footer">
      <p>Verification Date: ${new Date(submission.timestamp).toLocaleDateString()}</p>
      <p class="powered">Powered by Innovators Blockchain Plagiarism Checker</p>
    </div>
  </div>
</body>
</html>
  `;

  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  
  const page = await browser.newPage();
  await page.setViewport({ width: 1200, height: 900, deviceScaleFactor: 3 });
  await page.setContent(html, { waitUntil: 'networkidle0' });
  
  const screenshot = await page.screenshot({
    type: 'png',
    fullPage: false
  });
  
  await browser.close();
  
  return screenshot;
}
