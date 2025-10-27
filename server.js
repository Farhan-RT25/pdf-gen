const express = require('express');
const puppeteer = require('puppeteer');
const app = express();

app.use(express.json({ limit: '10mb' }));

// Health check endpoint
app.get('/', (req, res) => {
  res.json({ status: 'PDF Generator API Running' });
});

// PDF Generation endpoint
app.post('/generate-pdf', async (req, res) => {
  let browser;
  try {
    const { quoteData } = req.body;

    // Launch browser
    browser = await puppeteer.launch({
      headless: 'new',
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });

    const page = await browser.newPage();

    // Build your custom HTML template
    const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { 
          font-family: Arial, sans-serif; 
          padding: 40px;
          color: #333;
        }
        .header {
          display: flex;
          justify-content: space-between;
          border-bottom: 3px solid #2563eb;
          padding-bottom: 20px;
          margin-bottom: 30px;
        }
        .company-info h1 { 
          color: #2563eb; 
          font-size: 28px;
          margin-bottom: 5px;
        }
        .quote-info { text-align: right; }
        .quote-info h2 { 
          font-size: 24px; 
          color: #666;
          margin-bottom: 10px;
        }
        .info-row { margin: 5px 0; }
        .label { font-weight: bold; color: #666; }
        
        .section {
          margin: 30px 0;
        }
        .section-title {
          font-size: 18px;
          color: #2563eb;
          border-bottom: 2px solid #e5e7eb;
          padding-bottom: 10px;
          margin-bottom: 15px;
        }
        
        table {
          width: 100%;
          border-collapse: collapse;
          margin: 20px 0;
        }
        th {
          background: #2563eb;
          color: white;
          padding: 12px;
          text-align: left;
          font-weight: 600;
        }
        td {
          padding: 12px;
          border-bottom: 1px solid #e5e7eb;
        }
        tr:hover { background: #f9fafb; }
        
        .totals {
          margin-top: 30px;
          float: right;
          width: 300px;
        }
        .total-row {
          display: flex;
          justify-content: space-between;
          padding: 10px 0;
          border-bottom: 1px solid #e5e7eb;
        }
        .total-row.grand {
          font-size: 20px;
          font-weight: bold;
          color: #2563eb;
          border-top: 3px solid #2563eb;
          border-bottom: 3px solid #2563eb;
          margin-top: 10px;
        }
        
        .footer {
          margin-top: 80px;
          padding-top: 20px;
          border-top: 2px solid #e5e7eb;
          text-align: center;
          color: #666;
          font-size: 12px;
        }
        .text-right { text-align: right; }
      </style>
    </head>
    <body>
      <div class="header">
        <div class="company-info">
          <h1>${quoteData.companyName || 'Your Company'}</h1>
          <div>${quoteData.companyAddress || ''}</div>
          <div>${quoteData.companyEmail || ''}</div>
          <div>${quoteData.companyPhone || ''}</div>
        </div>
        <div class="quote-info">
          <h2>QUOTATION</h2>
          <div class="info-row"><span class="label">Quote #:</span> ${quoteData.quoteNumber || ''}</div>
          <div class="info-row"><span class="label">Date:</span> ${quoteData.date || new Date().toLocaleDateString()}</div>
          <div class="info-row"><span class="label">Valid Until:</span> ${quoteData.validUntil || ''}</div>
        </div>
      </div>

      <div class="section">
        <div class="section-title">Bill To</div>
        <strong>${quoteData.clientName || ''}</strong><br>
        ${quoteData.clientAddress || ''}<br>
        ${quoteData.clientEmail || ''}<br>
        ${quoteData.clientPhone || ''}
      </div>

      <div class="section">
        <div class="section-title">Quote Items</div>
        <table>
          <thead>
            <tr>
              <th>Item</th>
              <th>Description</th>
              <th class="text-right">Qty</th>
              <th class="text-right">Price</th>
              <th class="text-right">Amount</th>
            </tr>
          </thead>
          <tbody>
            ${(quoteData.items || []).map(item => `
              <tr>
                <td>${item.name || ''}</td>
                <td>${item.description || ''}</td>
                <td class="text-right">${item.quantity || 0}</td>
                <td class="text-right">${quoteData.currency || '$'}${(item.price || 0).toFixed(2)}</td>
                <td class="text-right">${quoteData.currency || '$'}${((item.quantity || 0) * (item.price || 0)).toFixed(2)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>

        <div class="totals">
          <div class="total-row">
            <span>Subtotal:</span>
            <span>${quoteData.currency || '$'}${(quoteData.subtotal || 0).toFixed(2)}</span>
          </div>
          ${quoteData.tax ? `
          <div class="total-row">
            <span>Tax (${quoteData.taxRate || 0}%):</span>
            <span>${quoteData.currency || '$'}${(quoteData.tax || 0).toFixed(2)}</span>
          </div>
          ` : ''}
          ${quoteData.discount ? `
          <div class="total-row">
            <span>Discount:</span>
            <span>-${quoteData.currency || '$'}${(quoteData.discount || 0).toFixed(2)}</span>
          </div>
          ` : ''}
          <div class="total-row grand">
            <span>Total:</span>
            <span>${quoteData.currency || '$'}${(quoteData.total || 0).toFixed(2)}</span>
          </div>
        </div>
        <div style="clear: both;"></div>
      </div>

      ${quoteData.notes ? `
      <div class="section">
        <div class="section-title">Notes</div>
        <p>${quoteData.notes}</p>
      </div>
      ` : ''}

      ${quoteData.terms ? `
      <div class="section">
        <div class="section-title">Terms & Conditions</div>
        <p>${quoteData.terms}</p>
      </div>
      ` : ''}

      <div class="footer">
        Thank you for your business!
      </div>
    </body>
    </html>
    `;

    await page.setContent(htmlContent);
    
    // Generate PDF
    const pdfBuffer = await page.pdf({
      format: 'A4',
      printBackground: true,
      margin: { top: '20px', right: '20px', bottom: '20px', left: '20px' }
    });

    await browser.close();

    // Return as base64 for Zoho to handle
    const base64PDF = pdfBuffer.toString('base64');
    
    res.json({
      success: true,
      pdf: base64PDF,
      filename: `Quote_${quoteData.quoteNumber || Date.now()}.pdf`
    });

  } catch (error) {
    if (browser) await browser.close();
    console.error('PDF Generation Error:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`PDF Generator running on port ${PORT}`);
});