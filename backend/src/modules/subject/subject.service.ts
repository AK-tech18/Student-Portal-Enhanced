import { SubjectRepository } from './subject.repository';
import { SemesterRepository } from '../semester/semester.repository';
import { AppError } from '../../common/utils/app-error';
import { Subject } from '@prisma/client';

export class SubjectService {
  private subjectRepository = new SubjectRepository();
  private semesterRepository = new SemesterRepository();

  /**
   * Create a new subject under a semester.
   */
  async createSubject(data: {
    code: string;
    name: string;
    description?: string;
    credits: number;
    department?: string;
    semesterId: string;
  }): Promise<Subject> {
    // Verify that the semester exists
    const semester = await this.semesterRepository.findById(data.semesterId);
    if (!semester) {
      throw new AppError('Associated semester not found', 404);
    }

    // Check if subject code already exists
    const existingSubject = await this.subjectRepository.findByCode(data.code);
    if (existingSubject) {
      throw new AppError('Subject with this code already exists', 409);
    }

    return this.subjectRepository.create({
      code: data.code,
      name: data.name,
      description: data.description,
      credits: data.credits,
      department: data.department,
      semester: { connect: { id: data.semesterId } },
    });
  }

  /**
   * Find a subject by ID.
   */
  async getSubjectById(id: string): Promise<Subject> {
    const subject = await this.subjectRepository.findById(id);
    if (!subject) {
      throw new AppError('Subject not found', 404);
    }
    return subject;
  }

  /**
   * Update subject details.
   */
  async updateSubject(
    id: string,
    data: {
      code?: string;
      name?: string;
      description?: string;
      credits?: number;
      department?: string;
      semesterId?: string;
    }
  ): Promise<Subject> {
    const subject = await this.getSubjectById(id);

    if (data.code && data.code !== subject.code) {
      const existing = await this.subjectRepository.findByCode(data.code);
      if (existing) {
        throw new AppError('Subject with this code already exists', 409);
      }
    }

    if (data.semesterId && data.semesterId !== subject.semesterId) {
      const semester = await this.semesterRepository.findById(data.semesterId);
      if (!semester) {
        throw new AppError('Associated semester not found', 404);
      }
    }

    return this.subjectRepository.update(id, data);
  }

  /**
   * Delete a subject.
   */
  async deleteSubject(id: string): Promise<Subject> {
    await this.getSubjectById(id); // Throws 404 if not found
    return this.subjectRepository.delete(id);
  }

  /**
   * Fetch all subjects.
   */
  async getAllSubjects(): Promise<Subject[]> {
    return this.subjectRepository.findAll();
  }

  /**
   * Fetch subjects associated with a specific semester.
   */
  async getSubjectsBySemester(semesterId: string): Promise<Subject[]> {
    const semester = await this.semesterRepository.findById(semesterId);
    if (!semester) {
      throw new AppError('Semester not found', 404);
    }
    return this.subjectRepository.findBySemesterId(semesterId);
  }

  /**
   * Fetch subjects by department.
   */
  async getSubjectsByDepartment(department: string): Promise<Subject[]> {
    return this.subjectRepository.findByDepartment(department);
  }
}
