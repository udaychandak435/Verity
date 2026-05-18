import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail", // or use SMTP provider later
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

export async function sendSignEmail(to, name, signUrl) {
  await transporter.sendMail({
    from: `"Verity" <${process.env.EMAIL_USER}>`,
    to:to,
    subject: "Please Sign Your Agreement",
    html: `
      <h2>Hello ${name},</h2>
      <p>Please sign your agreement using the link below:</p>
      <a href="${signUrl}" target="_blank">Sign Agreement</a>
      <p>This link is secure and valid for signing.</p>
    `
  });
}