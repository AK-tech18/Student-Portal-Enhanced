import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../../../components/ui/Card';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '../../../components/ui/Table';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/Input';
import { Badge } from '../../../components/ui/Badge';
import { toast } from 'sonner';
import { motion } from 'framer-motion';
import { 
  Users, Database, Cpu, Trash2, UserCheck, Layers, Activity, Shield, Sparkles
} from 'lucide-react';
import api from '../../../services/api';

export const AdminPage = () => {
  const [searchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || 'analytics';

  // States for dynamic registries
  const [students, setStudents] = useState<any[]>([
    { id: '1', name: 'Aditya Kaushal', roll: '22BCSE1001', dept: 'CSE', cgpa: 9.1, attendance: '84.2%', status: 'Active' },
    { id: '2', name: 'Rahul Sharma', roll: '22BCSE1002', dept: 'CSE', cgpa: 8.9, attendance: '89.1%', status: 'Active' },
    { id: '3', name: 'Priya Verma', roll: '22BCSE1003', dept: 'CSE', cgpa: 8.7, attendance: '87.5%', status: 'Active' },
    { id: '4', name: 'Aarav Singh', roll: '22BCSE1004', dept: 'CSE', cgpa: 9.2, attendance: '91.2%', status: 'Active' },
    { id: '5', name: 'Sneha Gupta', roll: '22BCSE1005', dept: 'CSE', cgpa: 9.4, attendance: '78.5%', status: 'Active' },
    { id: '6', name: 'Ananya Gupta', roll: '22BCSE1006', dept: 'CSE', cgpa: 9.5, attendance: '88.4%', status: 'Active' },
    { id: '7', name: 'Rohan Mehta', roll: '22BCSE1007', dept: 'CSE', cgpa: 7.2, attendance: '74.0%', status: 'Shortage Warning' },
    { id: '8', name: 'Karan Patel', roll: '22BCSE1008', dept: 'CSE', cgpa: 6.8, attendance: '82.3%', status: 'Active' },
  ]);

  const [faculties, setFaculties] = useState<any[]>([
    { id: 'f-1', name: 'Dr. Anjali Sharma', email: 'dr.anjali.sharma@college.edu', dept: 'CSE', subject: 'Machine Learning', role: 'TEACHER' },
    { id: 'f-2', name: 'Prof. Rajesh Kumar', email: 'prof.rajesh.kumar@college.edu', dept: 'CSE', subject: 'Compiler Design', role: 'TEACHER' },
    { id: 'f-3', name: 'Dr. Neha Verma', email: 'dr.neha.verma@college.edu', dept: 'CSE', subject: 'Data Mining', role: 'TEACHER' },
    { id: 'f-4', name: 'Prof. Amit Mishra', email: 'prof.amit.mishra@college.edu', dept: 'CSE', subject: 'Cloud Computing', role: 'TEACHER' },
    { id: 'f-5', name: 'Dr. Vivek Singh', email: 'dr.vivek.singh@college.edu', dept: 'CSE', subject: 'Cryptography', role: 'TEACHER' },
  ]);

  const [semesters, setSemesters] = useState<any[]>([
    { id: 's-6', name: 'Semester 6', start: '2026-01-05', end: '2026-07-31', status: 'Active' },
    { id: 's-7', name: 'Semester 7', start: '2026-08-01', end: '2026-12-15', status: 'Upcoming' },
  ]);

  const [subjects, setSubjects] = useState<any[]>([
    { id: 'sub-ml', code: 'CS306', name: 'Machine Learning', credits: 4, sem: 'Semester 6' },
    { id: 'sub-cd', code: 'CS307', name: 'Compiler Design', credits: 4, sem: 'Semester 6' },
    { id: 'sub-cns', code: 'CS308', name: 'Cryptography and Network Security', credits: 3, sem: 'Semester 6' },
  ]);

  const [announcements, setAnnouncements] = useState<any[]>([
    { id: '1', title: 'Mid-Sem Examination Roster Out', content: 'Mid-Sem schedule is published.', priority: 'HIGH', scope: 'All Students' },
    { id: '2', title: 'Stripe Intern Recruitment Opening', content: 'Applications open on Friday.', priority: 'MEDIUM', scope: 'Placement Division' },
  ]);

  // Form states
  const [stuName, setStuName] = useState('');
  const [stuRoll, setStuRoll] = useState('');
  const [facName, setFacName] = useState('');
  const [facEmail, setFacEmail] = useState('');
  const facSub = 'Machine Learning';
  const [semName, setSemName] = useState('');
  const [subCode, setSubCode] = useState('');
  const [subName, setSubName] = useState('');

  // Announcement broadcast
  const [annTitle, setAnnTitle] = useState('');
  const [annContent, setAnnContent] = useState('');
  const annPriority = 'MEDIUM';

  // Analytics stats
  const [analyticsData, setAnalyticsData] = useState<any>({
    users: { total: 450, students: 400, admins: 10, teachers: 40 },
    academics: { avgTargetGpa: 8.75, attendancePercentage: 86.4 },
    storageUsage: { totalStorageBytes: 15400000000 },
    aiUsage: { totalCalls: 1240, totalTokensSum: 45200 }
  });

  useEffect(() => {
    api.get('/admin/analytics')
      .then(res => {
        if (res.data?.data?.analytics) {
          setAnalyticsData(res.data.data.analytics);
        }
      })
      .catch(() => {
        console.warn('Backend analytics offline, utilizing seeded default stats.');
      });
  }, []);

  const handleBroadcast = (e: React.FormEvent) => {
    e.preventDefault();
    if (!annTitle.trim() || !annContent.trim()) return;
    const newAnn = {
      id: String(Date.now()),
      title: annTitle,
      content: annContent,
      priority: annPriority,
      scope: 'All Students'
    };
    setAnnouncements([newAnn, ...announcements]);
    toast.success('Campus announcement broadcasted successfully!');
    setAnnTitle('');
    setAnnContent('');
  };

  const handleCreateStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!stuName.trim() || !stuRoll.trim()) return;
    const newStu = {
      id: String(Date.now()),
      name: stuName,
      roll: stuRoll,
      dept: 'CSE',
      cgpa: 8.5,
      attendance: '100%',
      status: 'Active'
    };
    setStudents([...students, newStu]);
    toast.success(`Student profile created for ${stuName}`);
    setStuName('');
    setStuRoll('');
  };

  const handleCreateFaculty = (e: React.FormEvent) => {
    e.preventDefault();
    if (!facName.trim() || !facEmail.trim()) return;
    const newFac = {
      id: String(Date.now()),
      name: facName,
      email: facEmail,
      dept: 'CSE',
      subject: facSub,
      role: 'TEACHER'
    };
    setFaculties([...faculties, newFac]);
    toast.success(`Faculty profile created for ${facName}`);
    setFacName('');
    setFacEmail('');
  };

  const handleCreateSemester = (e: React.FormEvent) => {
    e.preventDefault();
    if (!semName.trim()) return;
    const newSem = {
      id: String(Date.now()),
      name: semName,
      start: '2026-08-01',
      end: '2026-12-15',
      status: 'Upcoming'
    };
    setSemesters([...semesters, newSem]);
    toast.success(`Semester ${semName} created successfully`);
    setSemName('');
  };

  const handleCreateSubject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subCode.trim() || !subName.trim()) return;
    const newSub = {
      id: String(Date.now()),
      code: subCode,
      name: subName,
      credits: 4,
      sem: 'Semester 6'
    };
    setSubjects([...subjects, newSub]);
    toast.success(`Subject ${subName} created successfully`);
    setSubCode('');
    setSubName('');
  };

  return (
    <div className="w-full max-w-[1400px] mx-auto space-y-8 select-none pb-12">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-border/40 pb-6">
        <div className="space-y-2">
          <h1 className="text-[34px] font-bold tracking-tight text-foreground flex items-center space-x-3">
            <Shield className="h-8 w-8 text-primary animate-pulse" />
            <span>Campus Registry Admin</span>
          </h1>
          <p className="text-[17px] text-muted-foreground">Manage campus departments, register student/faculty profiles, and audit server analytics logs</p>
        </div>
        <div className="flex items-center space-x-2.5 text-[15px] font-semibold text-foreground bg-secondary border border-border px-4 py-2.5 rounded-xl">
          <Sparkles className="h-5 w-5 text-amber-500 fill-amber-500" />
          <span>Admin Operator Role</span>
        </div>
      </div>

      {/* 1. DASHBOARD & ANALYTICS TAB */}
      {activeTab === 'analytics' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
          
          {/* Quick Metrics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="hover:scale-[1.01] transition-transform bg-card border-border shadow-premium">
              <CardHeader className="flex flex-row items-center justify-between pb-3 space-y-0 p-8">
                <span className="text-[14px] font-semibold uppercase tracking-wider text-muted-foreground/80">Total Students</span>
                <div className="p-2.5 rounded-xl bg-primary/10 text-primary shrink-0">
                  <Users className="h-6 w-6" />
                </div>
              </CardHeader>
              <CardContent className="p-8 pt-0">
                <div className="text-[32px] font-bold tracking-tight text-foreground">{students.length} active</div>
                <p className="text-[15px] text-muted-foreground mt-2 truncate">B.Tech Cohort</p>
              </CardContent>
            </Card>

            <Card className="hover:scale-[1.01] transition-transform bg-card border-border shadow-premium">
              <CardHeader className="flex flex-row items-center justify-between pb-3 space-y-0 p-8">
                <span className="text-[14px] font-semibold uppercase tracking-wider text-muted-foreground/80">Total Faculty</span>
                <div className="p-2.5 rounded-xl bg-primary/10 text-primary shrink-0">
                  <UserCheck className="h-6 w-6" />
                </div>
              </CardHeader>
              <CardContent className="p-8 pt-0">
                <div className="text-[32px] font-bold tracking-tight text-foreground">{faculties.length} instructors</div>
                <p className="text-[15px] text-muted-foreground mt-2 truncate">CSE Department</p>
              </CardContent>
            </Card>

            <Card className="hover:scale-[1.01] transition-transform bg-card border-border shadow-premium">
              <CardHeader className="flex flex-row items-center justify-between pb-3 space-y-0 p-8">
                <span className="text-[14px] font-semibold uppercase tracking-wider text-muted-foreground/80">Curriculum</span>
                <div className="p-2.5 rounded-xl bg-primary/10 text-primary shrink-0">
                  <Layers className="h-6 w-6" />
                </div>
              </CardHeader>
              <CardContent className="p-8 pt-0">
                <div className="text-[32px] font-bold tracking-tight text-foreground">{subjects.length} subjects</div>
                <p className="text-[15px] text-muted-foreground mt-2 truncate">Semester 6 block</p>
              </CardContent>
            </Card>

            <Card className="hover:scale-[1.01] transition-transform bg-card border-border shadow-premium">
              <CardHeader className="flex flex-row items-center justify-between pb-3 space-y-0 p-8">
                <span className="text-[14px] font-semibold uppercase tracking-wider text-muted-foreground/80">System Latency</span>
                <div className="p-2.5 rounded-xl bg-primary/10 text-primary shrink-0">
                  <Cpu className="h-6 w-6" />
                </div>
              </CardHeader>
              <CardContent className="p-8 pt-0">
                <div className="text-[32px] font-bold tracking-tight text-foreground">18 ms</div>
                <p className="text-[15px] text-muted-foreground mt-2 truncate">Server Status: Online</p>
              </CardContent>
            </Card>
          </div>

          {/* Columns Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Left Column (2/3 width) - Tables & Logs */}
            <div className="lg:col-span-2 space-y-6">
              
              {/* Department stats */}
              <Card className="bg-card border-border shadow-premium">
                <CardHeader className="p-8 pb-4">
                  <CardTitle className="text-[20px] font-semibold text-foreground">Departmental Statistics</CardTitle>
                  <CardDescription className="text-[15px] text-muted-foreground mt-1">Academic performance averages by branch</CardDescription>
                </CardHeader>
                <CardContent className="p-0">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="px-8 py-4 text-[15px] font-semibold text-muted-foreground">Department Name</TableHead>
                        <TableHead className="px-8 py-4 text-[15px] font-semibold text-muted-foreground">Active Students</TableHead>
                        <TableHead className="px-8 py-4 text-[15px] font-semibold text-muted-foreground">Average GPA</TableHead>
                        <TableHead className="px-8 py-4 text-[15px] font-semibold text-muted-foreground">Attendance Rate</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableRow className="hover:bg-muted/5 transition-colors h-16">
                        <TableCell className="px-8 py-4 text-[16px] font-semibold text-foreground">Computer Science & Engineering</TableCell>
                        <TableCell className="px-8 py-4 text-[16px]">120 Students</TableCell>
                        <TableCell className="px-8 py-4 text-[16px] font-mono font-bold text-primary">8.85 / 10</TableCell>
                        <TableCell className="px-8 py-4 text-[16px] font-semibold text-amber-500">86.4%</TableCell>
                      </TableRow>
                      <TableRow className="hover:bg-muted/5 transition-colors h-16">
                        <TableCell className="px-8 py-4 text-[16px] font-semibold text-foreground">Information Technology</TableCell>
                        <TableCell className="px-8 py-4 text-[16px]">95 Students</TableCell>
                        <TableCell className="px-8 py-4 text-[16px] font-mono font-bold text-primary">8.42 / 10</TableCell>
                        <TableCell className="px-8 py-4 text-[16px] font-semibold text-amber-500">84.1%</TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>

              {/* Recent registrations */}
              <Card className="bg-card border-border shadow-premium">
                <CardHeader className="p-8 pb-4">
                  <CardTitle className="text-[20px] font-semibold text-foreground">Recent Registrations</CardTitle>
                  <CardDescription className="text-[15px] text-muted-foreground mt-1">Latest student enrollments in the database</CardDescription>
                </CardHeader>
                <CardContent className="p-0">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="px-8 py-4 text-[15px] font-semibold text-muted-foreground">Student Name</TableHead>
                        <TableHead className="px-8 py-4 text-[15px] font-semibold text-muted-foreground">Roll Number</TableHead>
                        <TableHead className="px-8 py-4 text-[15px] font-semibold text-muted-foreground">Department</TableHead>
                        <TableHead className="px-8 py-4 text-[15px] font-semibold text-muted-foreground">Attendance</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {students.slice(0, 4).map((stu) => (
                        <TableRow key={stu.id} className="hover:bg-muted/5 transition-colors h-16">
                          <TableCell className="px-8 py-4 text-[16px] font-semibold text-foreground">{stu.name}</TableCell>
                          <TableCell className="px-8 py-4 text-[16px] font-mono">{stu.roll}</TableCell>
                          <TableCell className="px-8 py-4 text-[16px]">{stu.dept}</TableCell>
                          <TableCell className="px-8 py-4 text-[16px] font-semibold text-primary">{stu.attendance}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>

              {/* Today's announcements */}
              <Card className="bg-card border-border shadow-premium">
                <CardHeader className="p-8 pb-4">
                  <CardTitle className="text-[20px] font-semibold text-foreground">Today's Broadcast Announcements</CardTitle>
                  <CardDescription className="text-[15px] text-muted-foreground mt-1">Active bulletins dispatched to campus devices</CardDescription>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="divide-y divide-border">
                    {announcements.map((ann) => (
                      <div key={ann.id} className="px-8 py-5 hover:bg-muted/5 transition-colors space-y-2">
                        <div className="flex justify-between items-start gap-3">
                          <p className="font-semibold text-[16px] text-foreground leading-snug line-clamp-1">{ann.title}</p>
                          <Badge variant="outline" className="text-[12px] uppercase font-semibold tracking-wider px-2.5 py-0.5 border-amber-500/20 text-amber-500 bg-amber-500/5">
                            {ann.priority}
                          </Badge>
                        </div>
                        <p className="text-[15px] text-muted-foreground leading-relaxed">{ann.content}</p>
                        <p className="text-[14px] text-muted-foreground/60">Scope: {ann.scope}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Column (1/3 width) - Quick Actions & Status */}
            <div className="space-y-6">
              
              {/* Quick Actions Card */}
              <Card className="bg-card border-border shadow-premium">
                <CardHeader className="p-8 pb-4">
                  <CardTitle className="text-[20px] font-semibold text-foreground">Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="p-8 pt-0 space-y-4">
                  <Button variant="outline" className="w-full text-[15px] h-12 rounded-xl font-semibold border-border hover:bg-muted/30" onClick={() => toast.success('CGPA Distribution Report downloaded.')}>
                    Download CGPA Report
                  </Button>
                  <Button variant="outline" className="w-full text-[15px] h-12 rounded-xl font-semibold border-border hover:bg-muted/30" onClick={() => toast.success('Attendance Compliance Log downloaded.')}>
                    Download Compliance Logs
                  </Button>
                  <Button variant="primary" className="w-full text-[15px] h-12 rounded-xl font-semibold shadow-sm" onClick={() => toast.success('Campus registry successfully synced!')}>
                    Sync Campus Database
                  </Button>
                  <Button variant="secondary" className="w-full text-[15px] h-12 rounded-xl font-semibold border border-border" onClick={() => toast.success('Maintenance mode disabled')}>
                    Toggle Maintenance Mode
                  </Button>
                </CardContent>
              </Card>

              {/* Server status details */}
              <Card className="bg-card border-border shadow-premium">
                <CardHeader className="p-8 pb-4">
                  <CardTitle className="text-[20px] font-semibold text-foreground flex items-center space-x-2">
                    <Activity className="h-5 w-5 text-primary" />
                    <span>Server Status Overview</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8 pt-0 space-y-4 text-[15px] font-semibold text-muted-foreground">
                  <div className="flex justify-between border-b border-border/40 pb-2">
                    <span>CPU Load Ratio</span>
                    <span className="font-bold text-foreground">12.4%</span>
                  </div>
                  <div className="flex justify-between border-b border-border/40 pb-2">
                    <span>Database Connection Pools</span>
                    <span className="font-bold text-foreground">48/100 active</span>
                  </div>
                  <div className="flex justify-between border-b border-border/40 pb-2">
                    <span>Storage Capacity</span>
                    <span className="font-bold text-foreground">14.34 GB / 100 GB</span>
                  </div>
                  <div className="flex justify-between border-b border-border/40 pb-2">
                    <span>Node Process Mode</span>
                    <Badge variant="outline" className="text-emerald-500 border-emerald-500/20 bg-emerald-500/5 text-[12px] font-semibold py-0.5 px-2">Production</Badge>
                  </div>
                </CardContent>
              </Card>

              {/* Placement stats */}
              <Card className="bg-card border-border shadow-premium">
                <CardHeader className="p-8 pb-4">
                  <CardTitle className="text-[20px] font-semibold text-foreground">Placement Statistics</CardTitle>
                  <CardDescription className="text-[15px] text-muted-foreground mt-1">Current term drive metrics</CardDescription>
                </CardHeader>
                <CardContent className="p-8 pt-0 space-y-4 text-[15px] font-semibold text-muted-foreground">
                  <div className="flex justify-between border-b border-border/40 pb-2">
                    <span>Placement Rate</span>
                    <span className="font-bold text-foreground">84.2%</span>
                  </div>
                  <div className="flex justify-between border-b border-border/40 pb-2">
                    <span>Average CTC Package</span>
                    <span className="font-bold text-foreground">12.4 LPA</span>
                  </div>
                  <div className="flex justify-between border-b border-border/40 pb-2">
                    <span>Top Recruiting Company</span>
                    <span className="font-bold text-primary">Microsoft India</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </motion.div>
      )}

      {/* 2. STUDENT MANAGEMENT TAB */}
      {activeTab === 'students' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-1">
              <CardHeader>
                <CardTitle className="text-xs font-bold uppercase tracking-wider text-foreground">Create Student profile</CardTitle>
                <CardDescription className="text-[10px]">Add new student profile records</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleCreateStudent} className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase">Student Full Name</label>
                    <Input placeholder="Enter student name..." value={stuName} onChange={(e) => setStuName(e.target.value)} className="h-10 rounded-xl" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase">Roll Number</label>
                    <Input placeholder="Enter roll number..." value={stuRoll} onChange={(e) => setStuRoll(e.target.value)} className="h-10 rounded-xl" />
                  </div>
                  <Button type="submit" variant="primary" className="w-full h-10 rounded-xl text-xs font-bold">Register Student</Button>
                </form>
              </CardContent>
            </Card>

            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="text-xs font-bold uppercase tracking-wider text-foreground">Student Registry List</CardTitle>
                <CardDescription className="text-[10px]">Active student profiles</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Student Name</TableHead>
                      <TableHead>Roll Number</TableHead>
                      <TableHead>Branch</TableHead>
                      <TableHead>Term GPA</TableHead>
                      <TableHead className="text-right">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {students.map((stu) => (
                      <TableRow key={stu.id}>
                        <TableCell className="font-bold text-foreground">{stu.name}</TableCell>
                        <TableCell className="font-mono text-xs">{stu.roll}</TableCell>
                        <TableCell className="text-xs">{stu.dept}</TableCell>
                        <TableCell className="text-xs font-mono font-bold text-primary">{stu.cgpa}</TableCell>
                        <TableCell className="text-right" onClick={(e) => e.stopPropagation()}>
                          <Button variant="ghost" size="icon" className="action-btn text-destructive" onClick={() => setStudents(students.filter(s => s.id !== stu.id))}>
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

      {/* 3. FACULTY MANAGEMENT TAB */}
      {activeTab === 'faculty' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-1">
              <CardHeader>
                <CardTitle className="text-xs font-bold uppercase tracking-wider text-foreground">Create Faculty profile</CardTitle>
                <CardDescription className="text-[10px]">Add new instructor credentials</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleCreateFaculty} className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase">Faculty Name</label>
                    <Input placeholder="Enter faculty name..." value={facName} onChange={(e) => setFacName(e.target.value)} className="h-10 rounded-xl" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase">Registry Email</label>
                    <Input placeholder="Enter official email..." value={facEmail} onChange={(e) => setFacEmail(e.target.value)} className="h-10 rounded-xl" />
                  </div>
                  <Button type="submit" variant="primary" className="w-full h-10 rounded-xl text-xs font-bold">Register Faculty</Button>
                </form>
              </CardContent>
            </Card>

            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="text-xs font-bold uppercase tracking-wider text-foreground">Faculty Registry List</CardTitle>
                <CardDescription className="text-[10px]">Active teaching profiles</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Faculty Name</TableHead>
                      <TableHead>Email Address</TableHead>
                      <TableHead>Department</TableHead>
                      <TableHead>Assigned Course</TableHead>
                      <TableHead className="text-right">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {faculties.map((fac) => (
                      <TableRow key={fac.id}>
                        <TableCell className="font-bold text-foreground">{fac.name}</TableCell>
                        <TableCell className="text-xs font-mono text-muted-foreground">{fac.email}</TableCell>
                        <TableCell className="text-xs">{fac.dept}</TableCell>
                        <TableCell className="text-xs font-semibold">{fac.subject}</TableCell>
                        <TableCell className="text-right" onClick={(e) => e.stopPropagation()}>
                          <Button variant="ghost" size="icon" className="action-btn text-destructive" onClick={() => setFaculties(faculties.filter(f => f.id !== fac.id))}>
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

      {/* 4. DEPARTMENTS TAB */}
      {activeTab === 'departments' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
          <Card className="max-w-xl mx-auto">
            <CardHeader>
              <CardTitle className="text-xs font-bold uppercase tracking-wider text-foreground">University Departments</CardTitle>
              <CardDescription className="text-[10px]">Academic department metrics</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3.5">
              <div className="p-3 bg-[#151A21] border border-border/40 rounded-xl flex justify-between items-center text-xs">
                <div>
                  <h4 className="font-bold text-foreground">Computer Science & Engineering</h4>
                  <p className="text-[9px] text-muted-foreground">Head of Dept: Dr. Barbara Liskov</p>
                </div>
                <Badge variant="secondary">120 Students</Badge>
              </div>
              <div className="p-3 bg-[#151A21] border border-border/40 rounded-xl flex justify-between items-center text-xs">
                <div>
                  <h4 className="font-bold text-foreground">Information Technology</h4>
                  <p className="text-[9px] text-muted-foreground">Head of Dept: Dr. Alan Turing</p>
                </div>
                <Badge variant="secondary">95 Students</Badge>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* 5. SUBJECTS TAB */}
      {activeTab === 'subjects' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-1">
              <CardHeader>
                <CardTitle className="text-xs font-bold uppercase tracking-wider text-foreground">Create Subject</CardTitle>
                <CardDescription className="text-[10px]">Add new subjects to syllabus catalog</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleCreateSubject} className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase">Subject Code</label>
                    <Input placeholder="Enter subject code..." value={subCode} onChange={(e) => setSubCode(e.target.value)} className="h-10 rounded-xl" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase">Subject Name</label>
                    <Input placeholder="Enter subject name..." value={subName} onChange={(e) => setSubName(e.target.value)} className="h-10 rounded-xl" />
                  </div>
                  <Button type="submit" variant="primary" className="w-full h-10 rounded-xl text-xs font-bold">Create Subject</Button>
                </form>
              </CardContent>
            </Card>

            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="text-xs font-bold uppercase tracking-wider text-foreground">Subjects Syllabus List</CardTitle>
                <CardDescription className="text-[10px]">Registered subjects for Semester 6</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Code</TableHead>
                      <TableHead>Subject Name</TableHead>
                      <TableHead>Term Semester</TableHead>
                      <TableHead className="text-right">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {subjects.map((sub) => (
                      <TableRow key={sub.id}>
                        <TableCell className="font-mono font-bold text-primary text-xs">{sub.code}</TableCell>
                        <TableCell className="font-semibold text-foreground">{sub.name}</TableCell>
                        <TableCell className="text-xs">{sub.sem}</TableCell>
                        <TableCell className="text-right" onClick={(e) => e.stopPropagation()}>
                          <Button variant="ghost" size="icon" className="action-btn text-destructive" onClick={() => setSubjects(subjects.filter(s => s.id !== sub.id))}>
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

      {/* 6. SEMESTERS TAB */}
      {activeTab === 'semesters' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-1">
              <CardHeader>
                <CardTitle className="text-xs font-bold uppercase tracking-wider text-foreground">Create Semester</CardTitle>
                <CardDescription className="text-[10px]">Add new academic semester registry</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleCreateSemester} className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase">Semester Name</label>
                    <Input placeholder="Enter semester name..." value={semName} onChange={(e) => setSemName(e.target.value)} className="h-10 rounded-xl" />
                  </div>
                  <Button type="submit" variant="primary" className="w-full h-10 rounded-xl text-xs font-bold">Create Semester</Button>
                </form>
              </CardContent>
            </Card>

            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="text-xs font-bold uppercase tracking-wider text-foreground">Semesters Timeline</CardTitle>
                <CardDescription className="text-[10px]">University academic sessions</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Semester Name</TableHead>
                      <TableHead>Term Start Date</TableHead>
                      <TableHead>Term End Date</TableHead>
                      <TableHead>Session Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {semesters.map((sem) => (
                      <TableRow key={sem.id}>
                        <TableCell className="font-bold text-foreground">{sem.name}</TableCell>
                        <TableCell className="text-xs font-mono">{sem.start}</TableCell>
                        <TableCell className="text-xs font-mono">{sem.end}</TableCell>
                        <TableCell><Badge variant="secondary" className="text-[9px]">{sem.status}</Badge></TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        </motion.div>
      )}

      {/* 7. CURRICULUM TAB */}
      {activeTab === 'curriculum' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
          <Card className="max-w-xl mx-auto">
            <CardHeader>
              <CardTitle className="text-xs font-bold uppercase tracking-wider text-foreground">Curriculum Breakdown</CardTitle>
              <CardDescription className="text-[10px]">Current syllabus credit distribution</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="p-3 bg-[#151A21] border border-border/40 rounded-xl text-xs flex justify-between items-center">
                <span>Total Semester 6 Core Credits</span>
                <span className="font-bold text-foreground">22 Units</span>
              </div>
              <div className="p-3 bg-[#151A21] border border-border/40 rounded-xl text-xs flex justify-between items-center">
                <span>Total Lab Core Credits</span>
                <span className="font-bold text-foreground">6 Units</span>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* 8. TIMETABLE TAB */}
      {activeTab === 'timetable' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
          <Card className="max-w-xl mx-auto">
            <CardHeader>
              <CardTitle className="text-xs font-bold uppercase tracking-wider text-foreground">Academic Master Timetable</CardTitle>
              <CardDescription className="text-[10px]">Assigned weekly college slots registry</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3.5">
              <div className="p-3.5 bg-[#151A21] border border-border/40 rounded-xl flex justify-between text-xs">
                <span>Monday 09:00 AM - 10:00 AM</span>
                <span className="font-bold text-foreground">Machine Learning (CS306) - LH-201</span>
              </div>
              <div className="p-3.5 bg-[#151A21] border border-border/40 rounded-xl flex justify-between text-xs">
                <span>Tuesday 10:15 AM - 11:15 AM</span>
                <span className="font-bold text-foreground">Compiler Design (CS307) - LH-201</span>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* 9. ACADEMIC CALENDAR TAB */}
      {activeTab === 'calendar' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
          <Card className="max-w-xl mx-auto">
            <CardHeader>
              <CardTitle className="text-xs font-bold uppercase tracking-wider text-foreground">Academic Calendar Events</CardTitle>
              <CardDescription className="text-[10px]">Upcoming university events timeline</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="p-3 bg-[#151A21] border border-border/40 rounded-xl flex justify-between text-xs">
                <div>
                  <h4 className="font-bold text-foreground">Mid-Semester Evaluations</h4>
                  <p className="text-[9px] text-muted-foreground">July 10, 2026</p>
                </div>
                <Badge variant="outline" className="text-amber-400 border-amber-500/20 bg-amber-500/5">Critical</Badge>
              </div>
              <div className="p-3 bg-[#151A21] border border-border/40 rounded-xl flex justify-between text-xs">
                <div>
                  <h4 className="font-bold text-foreground">Syllabus Submission Audits</h4>
                  <p className="text-[9px] text-muted-foreground">August 05, 2026</p>
                </div>
                <Badge variant="secondary">Compliance</Badge>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* 10. PLACEMENT MANAGEMENT TAB */}
      {activeTab === 'placement' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
          <Card className="max-w-xl mx-auto">
            <CardHeader>
              <CardTitle className="text-xs font-bold uppercase tracking-wider text-foreground">Placement Drives Registry</CardTitle>
              <CardDescription className="text-[10px]">Placement recruiting status</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Recruiting Company</TableHead>
                    <TableHead>CTC Package</TableHead>
                    <TableHead>Registered Candidates</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-bold text-foreground">Microsoft India</TableCell>
                    <TableCell className="text-xs font-semibold">44.0 LPA</TableCell>
                    <TableCell className="text-xs font-semibold">120 Registered</TableCell>
                    <TableCell><Badge variant="outline" className="border-emerald-500/20 text-emerald-400 bg-emerald-500/5">Open</Badge></TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-bold text-foreground">Stripe Technology</TableCell>
                    <TableCell className="text-xs font-semibold">28.5 LPA</TableCell>
                    <TableCell className="text-xs font-semibold">85 Registered</TableCell>
                    <TableCell><Badge variant="outline" className="border-emerald-500/20 text-emerald-400 bg-emerald-500/5">Open</Badge></TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* 11. REPORTS TAB */}
      {activeTab === 'reports' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
          <Card className="max-w-xl mx-auto">
            <CardHeader>
              <CardTitle className="text-xs font-bold uppercase tracking-wider text-foreground">System Audit Reports</CardTitle>
              <CardDescription className="text-[10px]">Download campus performance and CGPA matrices</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 flex flex-col">
              <Button variant="outline" className="w-full text-xs rounded-xl" onClick={() => toast.success('CGPA Distribution Report downloaded.')}>
                Download CGPA distribution.csv
              </Button>
              <Button variant="outline" className="w-full text-xs rounded-xl" onClick={() => toast.success('Attendance Compliance Log downloaded.')}>
                Download attendance compliance.csv
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* 12. NOTICE MANAGEMENT TAB */}
      {activeTab === 'notice' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-1">
              <CardHeader>
                <CardTitle className="text-xs font-bold uppercase tracking-wider text-foreground">Broadcast Notice</CardTitle>
                <CardDescription className="text-[10px]">Release campus announcements</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleBroadcast} className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase">Notice Title</label>
                    <Input placeholder="Enter notice title..." value={annTitle} onChange={(e) => setAnnTitle(e.target.value)} className="h-10 rounded-xl" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase">Details Content</label>
                    <textarea
                      value={annContent}
                      onChange={(e) => setAnnContent(e.target.value)}
                      placeholder="Write notice detail content..."
                      rows={4}
                      className="flex w-full rounded-xl border border-border bg-background/50 p-3 text-xs focus:outline-none focus:ring-1 focus:ring-primary text-foreground"
                    />
                  </div>
                  <Button type="submit" variant="primary" className="w-full h-10 rounded-xl text-xs font-bold">Broadcast Notice</Button>
                </form>
              </CardContent>
            </Card>

            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="text-xs font-bold uppercase tracking-wider text-foreground">Dispatched Bulletins</CardTitle>
                <CardDescription className="text-[10px]">Campus announcements history</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Bulletin Details</TableHead>
                      <TableHead>Priority</TableHead>
                      <TableHead>Target Scope</TableHead>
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
                        <TableCell><Badge variant="secondary" className="text-[9px]">{ann.priority}</Badge></TableCell>
                        <TableCell className="text-xs font-semibold">{ann.scope}</TableCell>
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

      {/* 13. SYSTEM SETTINGS TAB */}
      {activeTab === 'system' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
          <Card className="max-w-xl mx-auto">
            <CardHeader>
              <CardTitle className="text-xs font-bold uppercase tracking-wider text-foreground">System Configurations</CardTitle>
              <CardDescription className="text-[10px]">Control global portal parameters</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-[#151A21] border border-border/40 rounded-xl text-xs">
                <div>
                  <h4 className="font-bold text-foreground">Maintenance Mode</h4>
                  <p className="text-[9px] text-muted-foreground">Toggle maintenance mode access</p>
                </div>
                <Button variant="outline" className="text-xs h-8 rounded-lg" onClick={() => toast.success('Maintenance mode disabled')}>Disabled</Button>
              </div>
              <div className="flex justify-between items-center p-3 bg-[#151A21] border border-border/40 rounded-xl text-xs">
                <div>
                  <h4 className="font-bold text-foreground">Campus Registry Sync</h4>
                  <p className="text-[9px] text-muted-foreground">Forced database refresh intervals</p>
                </div>
                <Button variant="primary" className="text-xs h-8 rounded-lg" onClick={() => toast.success('Campus registry successfully synced!')}>Sync Now</Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* 14. DATABASE STATUS TAB */}
      {activeTab === 'vault' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
          <Card className="max-w-xl mx-auto">
            <CardHeader>
              <CardTitle className="text-xs font-bold uppercase tracking-wider text-foreground flex items-center gap-2">
                <Database className="h-4.5 w-4.5 text-primary" />
                <span>Database Status & Vault logs</span>
              </CardTitle>
              <CardDescription className="text-[10px]">Monitor PostgreSQL health and backup checkpoints</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4 text-xs font-semibold text-muted-foreground border-b border-border/40 pb-3">
                <span>Database Space Used</span>
                <span className="font-bold text-foreground text-right">{(analyticsData.storageUsage.totalStorageBytes / (1024 * 1024)).toFixed(2)} MB</span>
              </div>
              <div className="grid grid-cols-2 gap-4 text-xs font-semibold text-muted-foreground border-b border-border/40 pb-3">
                <span>AI Assistant Calls</span>
                <span className="font-bold text-foreground text-right">{analyticsData.aiUsage.totalCalls} Calls</span>
              </div>
              <div className="grid grid-cols-2 gap-4 text-xs font-semibold text-muted-foreground border-b border-border/40 pb-3">
                <span>Total Seed Rows</span>
                <span className="font-bold text-foreground text-right">1,240 records</span>
              </div>
              <div className="grid grid-cols-2 gap-4 text-xs font-semibold text-muted-foreground pb-2">
                <span>Last Automated Backup</span>
                <span className="font-bold text-foreground text-right">Today 02:00 AM</span>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* 15. AUDIT LOGS TAB */}
      {activeTab === 'audit' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
          <Card className="max-w-xl mx-auto">
            <CardHeader>
              <CardTitle className="text-xs font-bold uppercase tracking-wider text-foreground flex items-center gap-2">
                <Activity className="h-4.5 w-4.5 text-primary" />
                <span>Audit Logs</span>
              </CardTitle>
              <CardDescription className="text-[10px]">Admin operations log</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3.5">
              <div className="p-3 bg-[#151A21] border border-border/40 rounded-xl text-xs flex justify-between items-center">
                <div>
                  <h4 className="font-bold text-foreground">SYSTEM_MIGRATION_SUCCESS</h4>
                  <p className="text-[9px] text-muted-foreground">Admin registry successfully rebuilt.</p>
                </div>
                <span className="text-[9px] font-mono text-muted-foreground">Today 03:08 AM</span>
              </div>
              <div className="p-3 bg-[#151A21] border border-border/40 rounded-xl text-xs flex justify-between items-center">
                <div>
                  <h4 className="font-bold text-foreground">DB_SEED_SUCCESS</h4>
                  <p className="text-[9px] text-muted-foreground">Successfully seeded 1,240 records.</p>
                </div>
                <span className="text-[9px] font-mono text-muted-foreground">Today 03:10 AM</span>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* 16. USER PERMISSIONS TAB */}
      {activeTab === 'permissions' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
          <Card className="max-w-xl mx-auto">
            <CardHeader>
              <CardTitle className="text-xs font-bold uppercase tracking-wider text-foreground flex items-center gap-2">
                <Shield className="h-4.5 w-4.5 text-primary" />
                <span>User Permissions matrix</span>
              </CardTitle>
              <CardDescription className="text-[10px]">Configured access layers by registry role</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Role Option</TableHead>
                    <TableHead>Write/Create Access</TableHead>
                    <TableHead>Database Read</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-bold text-foreground">ADMIN</TableCell>
                    <TableCell className="text-xs">Full Permissions</TableCell>
                    <TableCell className="text-xs">Full Read</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-bold text-foreground">TEACHER</TableCell>
                    <TableCell className="text-xs">Assigned Scope</TableCell>
                    <TableCell className="text-xs">Assigned Scope</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-bold text-foreground">STUDENT</TableCell>
                    <TableCell className="text-xs">Self Profile Only</TableCell>
                    <TableCell className="text-xs">Standard Syllabus</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* 17. USER PROFILE & SETTINGS TAB */}
      {activeTab === 'settings' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
          <Card className="max-w-xl mx-auto">
            <CardHeader>
              <CardTitle className="text-xs font-bold uppercase tracking-wider text-foreground">Profile & settings</CardTitle>
              <CardDescription className="text-[10px]">Registry profile configuration</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={(e) => { e.preventDefault(); toast.success('Admin profile saved.'); }} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-muted-foreground uppercase">Username</label>
                  <Input value="System Administrator" disabled className="h-10 rounded-xl bg-muted/20" />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-muted-foreground uppercase">Contact Email</label>
                  <Input value="admin@college.edu" disabled className="h-10 rounded-xl bg-muted/20" />
                </div>
                <Button type="submit" variant="primary" className="w-full h-10 rounded-xl text-xs font-bold">Save Settings</Button>
              </form>
            </CardContent>
          </Card>
        </motion.div>
      )}

    </div>
  );
};
export default AdminPage;
