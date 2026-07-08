import { AcademicGoalRepository } from './academicGoal.repository';
import { StudentRepository } from '../student/student.repository';
import { AppError } from '../../common/utils/app-error';
import { AcademicGoal, GoalStatus } from '@prisma/client';

export class AcademicGoalService {
  private goalRepository = new AcademicGoalRepository();
  private studentRepository = new StudentRepository();

  /**
   * Create a new academic goal with detailed metrics.
   */
  async createGoal(data: {
    studentId: string;
    title: string;
    description?: string;
    targetDate?: Date;
    status?: GoalStatus;
    targetGpa?: number;
    dreamCompany?: string;
    placementYear?: number;
    preferredStudyHours?: number;
    weakSubjects?: string[];
    strongSubjects?: string[];
    dailyStudyGoal?: string;
  }): Promise<AcademicGoal> {
    // 1. Verify student exists
    const student = await this.studentRepository.findById(data.studentId);
    if (!student) {
      throw new AppError('Student profile not found', 404);
    }

    // 2. Validate target GPA if provided
    if (data.targetGpa !== undefined && (data.targetGpa < 0.0 || data.targetGpa > 4.0)) {
      throw new AppError('Target GPA must be between 0.0 and 4.0', 400);
    }

    return this.goalRepository.create({
      student: { connect: { id: data.studentId } },
      title: data.title,
      description: data.description,
      targetDate: data.targetDate,
      status: data.status || GoalStatus.PENDING,
      targetGpa: data.targetGpa,
      dreamCompany: data.dreamCompany,
      placementYear: data.placementYear,
      preferredStudyHours: data.preferredStudyHours,
      weakSubjects: data.weakSubjects,
      strongSubjects: data.strongSubjects,
      dailyStudyGoal: data.dailyStudyGoal,
    });
  }

  /**
   * Find an academic goal by ID.
   */
  async getGoalById(id: string): Promise<AcademicGoal> {
    const goal = await this.goalRepository.findById(id);
    if (!goal) {
      throw new AppError('Academic goal not found', 404);
    }
    return goal;
  }

  /**
   * Update an academic goal.
   */
  async updateGoal(
    id: string,
    data: {
      title?: string;
      description?: string;
      targetDate?: Date;
      status?: GoalStatus;
      targetGpa?: number;
      dreamCompany?: string;
      placementYear?: number;
      preferredStudyHours?: number;
      weakSubjects?: string[];
      strongSubjects?: string[];
      dailyStudyGoal?: string;
    }
  ): Promise<AcademicGoal> {
    await this.getGoalById(id); // Throws 404 if not found

    if (data.targetGpa !== undefined && (data.targetGpa < 0.0 || data.targetGpa > 4.0)) {
      throw new AppError('Target GPA must be between 0.0 and 4.0', 400);
    }

    return this.goalRepository.update(id, data);
  }

  /**
   * Delete an academic goal.
   */
  async deleteGoal(id: string): Promise<AcademicGoal> {
    await this.getGoalById(id); // Throws 404 if not found
    return this.goalRepository.delete(id);
  }

  /**
   * Fetch all academic goals for a specific student profile.
   */
  async getGoalsByStudent(studentId: string): Promise<AcademicGoal[]> {
    const student = await this.studentRepository.findById(studentId);
    if (!student) {
      throw new AppError('Student profile not found', 404);
    }
    return this.goalRepository.findByStudentId(studentId);
  }

  /**
   * Fetch all academic goals.
   */
  async getAllGoals(): Promise<AcademicGoal[]> {
    return this.goalRepository.findAll();
  }
}
