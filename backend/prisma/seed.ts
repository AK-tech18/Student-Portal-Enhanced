import {
  PrismaClient,
  Role,
  EnrollmentStatus,
  AttendanceStatus,
  GoalStatus,
  ExamType,
  StudyMaterialCategory,
  DayOfWeek
} from '@prisma/client';
import bcrypt from 'bcryptjs';
import { randomUUID } from 'crypto';

const prisma = new PrismaClient();
const PASSWORD_HASH = bcrypt.hashSync('password123', 10);

async function main() {
  console.log('🌱 Initiating refined multi-student database reset...');

  // Reset database tables
  await prisma.refreshToken.deleteMany({});
  await prisma.attendance.deleteMany({});
  await prisma.enrollment.deleteMany({});
  await prisma.timetableEntry.deleteMany({});
  await prisma.noteBookmark.deleteMany({});
  await prisma.noteLike.deleteMany({});
  await prisma.academicGoal.deleteMany({});
  await prisma.note.deleteMany({});
  await prisma.pYQ.deleteMany({});
  await prisma.studyMaterial.deleteMany({});
  await prisma.announcement.deleteMany({});
  await prisma.aILog.deleteMany({});
  await prisma.notification.deleteMany({});
  await prisma.exam.deleteMany({});
  await prisma.studentProfile.deleteMany({});
  await prisma.subject.deleteMany({});
  await prisma.semester.deleteMany({});
  await prisma.user.deleteMany({});

  console.log('✅ Database reset complete.');

  // 1. Seed Semesters (1 to 8)
  console.log('📅 Seeding semesters...');
  const semestersData = [
    { name: 'Semester 1', startDate: new Date('2023-07-15'), endDate: new Date('2023-12-15') },
    { name: 'Semester 2', startDate: new Date('2024-01-05'), endDate: new Date('2024-06-15') },
    { name: 'Semester 3', startDate: new Date('2024-07-15'), endDate: new Date('2024-12-15') },
    { name: 'Semester 4', startDate: new Date('2025-01-05'), endDate: new Date('2025-06-15') },
    { name: 'Semester 5', startDate: new Date('2025-07-15'), endDate: new Date('2025-12-15') },
    { name: 'Semester 6', startDate: new Date('2026-01-05'), endDate: new Date('2026-07-31') }, // Current Active
    { name: 'Semester 7', startDate: new Date('2026-08-01'), endDate: new Date('2026-12-15') },
    { name: 'Semester 8', startDate: new Date('2027-01-05'), endDate: new Date('2027-06-15') }
  ];

  const semesters = [];
  for (const s of semestersData) {
    const sem = await prisma.semester.create({ data: s });
    semesters.push(sem);
  }
  const currentSemester = semesters[5]; // Semester 6

  // 2. Create the 5 permanent Faculty Members
  console.log('👨‍🏫 Creating 5 permanent Faculty profiles...');
  const facultyList = [
    { first: 'Anjali', last: 'Sharma', email: 'dr.anjali.sharma' },
    { first: 'Rajesh', last: 'Kumar', email: 'prof.rajesh.kumar' },
    { first: 'Neha', last: 'Verma', email: 'dr.neha.verma' },
    { first: 'Amit', last: 'Mishra', email: 'prof.amit.mishra' },
    { first: 'Vivek', last: 'Singh', email: 'dr.vivek.singh' }
  ];

  const professors = [];
  for (const f of facultyList) {
    const prof = await prisma.user.create({
      data: {
        id: randomUUID(),
        email: `${f.email}@college.edu`,
        password: PASSWORD_HASH,
        firstName: f.first,
        lastName: f.last,
        role: Role.TEACHER
      }
    });
    professors.push(prof);
  }

  // 3. Create Admin Profiles
  console.log('💼 Creating Admin Profiles...');
  const adminList = [
    { first: 'Registrar', last: 'Office', email: 'registrar' },
    { first: 'Academic', last: 'Office', email: 'academics' },
    { first: 'System', last: 'Administrator', email: 'admin' }
  ];

  for (const a of adminList) {
    await prisma.user.create({
      data: {
        id: randomUUID(),
        email: `${a.email}@college.edu`,
        password: PASSWORD_HASH,
        firstName: a.first,
        lastName: a.last,
        role: Role.ADMIN
      }
    });
  }

  // 4. Create the ONLY 5 active subjects in Semester 6
  console.log('📚 Creating 5 Semester 6 subjects...');
  const subjectsList = [
    { code: 'CS306', name: 'Machine Learning', credits: 4, facultyIndex: 0 },
    { code: 'CS307', name: 'Compiler Design', credits: 4, facultyIndex: 1 },
    { code: 'CS308', name: 'Cryptography and Network Security', credits: 4, facultyIndex: 2 },
    { code: 'CS309', name: 'Cloud Computing', credits: 3, facultyIndex: 3 },
    { code: 'CS310', name: 'Data Mining and Warehousing', credits: 3, facultyIndex: 4 }
  ];

  const subjects = [];
  for (const s of subjectsList) {
    const subject = await prisma.subject.create({
      data: {
        id: randomUUID(),
        code: s.code,
        name: s.name,
        description: `Official curriculum syllabus and resource hub for ${s.name}. Course covers standard theoretical paradigms and active practical laboratory requirements.`,
        credits: s.credits,
        department: 'Computer Science & Engineering',
        semesterId: currentSemester.id
      }
    });
    subjects.push({ ...subject, facultyIndex: s.facultyIndex });
  }

  // 5. Create 10 distinct Semester 6 B.Tech CSE students (including Aditya Kaushal)
  console.log('🎓 Seeding 10 distinct student profiles...');
  const studentNames = [
    { first: 'Aditya', last: 'Kaushal', email: 'aditya.kaushal', roll: 'BE/10294/22' },
    { first: 'Rahul', last: 'Sharma', email: 'rahul.sharma', roll: 'BE/10295/22' },
    { first: 'Priya', last: 'Verma', email: 'priya.verma', roll: 'BE/10296/22' },
    { first: 'Aarav', last: 'Singh', email: 'aarav.singh', roll: 'BE/10297/22' },
    { first: 'Sneha', last: 'Gupta', email: 'sneha.gupta', roll: 'BE/10298/22' },
    { first: 'Ananya', last: 'Sen', email: 'ananya.sen', roll: 'BE/10299/22' },
    { first: 'Rohan', last: 'Mehta', email: 'rohan.mehta', roll: 'BE/10300/22' },
    { first: 'Karan', last: 'Patel', email: 'karan.patel', roll: 'BE/10301/22' },
    { first: 'Ishaan', last: 'Iyer', email: 'ishaan.iyer', roll: 'BE/10302/22' },
    { first: 'Kabir', last: 'Bose', email: 'kabir.bose', roll: 'BE/10303/22' }
  ];

  const students = [];
  for (let i = 0; i < studentNames.length; i++) {
    const s = studentNames[i];
    const user = await prisma.user.create({
      data: {
        id: randomUUID(),
        email: `${s.email}@college.edu`,
        password: PASSWORD_HASH,
        firstName: s.first,
        lastName: s.last,
        role: Role.STUDENT
      }
    });

    const profile = await prisma.studentProfile.create({
      data: {
        id: randomUUID(),
        userId: user.id,
        rollNumber: s.roll,
        department: 'Computer Science & Engineering',
        phoneNumber: `+9198755000${(i + 1).toString().padStart(2, '0')}`,
        address: `Room ${200 + i + 1}, Hostel C, Campus Sector-12, Indian Engineering College`,
        batch: '2022-2026',
        dateOfBirth: new Date(2004, i % 12, (i * 7) % 28 + 1),
        photoUrl: `https://api.dicebear.com/7.x/avataaars/svg?seed=${s.first.toLowerCase()}`,
        bio: `CSE Major student. Deep interest in software systems and engineering courses.`,
        university: 'State Technical University',
        section: i % 2 === 0 ? 'A' : 'B'
      }
    });
    students.push(profile);
  }

  // 6. Enroll all 10 students in the same 5 Semester 6 subjects
  console.log('🔄 Enrolling all 10 student profiles...');
  for (const st of students) {
    for (const sub of subjects) {
      await prisma.enrollment.create({
        data: {
          id: randomUUID(),
          studentId: st.id,
          subjectId: sub.id,
          semesterId: currentSemester.id,
          status: EnrollmentStatus.ENROLLED,
          enrollmentDate: currentSemester.startDate
        }
      });
    }
  }

  // 7. Seed Lecture Notes (4 per subject, uploaded by permanent faculty uploader)
  console.log('📝 Seeding lecture notes (4 per subject)...');
  const subjectNotesMap: Record<string, string[]> = {
    'CS306': [
      'Unit 1: Supervised Learning Models & Linear Regression.pdf',
      'Unit 2: Classification Systems, SVMs and Decision Trees.pdf',
      'Unit 3: Unsupervised Clustering & K-Means Algorithm.pdf',
      'Unit 4: Introduction to Deep Learning & Feedforward Networks.pdf'
    ],
    'CS307': [
      'Unit 1: Lexical Analysis & DFA State Minimization.pdf',
      'Unit 2: Syntax Analysis & LR(1) Parser Tables.pdf',
      'Unit 3: Syntax Directed Translation & Type Checking.pdf',
      'Unit 4: Intermediate Code Generation & Three-Address Code.pdf'
    ],
    'CS308': [
      'Unit 1: Classical Symmetric Cipher Block Systems.pdf',
      'Unit 2: Public Key Infrastructure & RSA Cryptosystem.pdf',
      'Unit 3: Hash Functions & Digital Signature Standard.pdf',
      'Unit 4: IP Security, TLS Protocols & Firewall Architectures.pdf'
    ],
    'CS309': [
      'Unit 1: Introduction to Service Models IaaS, PaaS, SaaS.pdf',
      'Unit 2: Virtualization Mechanics & Hypervisor Structures.pdf',
      'Unit 3: AWS Core Infrastructure & Identity IAM Setup.pdf',
      'Unit 4: Serverless Computing & Microservices Deployment.pdf'
    ],
    'CS310': [
      'Unit 1: Data Warehousing Architectures & OLAP Operations.pdf',
      'Unit 2: Data Preprocessing Techniques & Attribute Selection.pdf',
      'Unit 3: Apriori Association Rule Mining Algorithms.pdf',
      'Unit 4: Clustering Paradigms, K-Medoids & Outliers.pdf'
    ]
  };

  const notesList = [];
  for (const sub of subjects) {
    const customNotes = subjectNotesMap[sub.code];
    const faculty = professors[sub.facultyIndex];

    for (let index = 0; index < customNotes.length; index++) {
      const title = customNotes[index];
      const note = await prisma.note.create({
        data: {
          id: randomUUID(),
          title,
          description: `Comprehensive lecture note resources covering ${title.replace('.pdf', '')} for ${sub.name}.`,
          subjectId: sub.id,
          semesterId: currentSemester.id,
          uploadedById: faculty.id,
          fileUrl: `/uploads/notes/${sub.code}_note_${index + 1}.pdf`,
          fileType: 'PDF',
          fileSize: Math.floor(Math.random() * 4000000) + 1200000,
          downloads: Math.floor(Math.random() * 40) + 15,
          views: Math.floor(Math.random() * 70) + 30,
          likesCount: Math.floor(Math.random() * 15) + 5
        }
      });
      notesList.push(note);
    }
  }

  // 8. Seed Study Materials (3 per subject: Textbook, Reference Book, Lab Manual, uploaded by permanent faculty)
  console.log('📕 Seeding Study Materials (3 per subject)...');
  const materialsList = [
    {
      code: 'CS306',
      items: [
        { title: 'Pattern Recognition and Machine Learning - Bishop', category: StudyMaterialCategory.TEXTBOOK },
        { title: 'Hands-On Machine Learning - Aurélien Géron', category: StudyMaterialCategory.REFERENCE_BOOK },
        { title: 'Machine Learning Practical Laboratory Exercises', category: StudyMaterialCategory.LAB_MANUAL }
      ]
    },
    {
      code: 'CS307',
      items: [
        { title: 'Compilers: Principles, Techniques, and Tools - Aho & Ullman', category: StudyMaterialCategory.TEXTBOOK },
        { title: 'Engineering a Compiler - Cooper & Torczon', category: StudyMaterialCategory.REFERENCE_BOOK },
        { title: 'Lex & Yacc Parser Laboratory Manual', category: StudyMaterialCategory.LAB_MANUAL }
      ]
    },
    {
      code: 'CS308',
      items: [
        { title: 'Cryptography and Network Security - William Stallings', category: StudyMaterialCategory.TEXTBOOK },
        { title: 'Applied Cryptography - Bruce Schneier', category: StudyMaterialCategory.REFERENCE_BOOK },
        { title: 'Practical Cryptography & OpenSSL Toolkit Manual', category: StudyMaterialCategory.LAB_MANUAL }
      ]
    },
    {
      code: 'CS309',
      items: [
        { title: 'Cloud Computing: Principles and Paradigms - Rajkumar Buyya', category: StudyMaterialCategory.TEXTBOOK },
        { title: 'AWS Certified Solutions Architect Study Guide', category: StudyMaterialCategory.REFERENCE_BOOK },
        { title: 'AWS Cloud Lab Viva Practical Guidelines', category: StudyMaterialCategory.LAB_MANUAL }
      ]
    },
    {
      code: 'CS310',
      items: [
        { title: 'Data Mining: Concepts and Techniques - Han & Kamber', category: StudyMaterialCategory.TEXTBOOK },
        { title: 'Introduction to Data Mining - Tan, Steinbach, Kumar', category: StudyMaterialCategory.REFERENCE_BOOK },
        { title: 'Data Mining Tool WEKA Hands-on Lab Exercises', category: StudyMaterialCategory.LAB_MANUAL }
      ]
    }
  ];

  for (const mGroup of materialsList) {
    const sub = subjects.find(s => s.code === mGroup.code);
    if (!sub) continue;
    const faculty = professors[sub.facultyIndex];

    for (const item of mGroup.items) {
      await prisma.studyMaterial.create({
        data: {
          id: randomUUID(),
          title: item.title,
          description: `Syllabus resource material for ${sub.name} studies.`,
          category: item.category,
          subjectId: sub.id,
          semesterId: currentSemester.id,
          fileUrl: `/uploads/materials/${sub.code}_${item.category.toLowerCase()}.pdf`,
          fileSize: Math.floor(Math.random() * 8000000) + 1800000,
          uploadedById: faculty.id,
          downloads: Math.floor(Math.random() * 45) + 12,
          views: Math.floor(Math.random() * 85) + 25
        }
      });
    }
  }

  // 9. Seed PYQ Papers (2 per subject: Mid Sem & End Sem, uploaded by permanent faculty)
  console.log('📁 Seeding PYQ papers (2 per subject)...');
  for (const sub of subjects) {
    const faculty = professors[sub.facultyIndex];

    // Mid Sem
    await prisma.pYQ.create({
      data: {
        id: randomUUID(),
        title: `${sub.code} Mid Semester Exam Paper 2025`,
        subjectId: sub.id,
        semesterId: currentSemester.id,
        year: 2025,
        examType: ExamType.MID_SEM,
        fileUrl: `/uploads/pyqs/${sub.code}_midsem_2025.pdf`,
        uploadedById: faculty.id,
        downloads: Math.floor(Math.random() * 40) + 10,
        views: Math.floor(Math.random() * 80) + 20
      }
    });

    // End Sem
    await prisma.pYQ.create({
      data: {
        id: randomUUID(),
        title: `${sub.code} End Semester Solved Question Paper 2024`,
        subjectId: sub.id,
        semesterId: currentSemester.id,
        year: 2024,
        examType: ExamType.END_SEM,
        fileUrl: `/uploads/pyqs/${sub.code}_endsem_2024.pdf`,
        uploadedById: faculty.id,
        downloads: Math.floor(Math.random() * 65) + 20,
        views: Math.floor(Math.random() * 110) + 35
      }
    });
  }

  // 10. Generate Timetable Entries (Monday to Friday, 5 Slots, permanent faculty)
  console.log('🕒 Generating Monday-Friday schedule grid...');
  const weekdays = [
    DayOfWeek.MONDAY,
    DayOfWeek.TUESDAY,
    DayOfWeek.WEDNESDAY,
    DayOfWeek.THURSDAY,
    DayOfWeek.FRIDAY
  ];

  const slots = [
    { time: '09:00 AM - 10:00 AM', room: 'LH-401' },
    { time: '10:15 AM - 11:15 AM', room: 'LH-402' },
    { time: '11:30 AM - 12:30 PM', room: 'LH-403' },
    { time: '02:00 PM - 03:00 PM', room: 'LH-404' },
    { time: '03:15 PM - 04:15 PM', room: 'Lab-3' }
  ];

  for (let dIdx = 0; dIdx < weekdays.length; dIdx++) {
    const day = weekdays[dIdx];
    for (let sIdx = 0; sIdx < slots.length; sIdx++) {
      const subIndex = (dIdx + sIdx) % subjects.length;
      const sub = subjects[subIndex];
      const faculty = professors[sub.facultyIndex];

      await prisma.timetableEntry.create({
        data: {
          id: randomUUID(),
          semesterId: currentSemester.id,
          subjectId: sub.id,
          dayOfWeek: day,
          timeSlot: slots[sIdx].time,
          classroom: slots[sIdx].room,
          facultyName: `Dr. ${faculty.firstName} ${faculty.lastName}`
        }
      });
    }
  }

  // 11. Seeding Attendance Logs (30 classes per student, CS307 is exactly 73.33% for Aditya)
  console.log('📊 Seeding unique attendance records for all 10 students...');
  const baseDate = new Date('2026-02-01');
  const lectureDates: Date[] = [];
  let offset = 0;
  while (lectureDates.length < 30) {
    const date = new Date(baseDate);
    date.setDate(baseDate.getDate() + offset);
    const day = date.getDay();
    if (day !== 0 && day !== 6) { // Weekdays only
      lectureDates.push(date);
    }
    offset++;
  }

  for (const st of students) {
    const isAditya = st.rollNumber === 'BE/10294/22';

    for (const sub of subjects) {
      const isCompilerDesign = sub.code === 'CS307';

      for (let dIdx = 0; dIdx < lectureDates.length; dIdx++) {
        const lDate = lectureDates[dIdx];
        let status: AttendanceStatus;

        if (isAditya && isCompilerDesign) {
          // Yield exactly 73.33% attendance for Aditya in Compiler Design (8 absent out of 30)
          status = [3, 7, 11, 15, 18, 22, 25, 29].includes(dIdx)
            ? AttendanceStatus.ABSENT
            : AttendanceStatus.PRESENT;
        } else {
          // Generate realistic student-specific variations
          const roll = Math.random();
          // Different students have different attendance weights
          const studentSeed = parseInt(st.rollNumber.split('/')[1]) || 10294;
          const presenceThreshold = 0.75 + ((studentSeed % 7) / 7) * 0.20; // range 0.75 to 0.95

          if (roll < presenceThreshold) {
            status = AttendanceStatus.PRESENT;
          } else if (roll < presenceThreshold + 0.05) {
            status = AttendanceStatus.LATE;
          } else {
            status = AttendanceStatus.ABSENT;
          }
        }

        await prisma.attendance.create({
          data: {
            id: randomUUID(),
            studentId: st.id,
            subjectId: sub.id,
            date: lDate,
            status,
            remarks: status === AttendanceStatus.ABSENT ? 'Absent' : status === AttendanceStatus.LATE ? 'Late' : 'Present'
          }
        });
      }
    }
  }

  // 12. Seeding Academic Goals for each student
  console.log('🎯 Seeding Academic Goals...');
  for (const st of students) {
    await prisma.academicGoal.create({
      data: {
        id: randomUUID(),
        studentId: st.id,
        title: 'Achieve aggregate CGPA >= 9.20',
        description: 'Prioritize parser algorithms and secure clear grades in midterm examinations.',
        status: GoalStatus.IN_PROGRESS,
        targetGpa: 9.2,
        dreamCompany: 'Google India',
        preferredStudyHours: 6.0,
        weakSubjects: ['Compiler Design'],
        strongSubjects: ['Machine Learning', 'Cryptography and Network Security'],
        dailyStudyGoal: '4 hours review, 2 hours coding practice'
      }
    });
  }

  // 13. Seeding upcoming exams
  console.log('📅 Seeding Upcoming Exams...');
  const examDates = [
    new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
    new Date(Date.now() + 9 * 24 * 60 * 60 * 1000), // 9 days from now
    new Date(Date.now() + 12 * 24 * 60 * 60 * 1000), // 12 days from now
  ];
  
  await prisma.exam.create({
    data: {
      id: randomUUID(),
      subjectId: subjects[1].id, // Compiler Design
      date: examDates[0],
      type: 'Midterm Exam',
      priority: 'HIGH'
    }
  });
  await prisma.exam.create({
    data: {
      id: randomUUID(),
      subjectId: subjects[0].id, // Machine Learning
      date: examDates[1],
      type: 'Practical Assessment',
      priority: 'MEDIUM'
    }
  });
  await prisma.exam.create({
    data: {
      id: randomUUID(),
      subjectId: subjects[2].id, // Cryptography
      date: examDates[2],
      type: 'Quiz 2',
      priority: 'LOW'
    }
  });

  // 14. Create Bookmarks for each student
  console.log('📌 Pinning note bookmarks...');
  for (const st of students) {
    const shuffledNotes = [...notesList].slice(0, 3);
    for (const note of shuffledNotes) {
      await prisma.noteBookmark.create({
        data: {
          id: randomUUID(),
          studentId: st.id,
          noteId: note.id
        }
      });
    }
  }

  // 15. Create Notifications for each student (10 each)
  console.log('🔔 Sending alerts to student notification centers...');
  const notifTemplates = [
    { title: 'Attendance Shortage Alert', message: 'Your current attendance in Compiler Design is 73.33%, which is below the 75% target threshold.', type: 'academic', isRead: false },
    { title: 'AI Advisor Study Plan Updated', message: 'A new optimized study plan is available based on your Compiler Design goals. Check the AI Advisor.', type: 'ai', isRead: false },
    { title: 'New Study Note Available', message: 'Prof. Rajesh Kumar uploaded a new study guide for Compiler Design Parser.', type: 'academic', isRead: true },
    { title: 'Security Maintenance Completed', message: 'Smart Helper authentication servers updated successfully. Active sessions extended.', type: 'system', isRead: true }
  ];

  for (const st of students) {
    const isAditya = st.rollNumber === 'BE/10294/22';
    for (let k = 0; k < 10; k++) {
      const template = notifTemplates[k % notifTemplates.length];
      
      // Customize message for non-Aditya students
      let message = template.message;
      if (!isAditya && template.title.includes('Attendance')) {
        message = 'Your current attendance in Compiler Design is meeting requirements. Keep up consistent participation!';
      }

      await prisma.notification.create({
        data: {
          id: randomUUID(),
          userId: st.userId,
          title: `${template.title} #${k + 1}`,
          message,
          type: template.type.toUpperCase(),
          isRead: template.isRead,
          createdAt: new Date(Date.now() - k * 3600000)
        }
      });
    }
  }

  console.log('🎉 Seeding successfully completed!');
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:');
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
