import { UserRepository } from './user.repository';
import { hashPassword } from '../../common/utils/password';
import { Prisma, User } from '@prisma/client';

export class UserService {
  private userRepository = new UserRepository();

  /**
   * Create a new user with hashed password.
   */
  async createUser(data: Prisma.UserCreateInput): Promise<Omit<User, 'password'>> {
    const existing = await this.userRepository.findByEmail(data.email);
    if (existing) {
      throw new Error('User with this email already exists');
    }

    const hashedPassword = await hashPassword(data.password);
    const user = await this.userRepository.create({
      ...data,
      password: hashedPassword,
    });

    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }

  /**
   * Fetch a user by ID and omit password.
   */
  async getUserById(id: string): Promise<Omit<User, 'password'> | null> {
    const user = await this.userRepository.findById(id);
    if (!user) return null;

    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }

  /**
   * Fetch a user by email (internal use, keeps password for comparison).
   */
  async getUserByEmail(email: string): Promise<User | null> {
    return this.userRepository.findByEmail(email);
  }
}
