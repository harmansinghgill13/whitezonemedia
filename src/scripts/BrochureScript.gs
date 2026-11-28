/**
 * Google Apps Script — Brochure Auto-Sender
 * ==========================================
 *
 * SETUP INSTRUCTIONS:
 *
 * Step 1 — Upload your brochure
 *   - Upload your PDF brochure to Google Drive
 *   - Open the file in Drive and copy the FILE ID from the URL:
 *     https://drive.google.com/file/d/THIS_IS_THE_ID/view
 *   - Paste it below where it says YOUR_BROCHURE_FILE_ID_HERE
 *
 * Step 2 — Create & deploy the script
 *   - Go to https://script.google.com → "Start Scripting" → "New Project"
 *   - Delete all default code and paste this entire file
 *   - Replace YOUR_BROCHURE_FILE_ID_HERE with your actual file ID
 *   - Click "Deploy" → "New Deployment"
 *   - Type: "Web App"
 *   - Execute as: "Me"
 *   - Who has access: "Anyone"
 *   - Click "Deploy", then copy the Web App URL
 *
 * Step 3 — Wire it up
 *   - In Footer.jsx, replace SCRIPT_URL with the URL you just copied
 */

const BROCHURE_FILE_ID = '1voPD37PnTNI_E2XB81whNx1wuCQrBxx8'
const COMPANY_NAME = 'White Zone Media'
const CONTACT_PHONE = '+91 9828605847'
const CONTACT_EMAIL = 'info@whitezonemedia.com'

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents)
    const email = data.email

    if (!email || !email.includes('@')) {
      return buildResponse(400, {
        success: false,
        message: 'Please provide a valid email address.',
      })
    }

    const file = DriveApp.getFileById(BROCHURE_FILE_ID)
    const blob = file.getBlob()

    const htmlBody = [
      '<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px;">',
      '<div style="text-align: center; margin-bottom: 24px;">',
      `<h1 style="color: #ec4899; margin: 0;">${COMPANY_NAME}</h1>`,
      '<p style="color: #64748b; font-size: 14px;">Digital Marketing & Video Editing Agency</p>',
      '</div>',
      '<hr style="border: none; height: 2px; background: linear-gradient(to right, #ec4899, #f97316);" />',
      '<h2 style="color: #1E293B; margin-top: 24px;">Thanks for your interest!</h2>',
      '<p style="color: #475569; font-size: 15px; line-height: 1.6;">',
      `We're excited to share our brochure with you. It covers everything we do — `,
      `<strong>video editing, digital marketing, SEO, and more.</strong>`,
      '</p>',
      '<p style="color: #475569; font-size: 15px; line-height: 1.6;">',
      'Take a look at the attached PDF and feel free to reach out if you have any questions.',
      '</p>',
      '<div style="background: #f8fafc; border-radius: 12px; padding: 20px; margin: 24px 0;">',
      '<p style="margin: 4px 0; color: #1E293B;"><strong>Phone:</strong> ' + CONTACT_PHONE + '</p>',
      '<p style="margin: 4px 0; color: #1E293B;"><strong>Email:</strong> ' + CONTACT_EMAIL + '</p>',
      '<p style="margin: 4px 0; color: #1E293B;"><strong>Office:</strong> Office no. 416 A, Wonder Mall, Alwar</p>',
      '</div>',
      '<hr style="border: none; height: 1px; background: #e2e8f0;" />',
      '<p style="color: #94a3b8; font-size: 12px; text-align: center; margin-top: 16px;">',
      `&copy; 2025 ${COMPANY_NAME}. All rights reserved.`,
      '</p>',
      '</div>',
    ].join('\n')

    GmailApp.sendEmail(email, `Your Brochure from ${COMPANY_NAME}`, '', {
      name: COMPANY_NAME,
      htmlBody: htmlBody,
      attachments: [blob.setName('WhiteZoneMedia_Brochure.pdf')],
    })

    return buildResponse(200, {
      success: true,
      message: 'Happiness delivered! Check your inbox (spam folder too).',
    })

  } catch (error) {
    return buildResponse(500, {
      success: false,
      message: 'Something went wrong. Please try again.',
    })
  }
}

function buildResponse(status, data) {
  const output = ContentService.createTextOutput(JSON.stringify(data))
  output.setMimeType(ContentService.MimeType.JSON)
  return output
}
