import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD,
  },
});

const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'office@elephantdesign.co.il';

export async function sendAdminNotification(subject: string, html: string) {
  try {
    await transporter.sendMail({
      from: process.env.SMTP_USER,
      to: ADMIN_EMAIL,
      subject,
      html,
    });
  } catch (error) {
    console.error('Failed to send email:', error);
  }
}

export async function sendBulkEmail(
  recipients: string[],
  subject: string,
  content: string
) {
  const results = [];
  for (const email of recipients) {
    try {
      await transporter.sendMail({
        from: process.env.SMTP_USER,
        to: email,
        subject,
        html: content,
      });
      results.push({ email, success: true });
    } catch (error) {
      console.error(`Failed to send to ${email}:`, error);
      results.push({ email, success: false });
    }
  }
  return results;
}
