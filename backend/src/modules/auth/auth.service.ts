import prisma from '../../config/db';
import { UserService } from '../user/user.service';
import { comparePassword, hashPassword } from '../../common/utils/password';
import {
  signAccessToken,
  signRefreshToken,
  verifyAccessToken,
  verifyRefreshToken,
  TokenPayload,
} from '../../common/utils/jwt';
import { Prisma } from '@prisma/client';

export class AuthService {
  private userService = new UserService();

  /**
   * Register a new user and return auth tokens.
   */
  async register(data: Prisma.UserCreateInput) {
    const existing = await prisma.user.findUnique({
      where: { email: data.email },
    });
    if (existing) {
      throw new Error('User with this email already exists');
    }

    const hashedPassword = await hashPassword(data.password);

    const user = await prisma.$transaction(async (tx) => {
      // 1. Create User
      const createdUser = await tx.user.create({
        data: {
          ...data,
          password: hashedPassword,
        },
      });

      // 2. If role is STUDENT, automatically create profile, semester, academic goals
      if (createdUser.role === 'STUDENT') {
        // Generate unique roll number
        let rollNumber = `BE/${Math.floor(10000 + Math.random() * 90000)}/22`;
        let isRollTaken = true;
        let attempts = 0;
        while (isRollTaken && attempts < 10) {
          const existingRoll = await tx.studentProfile.findUnique({
            where: { rollNumber },
          });
          if (!existingRoll) {
            isRollTaken = false;
          } else {
            rollNumber = `BE/${Math.floor(10000 + Math.random() * 90000)}/22`;
            attempts++;
          }
        }

        // Create student profile
        const studentProfile = await tx.studentProfile.create({
          data: {
            userId: createdUser.id,
            rollNumber,
            department: 'Computer Science & Engineering',
            batch: '2022-2026',
          },
        });

        // Ensure default Semester exists
        let semester = await tx.semester.findFirst();
        if (!semester) {
          await tx.semester.create({
            data: {
              name: 'Semester 6',
              startDate: new Date('2026-01-01'),
              endDate: new Date('2026-12-31'),
            },
          });
        }

        // Create default Academic Goal
        await tx.academicGoal.create({
          data: {
            studentId: studentProfile.id,
            title: 'Maintain High GPA',
            description: 'Keep SGPA/CGPA above 8.5',
            targetGpa: 8.5,
            status: 'IN_PROGRESS',
          },
        });
      }

      return createdUser;
    });

    const { password, ...userWithoutPassword } = user;

    const payload: TokenPayload = {
      userId: user.id,
      email: user.email,
      role: user.role,
    };

    const accessToken = signAccessToken(payload);
    const refreshToken = signRefreshToken(payload);

    // Save refresh token to db (valid for 7 days by default)
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7);

    await prisma.refreshToken.create({
      data: {
        token: refreshToken,
        userId: user.id,
        expiresAt,
      },
    });

    return {
      user: userWithoutPassword,
      accessToken,
      refreshToken,
    };
  }

  /**
   * Authenticate a user with email and password.
   */
  async login(email: string, passwordInput: string) {
    const user = await this.userService.getUserByEmail(email);
    if (!user) {
      throw new Error('Invalid email or password');
    }

    const isPasswordValid = await comparePassword(passwordInput, user.password);
    if (!isPasswordValid) {
      throw new Error('Invalid email or password');
    }

    const payload: TokenPayload = {
      userId: user.id,
      email: user.email,
      role: user.role,
    };

    const accessToken = signAccessToken(payload);
    const refreshToken = signRefreshToken(payload);

    // Save refresh token to db
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7);

    await prisma.refreshToken.create({
      data: {
        token: refreshToken,
        userId: user.id,
        expiresAt,
      },
    });

    const { password, ...userWithoutPassword } = user;

    return {
      user: userWithoutPassword,
      accessToken,
      refreshToken,
    };
  }

  /**
   * Refresh the access token using a valid refresh token.
   */
  async refreshAccessToken(token: string) {
    // 1. Find the refresh token in the database
    const savedToken = await prisma.refreshToken.findUnique({
      where: { token },
      include: { user: true },
    });

    if (!savedToken) {
      throw new Error('Invalid refresh token');
    }

    // 2. Check if the token has expired in the database
    if (new Date() > savedToken.expiresAt) {
      // Clean up expired token
      await prisma.refreshToken.delete({ where: { token } }).catch(() => {});
      throw new Error('Refresh token has expired');
    }

    // 3. Verify JWT signature and structure
    const decoded = verifyRefreshToken(token);
    if (!decoded || decoded.userId !== savedToken.userId) {
      throw new Error('Invalid refresh token');
    }

    // 4. Generate new tokens
    const payload: TokenPayload = {
      userId: savedToken.user.id,
      email: savedToken.user.email,
      role: savedToken.user.role,
    };

    const newAccessToken = signAccessToken(payload);
    const newRefreshToken = signRefreshToken(payload);

    // 5. Update token in DB (Rotate the token for security)
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7);

    await prisma.$transaction([
      prisma.refreshToken.delete({ where: { token } }),
      prisma.refreshToken.create({
        data: {
          token: newRefreshToken,
          userId: savedToken.user.id,
          expiresAt,
        },
      }),
    ]);

    return {
      accessToken: newAccessToken,
      refreshToken: newRefreshToken,
    };
  }

  /**
   * Revoke/Delete a refresh token (Logout).
   */
  async logout(token: string): Promise<void> {
    await prisma.refreshToken.delete({
      where: { token },
    }).catch(() => {
      // Ignore if token already deleted or doesn't exist
    });
  }

  /**
   * Initiate forgot password flow by creating a signed recovery token.
   */
  async forgotPassword(email: string) {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      throw new Error('User with this email does not exist');
    }

    const payload = {
      userId: user.id,
      email: user.email,
      role: user.role,
    };

    // Use JWT sign directly for reset token with 15m expiration
    const token = signAccessToken(payload);
    
    // Log the reset token in console for simple extraction/debug
    console.log(`\n==================================================`);
    console.log(`🔑 PASSWORD RESET REQUESTED FOR: ${email}`);
    console.log(`Token: ${token}`);
    console.log(`Reset link: http://localhost:5173/auth/reset-password?token=${token}`);
    console.log(`==================================================\n`);

    return token;
  }

  /**
   * Reset user password using a valid recovery token.
   */
  async resetPassword(token: string, newPasswordInput: string) {
    const decoded = verifyAccessToken(token);
    if (!decoded) {
      throw new Error('Reset token is invalid or has expired');
    }

    const hashedPassword = await hashPassword(newPasswordInput);

    await prisma.user.update({
      where: { id: decoded.userId },
      data: { password: hashedPassword },
    });
  }

  /**
   * Change user password.
   */
  async changePassword(userId: string, oldPasswordInput: string, newPasswordInput: string) {
    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user) {
      throw new Error('User not found');
    }

    const isPasswordValid = await comparePassword(oldPasswordInput, user.password);
    if (!isPasswordValid) {
      throw new Error('Incorrect current password');
    }

    const hashedPassword = await hashPassword(newPasswordInput);

    await prisma.user.update({
      where: { id: userId },
      data: { password: hashedPassword },
    });
  }
}
