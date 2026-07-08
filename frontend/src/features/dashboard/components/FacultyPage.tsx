import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '../../../components/ui/Card';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '../../../components/ui/Table';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/Input';
import { Badge } from '../../../components/ui/Badge';
import { useAuthStore } from '../../../store/useAuthStore';
import { Modal } from '../../../components/ui/Modal';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, BookOpen, Sparkles, Plus, Trash2, UserCheck, 
  TrendingDown, Clock, TrendingUp, HelpCircle, Activity
} from 'lucide-react';

export const FacultyPage = () => {
  const { user } = useAuthStore();
  const [searchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || 'dashboard';

  const facultyName = `${user?.firstName || 'Dr. Anjali'} ${user?.lastName || 'Sharma'}`;
  const facultyEmail = user?.email || 'dr.anjali.sharma@college.edu';

  // Dynamic Mentor-Student Mappings (Realistic Assignments)
  let assignedStudents = [
    { name: 'Aditya Kaushal', roll: '22BCSE1001', attendance: 84.2, gpa: 9.1, status: 'Active' },
    { name: 'Rahul Sharma', roll: '22BCSE1002', attendance: 89.1, gpa: 8.9, status: 'Active' },
    { name: 'Sneha Gupta', roll: '22BCSE1005', attendance: 78.5, gpa: 9.4, status: 'Active' },
  ];

  if (user?.email === 'prof.rajesh.kumar@college.edu') {
    assignedStudents = [
      { name: 'Priya Verma', roll: '22BCSE1003', attendance: 87.5, gpa: 8.7, status: 'Active' },
      { name: 'Aarav Singh', roll: '22BCSE1004', attendance: 91.2, gpa: 9.2, status: 'Active' },
      { name: 'Rohan Mehta', roll: '22BCSE1007', attendance: 74.0, gpa: 7.2, status: 'Shortage Warning' },
    ];
  } else if (user?.email === 'prof.amit.mishra@college.edu') {
    assignedStudents = [
      { name: 'Karan Patel', roll: '22BCSE1008', attendance: 82.3, gpa: 6.8, status: 'Active' },
      { name: 'Ananya Gupta', roll: '22BCSE1006', attendance: 88.4, gpa: 9.5, status: 'Active' },
    ];
  } else if (user?.email === 'dr.neha.verma@college.edu') {
    assignedStudents = [
      { name: 'Aditya Kaushal', roll: '22BCSE1001', attendance: 84.2, gpa: 9.1, status: 'Active' },
      { name: 'Priya Verma', roll: '22BCSE1003', attendance: 87.5, gpa: 8.7, status: 'Active' },
    ];
  } else if (user?.email === 'dr.vivek.singh@college.edu') {
    assignedStudents = [
      { name: 'Rahul Sharma', roll: '22BCSE1002', attendance: 89.1, gpa: 8.9, status: 'Active' },
      { name: 'Aarav Singh', roll: '22BCSE1004', attendance: 91.2, gpa: 9.2, status: 'Active' },
    ];
  }

  // Assigned Course Subjects
  const subjectsList = [
    { id: 'sub-ml', code: 'CS306', name: 'Machine Learning', credits: 4, sem: 'Semester 6', studentsCount: assignedStudents.length },
    { id: 'sub-cd', code: 'CS307', name: 'Compiler Design', credits: 4, sem: 'Semester 6', studentsCount: assignedStudents.length },
    { id: 'sub-cns', code: 'CS308', name: 'Cryptography and Network Security', credits: 3, sem: 'Semester 6', studentsCount: assignedStudents.length },
  ];

  // Notes, Materials, PYQs lists (stateful for dashboard upload shortcuts)
  const [notes, setNotes] = useState<any[]>([
    { id: 'note-1', title: 'Machine Learning - Linear Regression Overview', subject: 'Machine Learning', code: 'CS306', downloads: 48, views: 112, date: '2026-06-25' },
    { id: 'note-2', title: 'Compiler Design - LR Parsing Tables', subject: 'Compiler Design', code: 'CS307', downloads: 35, views: 89, date: '2026-06-28' },
    { id: 'note-3', title: 'Cryptography - RSA Algorithm Walkthrough', subject: 'Cryptography and Network Security', code: 'CS308', downloads: 52, views: 130, date: '2026-06-30' },
  ]);

  const [materials, setMaterials] = useState<any[]>([
    { id: 'mat-1', title: 'Machine Learning Lab Manual', category: 'Lab Manual', subject: 'Machine Learning', downloads: 90, date: '2026-06-22' },
    { id: 'mat-2', title: 'Compiler Design Reference Textbook', category: 'Book', subject: 'Compiler Design', downloads: 42, date: '2026-06-24' },
  ]);

  const [pyqs, setPyqs] = useState<any[]>([
    { id: 'pyq-1', title: 'CS306 Machine Learning Mid Sem 2023', subject: 'Machine Learning', examType: 'MID_SEM', year: 2023, date: '2026-06-20' },
    { id: 'pyq-2', title: 'CS307 Compiler Design End Sem 2022', subject: 'Compiler Design', examType: 'END_SEM', year: 2022, date: '2026-06-21' },
  ]);

  const [announcements, setAnnouncements] = useState<any[]>([
    { id: 'ann-1', title: 'Mid-Sem Marks Clarification Window', content: 'ML clarification is open tomorrow in LH-201 from 2 PM to 4 PM.', priority: 'HIGH', date: '2026-06-25' },
    { id: 'ann-2', title: 'Compiler Design Practical Lab Submission', content: 'Submit lab files by Friday 5 PM.', priority: 'MEDIUM', date: '2026-06-28' },
  ]);

  const assignments = [
    { id: 'asg-1', title: 'ML Assignment 1 - Regularization Proofs', dueDate: '2026-07-10', status: 'Graded (2/3)', subject: 'Machine Learning' },
    { id: 'asg-2', title: 'CD Lab Assignment 2 - Shift-Reduce Parser implementation', dueDate: '2026-07-15', status: 'Pending Review', subject: 'Compiler Design' },
  ];

  // Timetable
  const timetableSlots = [
    { day: 'Monday', time: '09:00 - 10:00', room: 'LH-201', subject: 'Machine Learning (CS306)' },
    { day: 'Tuesday', time: '10:15 - 11:15', room: 'LH-201', subject: 'Compiler Design (CS307)' },
    { day: 'Wednesday', time: '11:30 - 12:30', room: 'LH-202', subject: 'Cryptography (CS308)' },
    { day: 'Thursday', time: '02:00 - 03:00', room: 'LH-202', subject: 'Compiler Design (CS307)' },
    { day: 'Friday', time: '03:15 - 05:15', room: 'Lab-2', subject: 'Machine Learning Lab (CS306)' },
  ];

  // Modal states for Shortcuts
  const [isNoteModalOpen, setIsNoteModalOpen] = useState(false);
  const [noteTitle, setNoteTitle] = useState('');
  const [noteSub, setNoteSub] = useState('CS306');

  const [isMatModalOpen, setIsMatModalOpen] = useState(false);
  const [matTitle, setMatTitle] = useState('');
  const [matSub, setMatSub] = useState('CS306');
  const [matCat, setMatCat] = useState('Lab Manual');

  const [isPyqModalOpen, setIsPyqModalOpen] = useState(false);
  const [pyqTitle, setPyqTitle] = useState('');
  const [pyqSub, setPyqSub] = useState('CS306');
  const [pyqYear, setPyqYear] = useState('2025');
  const [pyqType, setPyqType] = useState('MID_SEM');

  // Announcements form
  const [newAnnTitle, setNewAnnTitle] = useState('');
  const [newAnnContent, setNewAnnContent] = useState('');
  const [newAnnPriority, setNewAnnPriority] = useState<'LOW' | 'MEDIUM' | 'HIGH'>('MEDIUM');

  // Attendance logging state
  const [attendanceSubject, setAttendanceSubject] = useState('CS306');
  const [attendanceDate, setAttendanceDate] = useState(new Date().toISOString().split('T')[0]);
  const [attendanceLogs, setAttendanceLogs] = useState<Record<string, 'PRESENT' | 'ABSENT'>>({});

  // Question Paper Generator state
  const [genSubject, setGenSubject] = useState('CS306');
  const [genUnits, setGenUnits] = useState('Unit 1 & 2');
  const [genDifficulty, setGenDifficulty] = useState('Medium');
  const [generatedPaper, setGeneratedPaper] = useState<any | null>(null);
  const [genLoading, setGenLoading] = useState(false);

  // Profile Form state
  const [profPhone, setProfPhone] = useState('+91 98765 43210');
  const [profOffice, setProfOffice] = useState('CS Block Room 402');

  const handleUploadNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteTitle.trim()) return;
    const newNote = {
      id: `note-${Date.now()}`,
      title: noteTitle,
      subject: subjectsList.find(s => s.code === noteSub)?.name || noteSub,
      code: noteSub,
      downloads: 0,
      views: 0,
      date: new Date().toISOString().split('T')[0]
    };
    setNotes([newNote, ...notes]);
    toast.success('Lecture Note uploaded successfully!');
    setNoteTitle('');
    setIsNoteModalOpen(false);
  };

  const handleUploadMaterial = (e: React.FormEvent) => {
    e.preventDefault();
    if (!matTitle.trim()) return;
    const newMat = {
      id: `mat-${Date.now()}`,
      title: matTitle,
      category: matCat,
      subject: subjectsList.find(s => s.code === matSub)?.name || matSub,
      downloads: 0,
      date: new Date().toISOString().split('T')[0]
    };
    setMaterials([newMat, ...materials]);
    toast.success('Study Material uploaded successfully!');
    setMatTitle('');
    setIsMatModalOpen(false);
  };

  const handleUploadPyq = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pyqTitle.trim()) return;
    const newPyq = {
      id: `pyq-${Date.now()}`,
      title: pyqTitle,
      subject: subjectsList.find(s => s.code === pyqSub)?.name || pyqSub,
      examType: pyqType,
      year: Number(pyqYear),
      date: new Date().toISOString().split('T')[0]
    };
    setPyqs([newPyq, ...pyqs]);
    toast.success('PYQ added successfully!');
    setPyqTitle('');
    setIsPyqModalOpen(false);
  };

  const handleBroadcastAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAnnTitle.trim() || !newAnnContent.trim()) return;
    const newAnn = {
      id: `ann-${Date.now()}`,
      title: newAnnTitle,
      content: newAnnContent,
      priority: newAnnPriority,
      date: new Date().toISOString().split('T')[0]
    };
    setAnnouncements([newAnn, ...announcements]);
    toast.success('Notice broadcasted to all students!');
    setNewAnnTitle('');
    setNewAnnContent('');
  };

  const handleLogAttendance = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success(`Attendance roster successfully registered for ${attendanceSubject} on ${attendanceDate}!`);
  };

  const handleGeneratePaper = (e: React.FormEvent) => {
    e.preventDefault();
    setGenLoading(true);
    setGeneratedPaper(null);
    setTimeout(() => {
      setGeneratedPaper({
        subject: subjectsList.find(s => s.code === genSubject)?.name || genSubject,
        units: genUnits,
        difficulty: genDifficulty,
        date: new Date().toLocaleDateString(),
        questions: [
          { q: 'Explain the bias-variance tradeoff mathematically. (10 Marks)' },
          { q: 'Design an optimal shift-reduce parsing trace for the expression "a + b * c". (15 Marks)' },
          { q: 'Prove RSA cryptographical correctness for two prime vectors p=61 and q=53. (15 Marks)' }
        ]
      });
      setGenLoading(false);
      toast.success('Question Paper generated successfully by AI!');
    }, 1000);
  };

  // Student list computations
  const weakStudents = assignedStudents.filter(s => s.attendance < 75 || s.gpa < 7.5);
  const topStudents = assignedStudents.filter(s => s.gpa >= 9.0);

  return (
    <div className="w-full max-w-[1400px] mx-auto space-y-8 select-none pb-12">
      
      {/* Dynamic Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-border/40 pb-6">
        <div className="space-y-2">
          <h1 className="text-[34px] font-bold tracking-tight text-foreground flex items-center space-x-3">
            <Users className="h-8 w-8 text-primary animate-pulse" />
            <span>Faculty Management Suite</span>
          </h1>
          <p className="text-[17px] text-muted-foreground">Release syllabus resources, log attendee compliance metrics, and scan student grade cards</p>
        </div>
        <div className="flex items-center space-x-2.5 text-[15px] font-semibold text-foreground bg-secondary border border-border px-4 py-2.5 rounded-xl">
          <Sparkles className="h-5 w-5 text-rose-500 fill-rose-500" />
          <span>Faculty: {facultyName}</span>
        </div>
      </div>

      {/* Tab Panels Container */}
      <AnimatePresence mode="wait">
        
        {/* 1. DASHBOARD TAB */}
        {activeTab === 'dashboard' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
            
            {/* Quick Metrics Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="hover:scale-[1.01] transition-transform bg-card border-border shadow-premium">
                <CardHeader className="flex flex-row items-center justify-between pb-3 space-y-0 p-8">
                  <span className="text-[14px] font-semibold uppercase tracking-wider text-muted-foreground/80">Assigned Mentees</span>
                  <div className="p-2.5 rounded-xl bg-primary/10 text-primary shrink-0">
                    <Users className="h-6 w-6" />
                  </div>
                </CardHeader>
                <CardContent className="p-8 pt-0">
                  <div className="text-[32px] font-bold tracking-tight text-foreground">{assignedStudents.length} active</div>
                  <p className="text-[15px] text-muted-foreground mt-2 truncate">Section CSE-A mentorship</p>
                </CardContent>
              </Card>

              <Card className="hover:scale-[1.01] transition-transform bg-card border-border shadow-premium">
                <CardHeader className="flex flex-row items-center justify-between pb-3 space-y-0 p-8">
                  <span className="text-[14px] font-semibold uppercase tracking-wider text-muted-foreground/80">Courses release</span>
                  <div className="p-2.5 rounded-xl bg-primary/10 text-primary shrink-0">
                    <BookOpen className="h-6 w-6" />
                  </div>
                </CardHeader>
                <CardContent className="p-8 pt-0">
                  <div className="text-[32px] font-bold tracking-tight text-foreground">{subjectsList.length} subjects</div>
                  <p className="text-[15px] text-muted-foreground mt-2 truncate">B.Tech term modules</p>
                </CardContent>
              </Card>

              <Card className="hover:scale-[1.01] transition-transform bg-card border-border shadow-premium">
                <CardHeader className="flex flex-row items-center justify-between pb-3 space-y-0 p-8">
                  <span className="text-[14px] font-semibold uppercase tracking-wider text-muted-foreground/80">Average Attendance</span>
                  <div className="p-2.5 rounded-xl bg-primary/10 text-primary shrink-0">
                    <UserCheck className="h-6 w-6" />
                  </div>
                </CardHeader>
                <CardContent className="p-8 pt-0">
                  <div className="text-[32px] font-bold tracking-tight text-foreground">83.6%</div>
                  <p className="text-[15px] text-muted-foreground mt-2 truncate">Assigned cohort average</p>
                </CardContent>
              </Card>

              <Card className="hover:scale-[1.01] transition-transform bg-card border-border shadow-premium">
                <CardHeader className="flex flex-row items-center justify-between pb-3 space-y-0 p-8">
                  <span className="text-[14px] font-semibold uppercase tracking-wider text-muted-foreground/80">Classes today</span>
                  <div className="p-2.5 rounded-xl bg-primary/10 text-primary shrink-0">
                    <Clock className="h-6 w-6" />
                  </div>
                </CardHeader>
                <CardContent className="p-8 pt-0">
                  <div className="text-[32px] font-bold tracking-tight text-foreground">2 slots</div>
                  <p className="text-[15px] text-muted-foreground mt-2 truncate">LH-201 and Lab-2 sessions</p>
                </CardContent>
              </Card>
            </div>

            {/* Quick Upload Shortcuts Panel */}
            <Card className="bg-[#111827]/30 border-border/40">
              <CardHeader className="pb-3">
                <CardTitle className="text-xs font-bold uppercase tracking-wider text-foreground">Quick release shortcuts</CardTitle>
                <CardDescription className="text-[10px]">Upload materials and exam papers directly to students</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-3">
                <Button variant="primary" size="sm" onClick={() => setIsNoteModalOpen(true)} className="rounded-xl text-xs font-bold">
                  <Plus className="h-4 w-4 mr-1.5" /> Upload Lecture Notes
                </Button>
                <Button variant="outline" size="sm" onClick={() => setIsMatModalOpen(true)} className="rounded-xl text-xs font-bold">
                  <Plus className="h-4 w-4 mr-1.5" /> Upload Study Material
                </Button>
                <Button variant="outline" size="sm" onClick={() => setIsPyqModalOpen(true)} className="rounded-xl text-xs font-bold">
                  <Plus className="h-4 w-4 mr-1.5" /> Upload PYQ Paper
                </Button>
              </CardContent>
            </Card>

            {/* Main Roster & Performance Overview grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Left Column: Today's Classes & Roster */}
              <div className="lg:col-span-2 space-y-6">
                
                {/* Today's Classes */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-xs font-bold uppercase tracking-wider text-foreground">Today's Class Schedule</CardTitle>
                    <CardDescription className="text-[10px]">Scheduled teaching grids for today</CardDescription>
                  </CardHeader>
                  <CardContent className="p-0">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Session Time</TableHead>
                          <TableHead>Course</TableHead>
                          <TableHead>Location</TableHead>
                          <TableHead>Attendance Status</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        <TableRow>
                          <TableCell className="font-mono text-xs font-semibold">09:00 - 10:00</TableCell>
                          <TableCell className="font-bold text-foreground">Machine Learning (CS306)</TableCell>
                          <TableCell className="text-xs">LH-201</TableCell>
                          <TableCell><Badge variant="outline" className="text-[9px] border-emerald-500/20 text-emerald-400 bg-emerald-500/5">Attendance Logged</Badge></TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell className="font-mono text-xs font-semibold">03:15 - 05:15</TableCell>
                          <TableCell className="font-bold text-foreground">Machine Learning Lab (CS306)</TableCell>
                          <TableCell className="text-xs">Lab-2</TableCell>
                          <TableCell><Badge variant="outline" className="text-[9px] border-amber-500/20 text-amber-400 bg-amber-500/5 animate-pulse">Pending Release</Badge></TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>

                {/* Recent Student Activity */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-xs font-bold uppercase tracking-wider text-foreground">Recent Student Activity</CardTitle>
                    <CardDescription className="text-[10px]">Logs of student downloads and material access</CardDescription>
                  </CardHeader>
                  <CardContent className="p-0">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Student Name</TableHead>
                          <TableHead>Action</TableHead>
                          <TableHead>Resource</TableHead>
                          <TableHead className="text-right">Timestamp</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        <TableRow>
                          <TableCell className="font-bold text-foreground">Aditya Kaushal</TableCell>
                          <TableCell className="text-xs">Downloaded PDF Note</TableCell>
                          <TableCell className="text-xs text-muted-foreground truncate max-w-[200px]">CS306 - Machine Learning Overviews</TableCell>
                          <TableCell className="text-right text-[10px]">12 Mins Ago</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell className="font-bold text-foreground">Sneha Gupta</TableCell>
                          <TableCell className="text-xs">Viewed Lab Manual</TableCell>
                          <TableCell className="text-xs text-muted-foreground truncate max-w-[200px]">CS307 - Practical Lab File Solutions</TableCell>
                          <TableCell className="text-right text-[10px]">45 Mins Ago</TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </div>

              {/* Right Column: Performance Alerts & Announcements */}
              <div className="lg:col-span-1 space-y-6">
                
                {/* Cohort Performance Alerts */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-xs font-bold uppercase tracking-wider text-foreground">Mentees Performance Alerts</CardTitle>
                    <CardDescription className="text-[10px]">Quick tracking of outstanding or flagging grades</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {/* Top Performers */}
                    <div className="space-y-2">
                      <p className="text-[9px] font-bold text-emerald-400 uppercase tracking-widest flex items-center"><TrendingUp className="h-3 w-3 mr-1" /> Top Performing (GPA &gt; 9.0)</p>
                      {topStudents.map((st, idx) => (
                        <div key={idx} className="flex justify-between items-center text-xs p-2 bg-[#151A21] border border-border/40 rounded-xl">
                          <span className="font-bold text-foreground">{st.name}</span>
                          <span className="font-mono text-emerald-400 font-bold">{st.gpa} CGPA</span>
                        </div>
                      ))}
                    </div>

                    {/* Weak Performers */}
                    <div className="space-y-2">
                      <p className="text-[9px] font-bold text-destructive uppercase tracking-widest flex items-center"><TrendingDown className="h-3 w-3 mr-1" /> Weak / Attendance warning (&lt; 75%)</p>
                      {weakStudents.length > 0 ? (
                        weakStudents.map((st, idx) => (
                          <div key={idx} className="flex justify-between items-center text-xs p-2 bg-[#151A21] border border-destructive/20 rounded-xl">
                            <span className="font-bold text-foreground">{st.name}</span>
                            <span className="font-mono text-destructive font-bold">{st.attendance}% ATT</span>
                          </div>
                        ))
                      ) : (
                        <div className="p-2.5 text-center text-muted-foreground text-[10px]">No warning cases detected.</div>
                      )}
                    </div>
                  </CardContent>
                </Card>

                {/* Announcements Roster Widget */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-xs font-bold uppercase tracking-wider text-foreground">Recent Notices</CardTitle>
                    <CardDescription className="text-[10px]">Active bulletins sent out</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {announcements.slice(0, 2).map((ann) => (
                      <div key={ann.id} className="p-2.5 bg-[#151A21] border border-border/40 rounded-xl space-y-1">
                        <div className="flex justify-between items-center">
                          <h4 className="font-bold text-xs text-foreground line-clamp-1">{ann.title}</h4>
                          <Badge variant={ann.priority === 'HIGH' ? 'destructive' : 'secondary'} className="text-[8px] py-0 px-1.5">{ann.priority}</Badge>
                        </div>
                        <p className="text-[10px] text-muted-foreground line-clamp-2">{ann.content}</p>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </div>
          </motion.div>
        )}

        {/* 2. ASSIGNED SUBJECTS TAB */}
        {activeTab === 'subjects' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-xs font-bold uppercase tracking-wider text-foreground">Assigned Syllabus Courses</CardTitle>
                <CardDescription className="text-[10px]">Core subjects assigned for instruction</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Course Code</TableHead>
                      <TableHead>Subject Name</TableHead>
                      <TableHead>Credits</TableHead>
                      <TableHead>Enrolled Students</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {subjectsList.map((sub, idx) => (
                      <TableRow key={idx}>
                        <TableCell className="font-mono font-bold text-primary">{sub.code}</TableCell>
                        <TableCell className="font-semibold text-foreground">{sub.name}</TableCell>
                        <TableCell className="text-xs font-semibold">{sub.credits} Units</TableCell>
                        <TableCell className="text-xs font-bold">{sub.studentsCount} Students</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* 3. ASSIGNED STUDENTS TAB */}
        {activeTab === 'students' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-xs font-bold uppercase tracking-wider text-foreground">Student Roster Registry</CardTitle>
                <CardDescription className="text-[10px]">Realistically assigned mentees & academic compliance rates</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Student Name</TableHead>
                      <TableHead>Roll Number</TableHead>
                      <TableHead>Attendance Rate</TableHead>
                      <TableHead>CGPA</TableHead>
                      <TableHead>Syllabus Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {assignedStudents.map((st, idx) => (
                      <TableRow key={idx}>
                        <TableCell className="font-bold text-foreground">{st.name}</TableCell>
                        <TableCell className="font-mono text-xs">{st.roll}</TableCell>
                        <TableCell className={`text-xs font-bold ${st.attendance < 75 ? 'text-destructive' : 'text-emerald-400'}`}>
                          {st.attendance}%
                        </TableCell>
                        <TableCell className="text-xs font-semibold">{st.gpa} / 10</TableCell>
                        <TableCell>
                          <Badge variant={st.attendance < 75 ? 'destructive' : 'secondary'} className="text-[9px] capitalize">
                            {st.status}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* 4. ATTENDANCE MANAGEMENT TAB */}
        {activeTab === 'attendance' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            <Card className="max-w-xl mx-auto">
              <CardHeader>
                <CardTitle className="text-xs font-bold uppercase tracking-wider text-foreground">Log Attendance Register</CardTitle>
                <CardDescription className="text-[10px]">Select subject and log daily class attendee metrics</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleLogAttendance} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-muted-foreground uppercase">Subject</label>
                      <select value={attendanceSubject} onChange={(e) => setAttendanceSubject(e.target.value)} className="flex h-10 w-full rounded-xl border border-border bg-background px-3 text-xs focus:outline-none">
                        <option value="CS306">CS306 - Machine Learning</option>
                        <option value="CS307">CS307 - Compiler Design</option>
                        <option value="CS308">CS308 - Cryptography</option>
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-muted-foreground uppercase">Session Date</label>
                      <Input type="date" value={attendanceDate} onChange={(e) => setAttendanceDate(e.target.value)} className="h-10 rounded-xl" />
                    </div>
                  </div>

                  <div className="border-t border-border/40 pt-4 space-y-3.5">
                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Students Attendance Checklist</p>
                    {assignedStudents.map((st) => (
                      <div key={st.roll} className="flex justify-between items-center bg-[#151A21] border border-border/40 p-2.5 rounded-xl">
                        <div className="text-xs">
                          <p className="font-bold text-foreground">{st.name}</p>
                          <p className="text-[9px] text-muted-foreground">{st.roll}</p>
                        </div>
                        <div className="flex gap-2">
                          <Button
                            type="button"
                            variant={attendanceLogs[st.roll] !== 'ABSENT' ? 'primary' : 'outline'}
                            size="sm"
                            className="h-8 rounded-lg text-xs"
                            onClick={() => setAttendanceLogs({ ...attendanceLogs, [st.roll]: 'PRESENT' })}
                          >
                            Present
                          </Button>
                          <Button
                            type="button"
                            variant={attendanceLogs[st.roll] === 'ABSENT' ? 'destructive' : 'outline'}
                            size="sm"
                            className="h-8 rounded-lg text-xs"
                            onClick={() => setAttendanceLogs({ ...attendanceLogs, [st.roll]: 'ABSENT' })}
                          >
                            Absent
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <Button type="submit" variant="primary" className="w-full h-10 rounded-xl text-xs font-bold mt-4">
                    Register Cohort Attendance
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* 5. LECTURE NOTES TAB */}
        {activeTab === 'notes' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-sm font-bold text-foreground">Lecture Notes Catalog</h3>
              <Button variant="primary" size="sm" onClick={() => setIsNoteModalOpen(true)} className="text-xs font-bold rounded-xl h-8">
                <Plus className="h-4 w-4 mr-1.5" /> Upload Note
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {notes.map((note) => (
                <Card key={note.id} className="hover:scale-[1.01] transition-transform flex flex-col justify-between">
                  <CardHeader className="pb-2">
                    <Badge variant="outline" className="w-fit">{note.code}</Badge>
                    <CardTitle className="text-xs font-extrabold text-foreground mt-2 line-clamp-1">{note.title}</CardTitle>
                    <CardDescription className="text-[10px]">{note.subject}</CardDescription>
                  </CardHeader>
                  <CardContent className="text-xs space-y-2 pb-4">
                    <div className="flex justify-between text-muted-foreground border-t border-border/40 pt-2.5">
                      <span>Downloads: <b className="text-foreground">{note.downloads}</b></span>
                      <span>Views: <b className="text-foreground">{note.views}</b></span>
                    </div>
                  </CardContent>
                  <CardFooter className="border-t border-border/40 pt-3 flex justify-end gap-2">
                    <Button variant="outline" size="icon" className="action-btn text-destructive hover:bg-destructive/10 hover:text-destructive" onClick={() => {
                      setNotes(notes.filter(n => n.id !== note.id));
                      toast.success('Note file deleted.');
                    }}>
                      <Trash2 />
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </motion.div>
        )}

        {/* 6. STUDY MATERIALS TAB */}
        {activeTab === 'materials' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-sm font-bold text-foreground">Curated Study Materials</h3>
              <Button variant="primary" size="sm" onClick={() => setIsMatModalOpen(true)} className="text-xs font-bold rounded-xl h-8">
                <Plus className="h-4 w-4 mr-1.5" /> Upload Material
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {materials.map((mat) => (
                <Card key={mat.id} className="hover:scale-[1.01] transition-transform flex flex-col justify-between">
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-center">
                      <Badge variant="outline">{mat.subject}</Badge>
                      <Badge variant="secondary" className="capitalize text-[9px]">{mat.category}</Badge>
                    </div>
                    <CardTitle className="text-xs font-extrabold text-foreground mt-3 line-clamp-1">{mat.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-xs space-y-2 pb-4">
                    <div className="text-muted-foreground border-t border-border/40 pt-2.5">
                      Downloads: <b className="text-foreground">{mat.downloads}</b>
                    </div>
                  </CardContent>
                  <CardFooter className="border-t border-border/40 pt-3 flex justify-end gap-2">
                    <Button variant="outline" size="icon" className="action-btn text-destructive hover:bg-destructive/10 hover:text-destructive" onClick={() => {
                      setMaterials(materials.filter(m => m.id !== mat.id));
                      toast.success('Study reference deleted.');
                    }}>
                      <Trash2 />
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </motion.div>
        )}

        {/* 7. PYQ PAPERS TAB */}
        {activeTab === 'pyqs' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-sm font-bold text-foreground">Past Examination Papers</h3>
              <Button variant="primary" size="sm" onClick={() => setIsPyqModalOpen(true)} className="text-xs font-bold rounded-xl h-8">
                <Plus className="h-4 w-4 mr-1.5" /> Upload PYQ
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {pyqs.map((pyq) => (
                <Card key={pyq.id} className="hover:scale-[1.01] transition-transform flex flex-col justify-between">
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-center">
                      <Badge variant="outline">{pyq.subject}</Badge>
                      <Badge variant="secondary">{pyq.examType.replace('_', ' ')}</Badge>
                    </div>
                    <CardTitle className="text-xs font-extrabold text-foreground mt-3 line-clamp-1">{pyq.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-xs space-y-2 pb-4">
                    <div className="text-muted-foreground border-t border-border/40 pt-2.5">
                      Target Exam Year: <b className="text-foreground">{pyq.year}</b>
                    </div>
                  </CardContent>
                  <CardFooter className="border-t border-border/40 pt-3 flex justify-end gap-2">
                    <Button variant="outline" size="icon" className="action-btn text-destructive hover:bg-destructive/10 hover:text-destructive" onClick={() => {
                      setPyqs(pyqs.filter(p => p.id !== pyq.id));
                      toast.success('Exam paper deleted.');
                    }}>
                      <Trash2 />
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </motion.div>
        )}

        {/* 8. ASSIGNMENTS TAB */}
        {activeTab === 'assignments' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-xs font-bold uppercase tracking-wider text-foreground">Course Assignments</CardTitle>
                <CardDescription className="text-[10px]">View released assignments and grading statuses</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Assignment Title</TableHead>
                      <TableHead>Subject</TableHead>
                      <TableHead>Due Date</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {assignments.map((asg) => (
                      <TableRow key={asg.id}>
                        <TableCell className="font-semibold text-foreground">{asg.title}</TableCell>
                        <TableCell className="text-xs">{asg.subject}</TableCell>
                        <TableCell className="text-xs font-mono">{asg.dueDate}</TableCell>
                        <TableCell><Badge variant="secondary" className="text-[9px]">{asg.status}</Badge></TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* 9. ANNOUNCEMENTS TAB */}
        {activeTab === 'announcements' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <Card className="lg:col-span-1">
                <CardHeader>
                  <CardTitle className="text-xs font-bold uppercase tracking-wider text-foreground">Broadcast Bulletin</CardTitle>
                  <CardDescription className="text-[10px]">Create announcements for student dashboard feeds</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleBroadcastAnnouncement} className="space-y-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-muted-foreground uppercase">Title</label>
                      <Input placeholder="Enter notice title..." value={newAnnTitle} onChange={(e) => setNewAnnTitle(e.target.value)} className="h-10 rounded-xl" />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-muted-foreground uppercase">Content Details</label>
                      <textarea
                        value={newAnnContent}
                        onChange={(e) => setNewAnnContent(e.target.value)}
                        placeholder="Write detailed notice information..."
                        rows={4}
                        className="flex w-full rounded-xl border border-border bg-background/50 p-3 text-xs focus:outline-none focus:ring-1 focus:ring-primary text-foreground"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-muted-foreground uppercase">Priority Status</label>
                      <select value={newAnnPriority} onChange={(e: any) => setNewAnnPriority(e.target.value)} className="flex h-10 w-full rounded-xl border border-border bg-background px-3 text-xs focus:outline-none">
                        <option value="LOW">Low</option>
                        <option value="MEDIUM">Medium</option>
                        <option value="HIGH">High</option>
                      </select>
                    </div>
                    <Button type="submit" variant="primary" className="w-full h-10 rounded-xl text-xs font-bold mt-2">
                      Dispatch Announcement
                    </Button>
                  </form>
                </CardContent>
              </Card>

              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle className="text-xs font-bold uppercase tracking-wider text-foreground">Announcement Logs</CardTitle>
                  <CardDescription className="text-[10px]">History of dispatched campus bulletins</CardDescription>
                </CardHeader>
                <CardContent className="p-0">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Details</TableHead>
                        <TableHead>Scope</TableHead>
                        <TableHead>Priority</TableHead>
                        <TableHead className="text-right">Action</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {announcements.map((ann) => (
                        <TableRow key={ann.id}>
                          <TableCell className="max-w-[200px] truncate">
                            <p className="font-bold text-foreground">{ann.title}</p>
                            <p className="text-[10px] text-muted-foreground truncate">{ann.content}</p>
                          </TableCell>
                          <TableCell className="text-xs font-mono">CSE Students</TableCell>
                          <TableCell><Badge variant={ann.priority === 'HIGH' ? 'destructive' : 'secondary'} className="text-[9px]">{ann.priority}</Badge></TableCell>
                          <TableCell className="text-right" onClick={(e) => e.stopPropagation()}>
                            <Button variant="ghost" size="icon" className="action-btn text-destructive" onClick={() => setAnnouncements(announcements.filter(a => a.id !== ann.id))}>
                              <Trash2 />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </div>
          </motion.div>
        )}

        {/* 10. TIMETABLE TAB */}
        {activeTab === 'timetable' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            <Card className="max-w-xl mx-auto">
              <CardHeader>
                <CardTitle className="text-xs font-bold uppercase tracking-wider text-foreground">Weekly Teaching Timetable</CardTitle>
                <CardDescription className="text-[10px]">My teaching grids and slot allocations</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {timetableSlots.map((slot, idx) => (
                  <div key={idx} className="p-3 bg-[#151A21] border border-border/40 rounded-xl flex justify-between items-center">
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <span className="text-[10px] font-extrabold uppercase text-primary">{slot.day}</span>
                        <Badge variant="outline" className="text-[9px] py-0 px-2 font-mono">{slot.room}</Badge>
                      </div>
                      <h4 className="font-bold text-xs text-foreground">{slot.subject}</h4>
                    </div>
                    <div className="flex items-center space-x-1.5 text-xs text-muted-foreground font-semibold">
                      <Clock className="h-4 w-4" />
                      <span>{slot.time}</span>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* 11. QUESTION PAPER GENERATOR TAB */}
        {activeTab === 'generator' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <Card className="lg:col-span-1">
                <CardHeader>
                  <CardTitle className="text-xs font-bold uppercase tracking-wider text-foreground">AI Exam Paper Generator</CardTitle>
                  <CardDescription className="text-[10px]">Generate dynamic question papers with AI</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleGeneratePaper} className="space-y-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-muted-foreground uppercase">Subject Course</label>
                      <select value={genSubject} onChange={(e) => setGenSubject(e.target.value)} className="flex h-10 w-full rounded-xl border border-border bg-background px-3 text-xs focus:outline-none">
                        <option value="CS306">CS306 - Machine Learning</option>
                        <option value="CS307">CS307 - Compiler Design</option>
                        <option value="CS308">CS308 - Cryptography</option>
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-muted-foreground uppercase">Syllabus Scope</label>
                      <select value={genUnits} onChange={(e) => setGenUnits(e.target.value)} className="flex h-10 w-full rounded-xl border border-border bg-background px-3 text-xs focus:outline-none">
                        <option value="Unit 1 & 2">Unit 1 & 2 (Mid-Sem Scope)</option>
                        <option value="Unit 3 & 4">Unit 3 & 4 (Post-Midterm)</option>
                        <option value="Full Syllabus">Full Syllabus (End-Sem Scope)</option>
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-muted-foreground uppercase">Cognitive Difficulty</label>
                      <select value={genDifficulty} onChange={(e) => setGenDifficulty(e.target.value)} className="flex h-10 w-full rounded-xl border border-border bg-background px-3 text-xs focus:outline-none">
                        <option value="Easy">Easy (Recall basis)</option>
                        <option value="Medium">Medium (Application basis)</option>
                        <option value="Hard">Hard (Analytical proofs)</option>
                      </select>
                    </div>
                    <Button type="submit" variant="primary" disabled={genLoading} className="w-full h-10 rounded-xl text-xs font-bold mt-2">
                      {genLoading ? 'Generating paper...' : 'Generate Question Paper'}
                    </Button>
                  </form>
                </CardContent>
              </Card>

              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle className="text-xs font-bold uppercase tracking-wider text-foreground">Generated Paper Output</CardTitle>
                  <CardDescription className="text-[10px]">Structured preview of AI generated exam paper</CardDescription>
                </CardHeader>
                <CardContent className="min-h-[250px] flex items-center justify-center border border-dashed border-border/80 rounded-2xl p-6">
                  {genLoading ? (
                    <div className="text-center space-y-2">
                      <Activity className="h-8 w-8 text-primary animate-spin mx-auto" />
                      <p className="text-xs text-muted-foreground">AI is selecting curriculum questions...</p>
                    </div>
                  ) : generatedPaper ? (
                    <div className="w-full space-y-4 text-xs font-mono text-foreground border border-border/60 p-5 rounded-xl bg-[#111827]/40 leading-relaxed">
                      <div className="text-center border-b border-border/40 pb-3 space-y-0.5">
                        <h3 className="font-extrabold text-sm uppercase">UNIVERSITY TERM EXAMINATION</h3>
                        <p className="text-muted-foreground uppercase text-[10px]">{generatedPaper.subject} ({genSubject})</p>
                        <p className="text-[9px] text-muted-foreground">Difficulty: {generatedPaper.difficulty} • Syllabus: {generatedPaper.units}</p>
                      </div>
                      <div className="space-y-3.5 pt-2">
                        {generatedPaper.questions.map((qObj: any, idx: number) => (
                          <div key={idx} className="flex gap-2">
                            <span className="font-extrabold shrink-0">Q{idx+1}.</span>
                            <p className="font-semibold text-muted-foreground">{qObj.q}</p>
                          </div>
                        ))}
                      </div>
                      <div className="border-t border-border/40 pt-4 flex justify-between text-[9px] text-muted-foreground">
                        <span>Generated on: {generatedPaper.date}</span>
                        <span>Total Marks: 40</span>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center space-y-2 max-w-sm">
                      <HelpCircle className="h-8 w-8 text-muted-foreground/35 mx-auto" />
                      <p className="text-xs text-muted-foreground font-semibold">Select parameters and click generate to build an AI exam paper.</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </motion.div>
        )}

        {/* 12. ANALYTICS & STUDENT PERFORMANCE TAB */}
        {activeTab === 'analytics' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-xs font-bold uppercase tracking-wider text-foreground">Grade Distribution Summary</CardTitle>
                  <CardDescription className="text-[10px]">Average student CGPA profiles</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {assignedStudents.map((st, idx) => (
                    <div key={idx} className="flex justify-between items-center p-2.5 bg-[#151A21] border border-border/40 rounded-xl">
                      <span className="font-bold text-foreground text-xs">{st.name}</span>
                      <span className="font-mono text-primary font-bold text-xs">{st.gpa} CGPA</span>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-xs font-bold uppercase tracking-wider text-foreground">Attendance Statistics</CardTitle>
                  <CardDescription className="text-[10px]">Mentee class attendance percentages</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {assignedStudents.map((st, idx) => (
                    <div key={idx} className="flex justify-between items-center p-2.5 bg-[#151A21] border border-border/40 rounded-xl">
                      <span className="font-bold text-foreground text-xs">{st.name}</span>
                      <span className={`font-mono font-bold text-xs ${st.attendance < 75 ? 'text-destructive' : 'text-emerald-400'}`}>{st.attendance}%</span>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </motion.div>
        )}

        {/* 13. USER SETTINGS TAB */}
        {activeTab === 'settings' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            <Card className="max-w-xl mx-auto">
              <CardHeader>
                <CardTitle className="text-xs font-bold uppercase tracking-wider text-foreground">Profile & Settings</CardTitle>
                <CardDescription className="text-[10px]">Update faculty personal records and office hours</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={(e) => { e.preventDefault(); toast.success('Profile updated successfully!'); }} className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase">Email Address (Registry)</label>
                    <Input value={facultyEmail} disabled className="h-10 rounded-xl bg-muted/20" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase">Office Location</label>
                    <Input value={profOffice} onChange={(e) => setProfOffice(e.target.value)} className="h-10 rounded-xl" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase">Contact Number</label>
                    <Input value={profPhone} onChange={(e) => setProfPhone(e.target.value)} className="h-10 rounded-xl" />
                  </div>
                  <Button type="submit" variant="primary" className="w-full h-10 rounded-xl text-xs font-bold mt-4">
                    Save Profile Settings
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 1. Note Modal */}
      <Modal isOpen={isNoteModalOpen} onClose={() => setIsNoteModalOpen(false)} title="Upload Lecture Note">
        <form onSubmit={handleUploadNote} className="space-y-4">
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-muted-foreground uppercase">Note Title</label>
            <Input placeholder="Enter note title..." value={noteTitle} onChange={(e) => setNoteTitle(e.target.value)} className="h-10 rounded-xl" />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-muted-foreground uppercase">Subject Code</label>
            <select value={noteSub} onChange={(e) => setNoteSub(e.target.value)} className="flex h-10 w-full rounded-xl border border-border bg-background px-3 text-xs focus:outline-none">
              <option value="CS306">CS306 (Machine Learning)</option>
              <option value="CS307">CS307 (Compiler Design)</option>
              <option value="CS308">CS308 (Cryptography)</option>
            </select>
          </div>
          <Button type="submit" variant="primary" className="w-full h-10 rounded-xl text-xs font-bold">Release Note</Button>
        </form>
      </Modal>

      {/* 2. Study Material Modal */}
      <Modal isOpen={isMatModalOpen} onClose={() => setIsMatModalOpen(false)} title="Upload Study Reference">
        <form onSubmit={handleUploadMaterial} className="space-y-4">
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-muted-foreground uppercase">Reference Title</label>
            <Input placeholder="Enter reference title..." value={matTitle} onChange={(e) => setMatTitle(e.target.value)} className="h-10 rounded-xl" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-muted-foreground uppercase">Subject Code</label>
              <select value={matSub} onChange={(e) => setMatSub(e.target.value)} className="flex h-10 w-full rounded-xl border border-border bg-background px-3 text-xs focus:outline-none">
                <option value="CS306">CS306</option>
                <option value="CS307">CS307</option>
                <option value="CS308">CS308</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-muted-foreground uppercase">Category</label>
              <select value={matCat} onChange={(e) => setMatCat(e.target.value)} className="flex h-10 w-full rounded-xl border border-border bg-background px-3 text-xs focus:outline-none">
                <option value="Lab Manual">Lab Manual</option>
                <option value="Book">Textbook</option>
                <option value="Cheat Sheet">Cheat Sheet</option>
              </select>
            </div>
          </div>
          <Button type="submit" variant="primary" className="w-full h-10 rounded-xl text-xs font-bold">Release Reference</Button>
        </form>
      </Modal>

      {/* 3. PYQ Modal */}
      <Modal isOpen={isPyqModalOpen} onClose={() => setIsPyqModalOpen(false)} title="Upload Past Question Paper">
        <form onSubmit={handleUploadPyq} className="space-y-4">
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-muted-foreground uppercase">Paper Details</label>
            <Input placeholder="Enter paper details..." value={pyqTitle} onChange={(e) => setPyqTitle(e.target.value)} className="h-10 rounded-xl" />
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-muted-foreground uppercase">Subject</label>
              <select value={pyqSub} onChange={(e) => setPyqSub(e.target.value)} className="flex h-10 w-full rounded-xl border border-border bg-background px-2 text-xs focus:outline-none">
                <option value="CS306">CS306</option>
                <option value="CS307">CS307</option>
                <option value="CS308">CS308</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-muted-foreground uppercase">Exam Type</label>
              <select value={pyqType} onChange={(e) => setPyqType(e.target.value)} className="flex h-10 w-full rounded-xl border border-border bg-background px-2 text-xs focus:outline-none">
                <option value="MID_SEM">Mid Sem</option>
                <option value="END_SEM">End Sem</option>
                <option value="QUIZ">Internal</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-muted-foreground uppercase">Year</label>
              <Input type="number" value={pyqYear} onChange={(e) => setPyqYear(e.target.value)} className="h-10 rounded-xl px-2" />
            </div>
          </div>
          <Button type="submit" variant="primary" className="w-full h-10 rounded-xl text-xs font-bold">Release Paper</Button>
        </form>
      </Modal>

    </div>
  );
};
export default FacultyPage;
