import { Prisma } from '@prisma/client';
import prisma from '../../config/db';

export class NoteRepository {
  async create(data: Prisma.NoteCreateInput): Promise<any> {
    return prisma.note.create({
      data,
    });
  }

  async findById(id: string): Promise<any | null> {
    return prisma.note.findUnique({
      where: { id },
      include: {
        subject: true,
        semester: true,
        uploadedBy: {
          select: {
            id: true,
            email: true,
            firstName: true,
            lastName: true,
          },
        },
      },
    });
  }

  async update(id: string, data: Prisma.NoteUpdateInput): Promise<any> {
    return prisma.note.update({
      where: { id },
      data,
    });
  }

  async delete(id: string): Promise<any> {
    return prisma.note.delete({
      where: { id },
    });
  }

  async findAndCount(options: { skip: number; take: number; where: any; orderBy: any }): Promise<{ notes: any[]; total: number }> {
    const [notes, total] = await prisma.$transaction([
      prisma.note.findMany({
        skip: options.skip,
        take: options.take,
        where: options.where,
        orderBy: options.orderBy,
        include: {
          subject: true,
          semester: true,
          uploadedBy: {
            select: {
              firstName: true,
              lastName: true,
            },
          },
        },
      }),
      prisma.note.count({
        where: options.where,
      }),
    ]);

    return { notes, total };
  }

  async incrementDownloads(id: string): Promise<any> {
    return prisma.note.update({
      where: { id },
      data: {
        downloads: {
          increment: 1,
        },
      },
    });
  }

  async incrementViews(id: string): Promise<any> {
    return prisma.note.update({
      where: { id },
      data: {
        views: {
          increment: 1,
        },
      },
    });
  }

  async addBookmark(studentId: string, noteId: string): Promise<any> {
    return prisma.noteBookmark.create({
      data: {
        studentId,
        noteId,
      },
    });
  }

  async removeBookmark(studentId: string, noteId: string): Promise<any> {
    return prisma.noteBookmark.delete({
      where: {
        studentId_noteId: {
          studentId,
          noteId,
        },
      },
    });
  }

  async addLike(studentId: string, noteId: string): Promise<any> {
    return prisma.$transaction([
      prisma.noteLike.create({
        data: {
          studentId,
          noteId,
        },
      }),
      prisma.note.update({
        where: { id: noteId },
        data: {
          likesCount: {
            increment: 1,
          },
        },
      }),
    ]);
  }

  async removeLike(studentId: string, noteId: string): Promise<any> {
    return prisma.$transaction([
      prisma.noteLike.delete({
        where: {
          studentId_noteId: {
            studentId,
            noteId,
          },
        },
      }),
      prisma.note.update({
        where: { id: noteId },
        data: {
          likesCount: {
            decrement: 1,
          },
        },
      }),
    ]);
  }

  async checkBookmark(studentId: string, noteId: string): Promise<boolean> {
    const bookmark = await prisma.noteBookmark.findUnique({
      where: {
        studentId_noteId: {
          studentId,
          noteId,
        },
      },
    });
    return !!bookmark;
  }

  async checkLike(studentId: string, noteId: string): Promise<boolean> {
    const like = await prisma.noteLike.findUnique({
      where: {
        studentId_noteId: {
          studentId,
          noteId,
        },
      },
    });
    return !!like;
  }
}
