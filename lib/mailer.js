import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: Number(process.env.EMAIL_PORT) || 587,
  secure: false,
  auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
});

export async function sendEmail({ to, subject, html }) {
  await transporter.sendMail({ from: `"Divine Properties" <${process.env.EMAIL_USER}>`, to, subject, html });
}

export function bookingConfirmationEmail(data) {
  return `<div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;">
    <div style="background:#0A3D62;padding:32px;text-align:center;"><h1 style="color:#C9983A;margin:0;">Divine Properties</h1></div>
    <div style="padding:32px;background:#FAF8F5;">
      <h2 style="color:#0A3D62;">Hi ${data.name}, your booking is confirmed! ✅</h2>
      <p><strong>Property:</strong> ${data.propertyName}</p>
      ${data.checkin ? `<p><strong>Check-in:</strong> ${data.checkin}</p>` : ''}
      ${data.checkout ? `<p><strong>Check-out:</strong> ${data.checkout}</p>` : ''}
      ${data.date ? `<p><strong>Inspection:</strong> ${data.date} (${data.time || 'TBC'})</p>` : ''}
      <p><strong>Phone:</strong> ${data.phone}</p>
      <p style="color:#6B7280;">Our team will contact you shortly. Questions? Email <strong>info@divineproperties.com</strong></p>
    </div>
    <div style="background:#0A3D62;padding:16px;text-align:center;"><p style="color:#ffffff60;margin:0;font-size:12px;">© 2026 Divine Properties | Lekki, Lagos</p></div>
  </div>`;
}

export function contactNotificationEmail(data) {
  return `<div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;padding:24px;">
    <h2 style="color:#0A3D62;">New Contact Form Submission</h2>
    <p><strong>Name:</strong> ${data.firstName} ${data.lastName}</p>
    <p><strong>Email:</strong> ${data.email}</p>
    <p><strong>Subject:</strong> ${data.subject}</p>
    <p><strong>Message:</strong> ${data.message}</p>
  </div>`;
}
