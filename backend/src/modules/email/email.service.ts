import nodemailer from 'nodemailer';

export class EmailService {
  private transporter: nodemailer.Transporter;

  constructor() {
    const host = process.env.SMTP_HOST || 'smtp.mailtrap.io';
    const port = parseInt(process.env.SMTP_PORT || '2525');
    const user = process.env.SMTP_USER || 'mock_user';
    const pass = process.env.SMTP_PASS || 'mock_pass';

    this.transporter = nodemailer.createTransport({
      host,
      port,
      auth: {
        user,
        pass,
      },
    });
  }

  async sendEmail(to: string, subject: string, html: string): Promise<void> {
    try {
      await this.transporter.sendMail({
        from: process.env.EMAIL_FROM || '"Student Portal" <no-reply@studentportal.com>',
        to,
        subject,
        html,
      });
    } catch (error) {
      console.error('Failed to send email:', error);
      if (process.env.NODE_ENV === 'production') {
        throw error;
      }
    }
  }

  async sendWelcomeEmail(to: string, name: string): Promise<void> {
    const subject = 'Welcome to Student Portal Enhanced!';
    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e5e7eb; border-radius: 8px;">
        <h2 style="color: #4f46e5;">Welcome, ${name}!</h2>
        <p>We're thrilled to have you on board the Student Portal Enhanced.</p>
        <p>Now you can seamlessly organize notes, plan exams, request AI insights, and track your attendance goals.</p>
        <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 20px 0;" />
        <p style="font-size: 12px; color: #6b7280;">This is an automated welcome email. No response is required.</p>
      </div>
    `;
    await this.sendEmail(to, subject, html);
  }

  async sendVerificationEmail(to: string, token: string): Promise<void> {
    const subject = 'Verify your email address';
    const verificationUrl = `${process.env.APP_FRONTEND_URL || 'http://localhost:3000'}/verify-email?token=${token}`;
    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e5e7eb; border-radius: 8px;">
        <h2 style="color: #4f46e5;">Verify Your Email</h2>
        <p>Thank you for signing up. Please click the button below to verify your email address:</p>
        <div style="margin: 24px 0;">
          <a href="${verificationUrl}" style="background-color: #4f46e5; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: bold; display: inline-block;">Verify Email Address</a>
        </div>
        <p>Or copy this link to your browser:</p>
        <a href="${verificationUrl}">${verificationUrl}</a>
        <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 20px 0;" />
        <p style="font-size: 12px; color: #6b7280;">If you didn't create an account, you can ignore this email.</p>
      </div>
    `;
    await this.sendEmail(to, subject, html);
  }

  async sendForgotPasswordEmail(to: string, token: string): Promise<void> {
    const subject = 'Reset your password';
    const resetUrl = `${process.env.APP_FRONTEND_URL || 'http://localhost:3000'}/reset-password?token=${token}`;
    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e5e7eb; border-radius: 8px;">
        <h2 style="color: #ef4444;">Reset Your Password</h2>
        <p>You requested to reset your password. Click the button below to set a new password:</p>
        <div style="margin: 24px 0;">
          <a href="${resetUrl}" style="background-color: #ef4444; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: bold; display: inline-block;">Reset Password</a>
        </div>
        <p>Or copy this link to your browser:</p>
        <a href="${resetUrl}">${resetUrl}</a>
        <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 20px 0;" />
        <p style="font-size: 12px; color: #6b7280;">If you did not request this, you can safely ignore this email.</p>
      </div>
    `;
    await this.sendEmail(to, subject, html);
  }

  async sendOTPEmail(to: string, otp: string): Promise<void> {
    const subject = 'Your One-Time Password (OTP)';
    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e5e7eb; border-radius: 8px;">
        <h2 style="color: #4f46e5;">Verification Code</h2>
        <p>Use the following One-Time Password (OTP) to complete your action. This code is valid for 10 minutes:</p>
        <div style="background-color: #f3f4f6; padding: 16px; text-align: center; border-radius: 8px; font-size: 32px; font-weight: bold; letter-spacing: 4px; color: #1f2937;">
          ${otp}
        </div>
        <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 20px 0;" />
        <p style="font-size: 12px; color: #6b7280;">If you didn't request this code, please check your security settings.</p>
      </div>
    `;
    await this.sendEmail(to, subject, html);
  }
}
