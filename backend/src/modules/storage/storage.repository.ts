import prisma from '../../config/db';

export class StorageRepository {
  async updateProfilePhoto(userId: string, photoUrl: string) {
    return prisma.studentProfile.update({
      where: { userId },
      data: { photoUrl },
    });
  }

  async updateNoteFile(noteId: string, fileUrl: string) {
    return prisma.note.update({
      where: { id: noteId },
      data: { fileUrl },
    });
  }

  async updatePYQFile(pyqId: string, fileUrl: string) {
    return prisma.pYQ.update({
      where: { id: pyqId },
      data: { fileUrl },
    });
  }

  async updateStudyMaterialFile(materialId: string, fileUrl: string) {
    return prisma.studyMaterial.update({
      where: { id: materialId },
      data: { fileUrl },
    });
  }
}
