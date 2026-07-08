import { NoteRepository } from './note.repository';
import { SubjectRepository } from '../subject/subject.repository';
import { SemesterRepository } from '../semester/semester.repository';
import { AppError } from '../../common/utils/app-error';

export class NoteService {
  private noteRepository = new NoteRepository();
  private subjectRepository = new SubjectRepository();
  private semesterRepository = new SemesterRepository();

  async uploadNote(data: {
    title: string;
    description?: string;
    subjectId: string;
    semesterId: string;
    branch?: string;
    uploadedById: string;
    fileUrl: string;
    fileType: string;
    fileSize: number;
  }) {
    // Verify subject and semester
    const subject = await this.subjectRepository.findById(data.subjectId);
    if (!subject) throw new AppError('Subject not found', 404);

    const semester = await this.semesterRepository.findById(data.semesterId);
    if (!semester) throw new AppError('Semester not found', 404);

    return this.noteRepository.create({
      title: data.title,
      description: data.description,
      subject: { connect: { id: data.subjectId } },
      semester: { connect: { id: data.semesterId } },
      branch: data.branch,
      uploadedBy: { connect: { id: data.uploadedById } },
      fileUrl: data.fileUrl,
      fileType: data.fileType,
      fileSize: data.fileSize,
    });
  }

  async getNoteById(id: string, studentProfileId?: string) {
    const note = await this.noteRepository.findById(id);
    if (!note) throw new AppError('Note not found', 404);

    // Increment views asynchronously
    await this.noteRepository.incrementViews(id).catch(() => {});
    note.views += 1;

    let isBookmarked = false;
    let isLiked = false;

    if (studentProfileId) {
      isBookmarked = await this.noteRepository.checkBookmark(studentProfileId, id);
      isLiked = await this.noteRepository.checkLike(studentProfileId, id);
    }

    return { ...note, isBookmarked, isLiked };
  }

  async updateNote(
    id: string,
    data: {
      title?: string;
      description?: string;
      subjectId?: string;
      semesterId?: string;
      branch?: string;
      fileUrl?: string;
      fileType?: string;
      fileSize?: number;
    }
  ) {
    const note = await this.noteRepository.findById(id);
    if (!note) throw new AppError('Note not found', 404);

    if (data.subjectId) {
      const subject = await this.subjectRepository.findById(data.subjectId);
      if (!subject) throw new AppError('Subject not found', 404);
    }

    if (data.semesterId) {
      const semester = await this.semesterRepository.findById(data.semesterId);
      if (!semester) throw new AppError('Semester not found', 404);
    }

    return this.noteRepository.update(id, data);
  }

  async deleteNote(id: string) {
    const note = await this.noteRepository.findById(id);
    if (!note) throw new AppError('Note not found', 404);

    return this.noteRepository.delete(id);
  }

  async searchAndFilterNotes(options: {
    page?: number;
    limit?: number;
    search?: string;
    subjectId?: string;
    semesterId?: string;
    branch?: string;
    uploadedById?: string;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
  }) {
    const page = options.page || 1;
    const limit = options.limit || 10;
    const skip = (page - 1) * limit;

    const where: any = {};

    if (options.search) {
      where.OR = [
        { title: { contains: options.search, mode: 'insensitive' } },
        { description: { contains: options.search, mode: 'insensitive' } },
      ];
    }

    if (options.subjectId) where.subjectId = options.subjectId;
    if (options.semesterId) where.semesterId = options.semesterId;
    if (options.branch) where.branch = options.branch;
    if (options.uploadedById) where.uploadedById = options.uploadedById;

    const sortBy = options.sortBy || 'createdAt';
    const sortOrder = options.sortOrder || 'desc';
    const orderBy = { [sortBy]: sortOrder };

    const { notes, total } = await this.noteRepository.findAndCount({
      skip,
      take: limit,
      where,
      orderBy,
    });

    return {
      notes,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async downloadNote(id: string) {
    const note = await this.noteRepository.findById(id);
    if (!note) throw new AppError('Note not found', 404);

    await this.noteRepository.incrementDownloads(id).catch(() => {});
    return note.fileUrl;
  }

  async toggleBookmark(studentId: string, noteId: string): Promise<{ bookmarked: boolean }> {
    const note = await this.noteRepository.findById(noteId);
    if (!note) throw new AppError('Note not found', 404);

    const alreadyBookmarked = await this.noteRepository.checkBookmark(studentId, noteId);

    if (alreadyBookmarked) {
      await this.noteRepository.removeBookmark(studentId, noteId);
      return { bookmarked: false };
    } else {
      await this.noteRepository.addBookmark(studentId, noteId);
      return { bookmarked: true };
    }
  }

  async toggleLike(studentId: string, noteId: string): Promise<{ liked: boolean }> {
    const note = await this.noteRepository.findById(noteId);
    if (!note) throw new AppError('Note not found', 404);

    const alreadyLiked = await this.noteRepository.checkLike(studentId, noteId);

    if (alreadyLiked) {
      await this.noteRepository.removeLike(studentId, noteId);
      return { liked: false };
    } else {
      await this.noteRepository.addLike(studentId, noteId);
      return { liked: true };
    }
  }
}
