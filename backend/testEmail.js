const nodemailer = require('nodemailer');
require('dotenv').config();

// Test email configuration
const transporter = nodemailer.createTransporter({
  service: 'gmail',
  host: 'smtp.gmail.com',
  port: 587,
  secure: false,
  auth: {
    user: 'ahsanmalikking57@gmail.com',
    pass: process.env.EMAIL_PASS || 'your_app_password_here'
  }
});

async function testEmail() {
  try {
    const mailOptions = {
      from: 'ahsanmalikking57@gmail.com',
      to: 'ahsanmalikking57@gmail.com',
      subject: 'Test Email from Portfolio',
      html: `
        <h2>Test Email</h2>
        <p>This is a test email from your portfolio contact form.</p>
        <p>If you receive this, your email configuration is working!</p>
      `
    };

    const result = await transporter.sendMail(mailOptions);
    console.log('✅ Test email sent successfully!');
    console.log('Message ID:', result.messageId);
  } catch (error) {
    console.error('❌ Email test failed:', error.message);
  }
}

testEmail();