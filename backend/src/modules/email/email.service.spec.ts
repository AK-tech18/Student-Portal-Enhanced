import { EmailService } from './email.service';
import nodemailer from 'nodemailer';

jest.mock('nodemailer');

describe('EmailService', () => {
  let emailService: EmailService;
  let mockSendMail: jest.Mock;

  beforeEach(() => {
    jest.clearAllMocks();
    mockSendMail = jest.fn().mockResolvedValue({});
    (nodemailer.createTransport as jest.Mock).mockReturnValue({
      sendMail: mockSendMail,
    });
    emailService = new EmailService();
  });

  it('should call sendMail with welcome email content', async () => {
    await emailService.sendWelcomeEmail('test@student.com', 'Test User');
    expect(mockSendMail).toHaveBeenCalledTimes(1);
    expect(mockSendMail.mock.calls[0][0].to).toBe('test@student.com');
    expect(mockSendMail.mock.calls[0][0].subject).toBe('Welcome to Student Portal Enhanced!');
  });

  it('should call sendMail with verification email content', async () => {
    await emailService.sendVerificationEmail('test@student.com', 'verify-token');
    expect(mockSendMail).toHaveBeenCalledTimes(1);
    expect(mockSendMail.mock.calls[0][0].to).toBe('test@student.com');
    expect(mockSendMail.mock.calls[0][0].html).toContain('verify-token');
  });

  it('should call sendMail with forgot password email content', async () => {
    await emailService.sendForgotPasswordEmail('test@student.com', 'reset-token');
    expect(mockSendMail).toHaveBeenCalledTimes(1);
    expect(mockSendMail.mock.calls[0][0].to).toBe('test@student.com');
    expect(mockSendMail.mock.calls[0][0].html).toContain('reset-token');
  });

  it('should call sendMail with OTP email content', async () => {
    await emailService.sendOTPEmail('test@student.com', '123456');
    expect(mockSendMail).toHaveBeenCalledTimes(1);
    expect(mockSendMail.mock.calls[0][0].to).toBe('test@student.com');
    expect(mockSendMail.mock.calls[0][0].html).toContain('123456');
  });
});
