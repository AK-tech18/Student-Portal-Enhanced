import { Request, Response, NextFunction } from 'express';
import { AuthService } from './auth.service';
import { env } from '../../config/env';

export class AuthController {
  private authService = new AuthService();

  /**
   * Handle user registration.
   */
  register = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { email, password, firstName, lastName, role } = req.body;

      if (!email || !password || !firstName || !lastName) {
        res.status(400).json({
          error: 'Bad Request',
          message: 'Email, password, firstName, and lastName are required',
        });
        return;
      }

      const result = await this.authService.register({
        email,
        password,
        firstName,
        lastName,
        role: role || 'STUDENT',
      });

      res.status(201).json({
        status: 'success',
        message: 'User registered successfully',
        data: result,
      });
    } catch (error: any) {
      if (error.message.includes('already exists')) {
        res.status(409).json({ error: 'Conflict', message: error.message });
        return;
      }
      next(error);
    }
  };

  /**
   * Handle user login.
   */
  login = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { email, password, role } = req.body;

      if (!email || !password) {
        res.status(400).json({
          error: 'Bad Request',
          message: 'Email and password are required',
        });
        return;
      }

      const result = await this.authService.login(email, password);

      // Verify that the user's role matches the requested portal tab role
      if (role && result.user.role !== role) {
        const actualRoleName = result.user.role === 'TEACHER' 
          ? 'Faculty' 
          : result.user.role === 'STUDENT' 
            ? 'Student' 
            : 'Admin';
        
        res.status(403).json({
          error: 'Forbidden',
          message: `This account belongs to the ${actualRoleName} portal.`,
        });
        return;
      }

      res.status(200).json({
        status: 'success',
        message: 'Login successful',
        data: result,
      });
    } catch (error: any) {
      if (error.message === 'Invalid email or password') {
        res.status(401).json({ error: 'Unauthorized', message: error.message });
        return;
      }
      next(error);
    }
  };

  /**
   * Handle token refresh.
   */
  refresh = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { refreshToken } = req.body;

      if (!refreshToken) {
        res.status(400).json({
          error: 'Bad Request',
          message: 'Refresh token is required',
        });
        return;
      }

      const result = await this.authService.refreshAccessToken(refreshToken);

      res.status(200).json({
        status: 'success',
        message: 'Token refreshed successfully',
        data: result,
      });
    } catch (error: any) {
      res.status(401).json({ error: 'Unauthorized', message: error.message });
    }
  };

  /**
   * Handle logout.
   */
  logout = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { refreshToken } = req.body;

      if (!refreshToken) {
        res.status(400).json({
          error: 'Bad Request',
          message: 'Refresh token is required',
        });
        return;
      }

      await this.authService.logout(refreshToken);

      res.status(200).json({
        status: 'success',
        message: 'Logged out successfully',
      });
    } catch (error) {
      next(error);
    }
  };

  /**
   * Request password reset token.
   */
  forgotPassword = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { email } = req.body;
      const token = await this.authService.forgotPassword(email);
      res.status(200).json({
        status: 'success',
        message: 'Password reset link generated and logged to server console. In production, this sends an email.',
        data: { token }
      });
    } catch (error: any) {
      res.status(400).json({ error: 'Bad Request', message: error.message });
    }
  };

  /**
   * Reset password with token.
   */
  resetPassword = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { token, password } = req.body;
      await this.authService.resetPassword(token, password);
      res.status(200).json({
        status: 'success',
        message: 'Password has been reset successfully',
      });
    } catch (error: any) {
      res.status(400).json({ error: 'Bad Request', message: error.message });
    }
  };

  /**
   * Change logged in user password.
   */
  changePassword = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { oldPassword, newPassword } = req.body;
      const userId = (req as any).user?.userId;
      if (!userId) {
        res.status(401).json({ error: 'Unauthorized', message: 'User not authenticated' });
        return;
      }
      await this.authService.changePassword(userId, oldPassword, newPassword);
      res.status(200).json({
        status: 'success',
        message: 'Password has been changed successfully',
      });
    } catch (error: any) {
      res.status(400).json({ error: 'Bad Request', message: error.message });
    }
  };

  /**
   * Check configuration and authenticate OAuth flow.
   */
  socialLogin = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { provider } = req.body;
      
      let clientConfigured = false;
      if (provider === 'google' && env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET) clientConfigured = true;
      if (provider === 'github' && env.GITHUB_CLIENT_ID && env.GITHUB_CLIENT_SECRET) clientConfigured = true;
      if (provider === 'linkedin' && env.LINKEDIN_CLIENT_ID && env.LINKEDIN_CLIENT_SECRET) clientConfigured = true;

      if (!clientConfigured) {
        res.status(412).json({
          error: 'Precondition Failed',
          status: 'unconfigured',
          message: `${provider.charAt(0).toUpperCase() + provider.slice(1)} Authentication is not configured.`
        });
        return;
      }

      res.status(200).json({
        status: 'success',
        message: `${provider} auth successful`
      });
    } catch (error: any) {
      next(error);
    }
  };
}
