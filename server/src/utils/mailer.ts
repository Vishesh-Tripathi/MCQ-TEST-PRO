import nodemailer from "nodemailer";
import type { IUser } from "../models/User.js";

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: process.env.SMTP_PORT ? Number(process.env.SMTP_PORT) : 587,
  secure: process.env.SMTP_SECURE === "true",
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD,
  },
});

export async function sendOtpEmail(to: string, otp: string) {
  const logoUrl = process.env.LOGO_URL || "https://via.placeholder.com/400x120/7c3aed/ffffff?text=Braintico";
  
  await transporter.sendMail({
    from: `"Braintico" <${process.env.SMTP_USER}>`,
    to,
    subject: "Verify your email - Braintico",
    // Plain text version for better deliverability
    text: `
Verify your email address

Thank you for signing up with Braintico!

Your verification code is: ${otp}

This code will expire in 10 minutes.

If you didn't request this verification code, you can safely ignore this email.

---
© ${new Date().getFullYear()} Braintico. All rights reserved.
This is an automated message, please do not reply.
    `.trim(),
    html: `
      <!DOCTYPE html>
      <html lang="en">
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <meta http-equiv="X-UA-Compatible" content="IE=edge">
          <title>Verify your email - Braintico</title>
          <!--[if mso]>
          <style type="text/css">
            body, table, td {font-family: Arial, Helvetica, sans-serif !important;}
          </style>
          <![endif]-->
        </head>
        <body style="margin: 0; padding: 0; background-color: #f3f4f6; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;">
          <!-- Preheader text (hidden but shows in email preview) -->
          <div style="display: none; max-height: 0; overflow: hidden; mso-hide: all;">
            Your verification code: ${otp} - Expires in 10 minutes
          </div>
          
          <table role="presentation" style="width: 100%; border-collapse: collapse;">
            <tr>
              <td align="center" style="padding: 40px 0;">
                <table role="presentation" style="width: 600px; max-width: 100%; border-collapse: collapse; background-color: #ffffff; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
                  <!-- Header with Logo -->
                  <tr>
                    <td align="center" style="padding: 40px 40px 30px 40px; background: linear-gradient(135deg, #7c3aed 0%, #c026d3 100%); border-radius: 8px 8px 0 0;">
                      <img src="${logoUrl}" alt="Braintico Logo" style="height: 120px; max-width: 400px; display: block;" width="400" height="120">
                    </td>
                  </tr>
                  
                  <!-- Content -->
                  <tr>
                    <td style="padding: 40px;">
                      <h1 style="margin: 0 0 20px 0; color: #1f2937; font-size: 24px; font-weight: 600;">Verify your email address</h1>
                      <p style="margin: 0 0 20px 0; color: #4b5563; font-size: 16px; line-height: 1.6;">
                        Hello! Thank you for signing up with Braintico. To complete your registration, please use the verification code below:
                      </p>
                      
                      <!-- OTP Code Box -->
                      <table role="presentation" style="width: 100%; border-collapse: collapse; margin: 30px 0;">
                        <tr>
                          <td align="center" style="padding: 25px; background-color: #f9fafb; border: 2px dashed #7c3aed; border-radius: 8px;">
                            <p style="margin: 0; font-size: 36px; font-weight: bold; letter-spacing: 8px; color: #7c3aed; font-family: 'Courier New', Courier, monospace;">${otp}</p>
                          </td>
                        </tr>
                      </table>
                      
                      <p style="margin: 0 0 15px 0; color: #4b5563; font-size: 14px; line-height: 1.6;">
                        <strong>Important:</strong> This code will expire in 10 minutes for your security.
                      </p>
                      
                      <p style="margin: 0 0 10px 0; color: #6b7280; font-size: 14px; line-height: 1.6;">
                        If you didn't create an account with Braintico, please disregard this email. No action is required.
                      </p>
                    </td>
                  </tr>
                  
                  <!-- Footer -->
                  <tr>
                    <td style="padding: 30px 40px; background-color: #f9fafb; border-radius: 0 0 8px 8px; border-top: 1px solid #e5e7eb;">
                      <p style="margin: 0 0 10px 0; color: #6b7280; font-size: 13px; text-align: center; line-height: 1.6;">
                        This email was sent to ${to} because you requested email verification.
                      </p>
                      <p style="margin: 0; color: #9ca3af; font-size: 12px; text-align: center; line-height: 1.5;">
                        &copy; ${new Date().getFullYear()} Braintico. All rights reserved.<br>
                        This is an automated message. Please do not reply to this email.
                      </p>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>
        </body>
      </html>
    `,
    headers: {
      'X-Priority': '1',
      'X-MSMail-Priority': 'High',
      'Importance': 'high',
      'X-Mailer': 'Braintico Mailer'
    }
  });
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function sendPremiumRequestEmail(user: IUser, message: string) {
  const to = process.env.ADMIN_EMAIL || process.env.SMTP_USER;
  const logoUrl = process.env.LOGO_URL || "https://via.placeholder.com/400x120/7c3aed/ffffff?text=Braintico";
  
  await transporter.sendMail({
    from: `"Braintico" <${process.env.SMTP_USER}>`,
    to,
    replyTo: user.email,
    subject: `Premium access request from ${user.name}`,
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
        </head>
        <body style="margin: 0; padding: 0; background-color: #f3f4f6; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;">
          <table role="presentation" style="width: 100%; border-collapse: collapse;">
            <tr>
              <td align="center" style="padding: 40px 0;">
                <table role="presentation" style="width: 600px; max-width: 100%; border-collapse: collapse; background-color: #ffffff; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
                  <!-- Header with Logo -->
                  <tr>
                    <td align="center" style="padding: 40px 40px 30px 40px; background: linear-gradient(135deg, #7c3aed 0%, #c026d3 100%); border-radius: 8px 8px 0 0;">
                      <img src="${logoUrl}" alt="Braintico Logo" style="height: 120px; max-width: 400px; display: block;">
                    </td>
                  </tr>
                  
                  <!-- Content -->
                  <tr>
                    <td style="padding: 40px;">
                      <h2 style="margin: 0 0 20px 0; color: #1f2937; font-size: 24px; font-weight: 600;">Premium Access Request</h2>
                      <p style="margin: 0 0 20px 0; color: #4b5563; font-size: 16px; line-height: 1.5;">
                        A user has requested premium access to Braintico.
                      </p>
                      
                      <!-- User Details Box -->
                      <table role="presentation" style="width: 100%; border-collapse: collapse; margin: 20px 0;">
                        <tr>
                          <td style="padding: 20px; background-color: #f9fafb; border-radius: 8px; border-left: 4px solid #7c3aed;">
                            <table style="width: 100%; border-collapse: collapse;">
                              <tr>
                                <td style="padding: 8px 0;">
                                  <strong style="color: #374151;">Name:</strong>
                                  <span style="color: #6b7280; margin-left: 10px;">${escapeHtml(user.name)}</span>
                                </td>
                              </tr>
                              <tr>
                                <td style="padding: 8px 0;">
                                  <strong style="color: #374151;">Email:</strong>
                                  <span style="color: #6b7280; margin-left: 10px;">${escapeHtml(user.email)}</span>
                                </td>
                              </tr>
                              <tr>
                                <td style="padding: 8px 0;">
                                  <strong style="color: #374151;">User ID:</strong>
                                  <span style="color: #6b7280; margin-left: 10px;">${user._id.toString()}</span>
                                </td>
                              </tr>
                              ${message ? `
                              <tr>
                                <td style="padding: 8px 0;">
                                  <strong style="color: #374151;">Message:</strong>
                                  <p style="margin: 10px 0 0 0; color: #6b7280; line-height: 1.5;">${escapeHtml(message)}</p>
                                </td>
                              </tr>
                              ` : ""}
                            </table>
                          </td>
                        </tr>
                      </table>
                      
                      <p style="margin: 20px 0 0 0; color: #6b7280; font-size: 14px; line-height: 1.5;">
                        You can reply directly to this email to contact the user.
                      </p>
                    </td>
                  </tr>
                  
                  <!-- Footer -->
                  <tr>
                    <td style="padding: 30px 40px; background-color: #f9fafb; border-radius: 0 0 8px 8px; border-top: 1px solid #e5e7eb;">
                      <p style="margin: 0; color: #9ca3af; font-size: 12px; text-align: center; line-height: 1.5;">
                        &copy; ${new Date().getFullYear()} Braintico. All rights reserved.<br>
                        Admin Notification Email
                      </p>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>
        </body>
      </html>
    `,
  });
}
