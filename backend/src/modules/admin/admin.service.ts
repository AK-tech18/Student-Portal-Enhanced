import prisma from '../../config/db';

export class AdminService {
  async getGeneralAnalytics() {
    const totalUsers = await prisma.user.count();
    const students = await prisma.user.count({ where: { role: 'STUDENT' } });
    const admins = await prisma.user.count({ where: { role: 'ADMIN' } });
    const teachers = await prisma.user.count({ where: { role: 'TEACHER' } });

    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    // Get users registered in last 7 days and group them
    const users = await prisma.user.findMany({
      where: {
        createdAt: {
          gte: sevenDaysAgo,
        },
      },
      select: {
        createdAt: true,
      },
    });

    const dateMap: { [key: string]: number } = {};
    users.forEach(u => {
      const dateStr = u.createdAt.toISOString().split('T')[0];
      dateMap[dateStr] = (dateMap[dateStr] || 0) + 1;
    });

    const dailyRegistrations = Object.keys(dateMap).map(date => ({
      date,
      count: dateMap[date],
    })).sort((a, b) => a.date.localeCompare(b.date));

    // CGPA distribution target GPA
    const goals = await prisma.academicGoal.findMany({
      select: {
        targetGpa: true,
      },
    });
    
    const cgpas = goals.map(g => g.targetGpa).filter((g): g is number => g !== null);
    const avgTargetGpa = cgpas.length > 0 ? cgpas.reduce((a, b) => a + b, 0) / cgpas.length : 0;

    // AI usage metrics
    const aiStats = await prisma.aILog.aggregate({
      _sum: {
        promptTokens: true,
        completionTokens: true,
        totalTokens: true,
      },
      _avg: {
        latencyMs: true,
      },
      _count: {
        id: true,
      },
    });

    // Attendance stats
    const totalAttendance = await prisma.attendance.count();
    const presentAttendance = await prisma.attendance.count({
      where: {
        status: {
          in: ['PRESENT', 'LATE'],
        },
      },
    });
    const attendancePercentage = totalAttendance > 0 ? (presentAttendance / totalAttendance) * 100 : 0;

    // Storage stats (note file sizes, study material sizes)
    const notesSize = await prisma.note.aggregate({
      _sum: {
        fileSize: true,
      },
    });
    const materialsSize = await prisma.studyMaterial.aggregate({
      _sum: {
        fileSize: true,
      },
    });

    const totalStorageBytes = (notesSize._sum.fileSize || 0) + (materialsSize._sum.fileSize || 0);

    return {
      users: {
        total: totalUsers,
        students,
        admins,
        teachers,
      },
      dailyRegistrations,
      academics: {
        avgTargetGpa,
        attendancePercentage,
      },
      aiUsage: {
        totalCalls: aiStats._count.id,
        promptTokensSum: aiStats._sum.promptTokens || 0,
        completionTokensSum: aiStats._sum.completionTokens || 0,
        totalTokensSum: aiStats._sum.totalTokens || 0,
        avgLatencyMs: aiStats._avg.latencyMs || 0,
      },
      storageUsage: {
        totalStorageBytes,
        notesStorageBytes: notesSize._sum.fileSize || 0,
        materialsStorageBytes: materialsSize._sum.fileSize || 0,
      },
    };
  }
}
