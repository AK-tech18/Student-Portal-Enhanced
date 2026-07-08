import React, { useState, Suspense } from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore';
import { Spinner } from '../components/ui/Spinner';
import { ThemeToggle } from '../components/ui/ThemeToggle';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { Avatar } from '../components/ui/Avatar';
import { Button } from '../components/ui/Button';
import {
  LayoutDashboard, LogOut, Menu, X, BookOpen, Bell, Settings, Users,
  Brain, Calendar, FileSpreadsheet, Award, FolderOpen, Search, Bookmark,
  FileText, ChevronLeft, ChevronRight, Sparkles, Command,
  GraduationCap, Building, Layers, Briefcase, FileBarChart, Shield, Database,
  ClipboardList, FileCheck, BarChart2, User, Activity
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface NavItem {
  name: string;
  href: string;
  icon: React.ComponentType<any>;
  highlight?: boolean;
}

interface NavGroup {
  title: string;
  items: NavItem[];
}

export const DashboardLayout = () => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);

  // 1. STUDENT SIDEBAR GROUPS
  const studentNav: NavGroup[] = [
    {
      title: 'Overview',
      items: [
        { name: 'Dashboard', href: '/student/dashboard', icon: LayoutDashboard },
        { name: 'Enrolled Subjects', href: '/student/subjects', icon: BookOpen },
      ]
    },
    {
      title: 'Study Materials',
      items: [
        { name: 'Lecture Notes', href: '/student/notes', icon: FileText },
        { name: 'PYQ Papers', href: '/student/pyqs', icon: Award },
        { name: 'Study Materials', href: '/student/materials', icon: FolderOpen },
      ]
    },
    {
      title: 'Schedules & Progress',
      items: [
        { name: 'Attendance Tracker', href: '/student/attendance', icon: FileSpreadsheet },
        { name: 'Timetable', href: '/student/timetable', icon: Calendar },
        { name: 'Semester History', href: '/student/semester', icon: Award },
      ]
    },
    {
      title: 'Tools',
      items: [
        { name: 'AI Hub', href: '/student/ai', icon: Brain, highlight: true },
        { name: 'Bookmarks', href: '/student/bookmarks', icon: Bookmark },
        { name: 'Notifications', href: '/student/notifications', icon: Bell },
        { name: 'Profile & Settings', href: '/student/settings', icon: Settings },
      ]
    }
  ];

  // 2. FACULTY SIDEBAR GROUPS
  const facultyNav: NavGroup[] = [
    {
      title: 'Overview',
      items: [
        { name: 'Faculty Dashboard', href: '/faculty/dashboard?tab=dashboard', icon: LayoutDashboard },
        { name: 'Assigned Subjects', href: '/faculty/dashboard?tab=subjects', icon: BookOpen },
        { name: 'Assigned Students', href: '/faculty/dashboard?tab=students', icon: Users },
      ]
    },
    {
      title: 'Academic Records',
      items: [
        { name: 'Attendance Management', href: '/faculty/dashboard?tab=attendance', icon: FileSpreadsheet },
        { name: 'Lecture Notes', href: '/faculty/dashboard?tab=notes', icon: FileText },
        { name: 'Study Materials', href: '/faculty/dashboard?tab=materials', icon: FolderOpen },
        { name: 'PYQ Management', href: '/faculty/dashboard?tab=pyqs', icon: Award },
        { name: 'Assignments', href: '/faculty/dashboard?tab=assignments', icon: ClipboardList },
      ]
    },
    {
      title: 'Schedules & Broadcasts',
      items: [
        { name: 'Announcements', href: '/faculty/dashboard?tab=announcements', icon: Bell },
        { name: 'Timetable', href: '/faculty/dashboard?tab=timetable', icon: Calendar },
      ]
    },
    {
      title: 'AI Tools & Performance',
      items: [
        { name: 'Question Paper Generator', href: '/faculty/dashboard?tab=generator', icon: FileCheck, highlight: true },
        { name: 'Student Performance', href: '/faculty/dashboard?tab=analytics', icon: BarChart2 },
        { name: 'Analytics', href: '/faculty/dashboard?tab=analytics', icon: FileBarChart },
      ]
    },
    {
      title: 'User Settings',
      items: [
        { name: 'Profile & Settings', href: '/faculty/dashboard?tab=settings', icon: Settings },
      ]
    }
  ];

  // 3. ADMIN SIDEBAR GROUPS
  const adminNav: NavGroup[] = [
    {
      title: 'Administration',
      items: [
        { name: 'Admin Dashboard', href: '/admin/dashboard?tab=analytics', icon: LayoutDashboard },
        { name: 'Student Management', href: '/admin/dashboard?tab=students', icon: GraduationCap },
        { name: 'Faculty Management', href: '/admin/dashboard?tab=faculty', icon: Users },
      ]
    },
    {
      title: 'Academic Setup',
      items: [
        { name: 'Departments', href: '/admin/dashboard?tab=departments', icon: Building },
        { name: 'Subjects', href: '/admin/dashboard?tab=subjects', icon: BookOpen },
        { name: 'Semesters', href: '/admin/dashboard?tab=semesters', icon: Layers },
        { name: 'Curriculum', href: '/admin/dashboard?tab=curriculum', icon: FileText },
      ]
    },
    {
      title: 'Schedules & Logistics',
      items: [
        { name: 'Timetable', href: '/admin/dashboard?tab=timetable', icon: Calendar },
        { name: 'Academic Calendar', href: '/admin/dashboard?tab=calendar', icon: Calendar },
        { name: 'Placement Management', href: '/admin/dashboard?tab=placement', icon: Briefcase },
      ]
    },
    {
      title: 'Analytics & Notices',
      items: [
        { name: 'Reports', href: '/admin/dashboard?tab=reports', icon: FileBarChart },
        { name: 'Analytics', href: '/admin/dashboard?tab=analytics', icon: BarChart2 },
        { name: 'Notice Management', href: '/admin/dashboard?tab=notice', icon: Bell },
      ]
    },
    {
      title: 'System Administration',
      items: [
        { name: 'System Settings', href: '/admin/dashboard?tab=system', icon: Settings },
        { name: 'Database Status', href: '/admin/dashboard?tab=vault', icon: Database },
        { name: 'Audit Logs', href: '/admin/dashboard?tab=audit', icon: Activity },
        { name: 'User Permissions', href: '/admin/dashboard?tab=permissions', icon: Shield },
      ]
    },
    {
      title: 'Preferences',
      items: [
        { name: 'Profile & Settings', href: '/admin/dashboard?tab=settings', icon: User },
      ]
    }
  ];

  // Select navigation groups dynamically based on role
  let navigationGroups = studentNav;
  if (user?.role === 'TEACHER') {
    navigationGroups = facultyNav;
  } else if (user?.role === 'ADMIN') {
    navigationGroups = adminNav;
  }

  const handleLogout = () => {
    logout();
    navigate('/auth/login');
  };

  // Helper to determine if link is active
  const isActive = (href: string) => {
    // If the path includes query parameters, match both pathname and search parameters
    if (href.includes('?')) {
      const [path, search] = href.split('?');
      return location.pathname === path && location.search.includes(search);
    }
    // Default fallback to exact pathname matching
    return location.pathname === href && !location.search;
  };

  // Dynamic CSS HSL color accents based on user role
  let themeStyle = {};
  if (user?.role === 'TEACHER') {
    // Slate + Rose Accent Theme
    themeStyle = {
      '--primary': '349 89% 60%',
      '--ring': '349 89% 60%',
    } as React.CSSProperties;
  } else if (user?.role === 'ADMIN') {
    // Amber/Gold Accent Theme
    themeStyle = {
      '--primary': '45 93% 47%',
      '--ring': '45 93% 47%',
    } as React.CSSProperties;
  } else {
    // Student: Emerald Theme
    themeStyle = {
      '--primary': '160 84% 39%',
      '--ring': '173 80% 40%',
    } as React.CSSProperties;
  }

  return (
    <div style={themeStyle} className="min-h-screen bg-background bg-radial-mesh text-foreground flex flex-col md:flex-row relative">
      
      {/* Sidebar - Desktop */}
      <motion.aside
        animate={{ width: isCollapsed ? 80 : 256 }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="hidden md:flex flex-col border-r border-border bg-card shrink-0 select-none relative h-screen sticky top-0 pt-6 pb-6 pl-5 pr-1 space-y-6 overflow-visible"
      >
        {/* Toggle Collapse Button */}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="absolute -right-[18px] top-1/2 -translate-y-1/2 h-9 w-9 rounded-full border border-border bg-card text-muted-foreground hover:text-foreground flex items-center justify-center shadow-md z-50 cursor-pointer transition-all hover:scale-105"
        >
          {isCollapsed ? <ChevronRight className="h-5 w-5" /> : <ChevronLeft className="h-5 w-5" />}
        </button>

        {/* Logo Section */}
        <div className="flex items-center space-x-3 px-1 pt-1 h-10 overflow-hidden shrink-0">
          <div className="h-8 w-8 rounded-xl bg-primary flex items-center justify-center shrink-0 shadow-md shadow-primary/20">
            <Brain className="h-4.5 w-4.5 text-primary-foreground" />
          </div>
          {!isCollapsed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col min-w-0"
            >
              <span className="font-semibold text-[15px] tracking-tight text-foreground">Smart Campus ERP</span>
              <span className="text-[11px] text-muted-foreground font-normal uppercase tracking-wider">{user?.role === 'ADMIN' ? 'Admin Portal' : user?.role === 'TEACHER' ? 'Faculty Portal' : 'Student Hub'}</span>
            </motion.div>
          )}
        </div>

        {/* Navigation Lists */}
        <nav className="flex-1 overflow-y-auto space-y-6 pl-0 pr-4 scrollbar-thin">
          {navigationGroups.map((group, gIdx) => (
            <div key={gIdx} className="space-y-2.5">
              {!isCollapsed && (
                <motion.h4
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="px-3 text-[13px] font-semibold uppercase tracking-[0.06em] text-muted-foreground/60 select-none"
                >
                  {group.title}
                </motion.h4>
              )}
              <div className="space-y-2">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const active = isActive(item.href);
                  return (
                    <Link
                      key={item.name}
                      to={item.href}
                      className={`group flex items-center rounded-xl text-[15px] h-[46px] px-4 transition-all duration-200 relative ${
                        active
                          ? (item.highlight ? 'text-primary-foreground font-semibold' : 'text-foreground font-semibold')
                          : 'text-muted-foreground hover:text-foreground hover:bg-accent/15 font-medium'
                      }`}
                      title={isCollapsed ? item.name : undefined}
                    >
                      {/* Active Background Slide Indicator */}
                      {active && (
                        <motion.div
                          layoutId="activePill"
                          className={`absolute inset-0 rounded-xl -z-10 shadow-sm ${
                            item.highlight 
                              ? 'bg-primary shadow-sm shadow-primary/15' 
                              : 'bg-secondary border border-border'
                          }`}
                          transition={{ type: 'spring', damping: 20, stiffness: 200 }}
                        />
                      )}
                      
                      <Icon className={`h-5 w-5 shrink-0 transition-transform group-hover:scale-105 ${
                        active 
                          ? 'text-current' 
                          : item.highlight ? 'text-primary' : 'text-muted-foreground group-hover:text-foreground'
                      } ${isCollapsed ? 'mx-auto' : 'mr-3'}`} />
                      
                      {!isCollapsed && (
                        <span className="truncate flex items-center gap-1.5">
                          {item.name}
                          {item.highlight && <Sparkles className="h-3.5 w-3.5 text-amber-400 fill-amber-400" />}
                        </span>
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Profile Card Section at bottom */}
        <div className="border-t border-border/40 pt-5 space-y-5 px-1 shrink-0">
          <div className="flex items-center space-x-3.5 overflow-hidden px-1">
            <Avatar fallback={user?.firstName || 'User'} src={null} size="md" className="border border-border/80 shrink-0" />
            {!isCollapsed && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex-1 min-w-0"
              >
                <p className="text-[16px] font-semibold truncate text-foreground leading-snug">{user?.firstName} {user?.lastName}</p>
                <p className="text-[13px] font-normal text-muted-foreground truncate capitalize leading-tight">{user?.role.toLowerCase()}</p>
              </motion.div>
            )}
          </div>
          <Button
            variant="ghost"
            onClick={handleLogout}
            className={`w-full justify-start text-[15px] font-semibold rounded-xl text-destructive hover:bg-destructive/10 hover:text-destructive h-[46px] px-4 ${
              isCollapsed ? 'justify-center p-0' : ''
            }`}
          >
            <LogOut className={`h-5 w-5 ${isCollapsed ? '' : 'mr-3'}`} />
            {!isCollapsed && <span>Sign Out</span>}
          </Button>
        </div>
      </motion.aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden h-screen">
        
        {/* Top Navbar */}
        <header className="sticky top-0 z-40 flex items-center justify-between border-b border-border/40 bg-card/25 backdrop-blur-md px-6 py-3 shrink-0 select-none">
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="icon" className="md:hidden h-9 w-9 rounded-xl border border-border/60" onClick={() => setIsMobileOpen(true)}>
              <Menu className="h-4.5 w-4.5" />
            </Button>
            <div className="hidden md:block">
              <Breadcrumb />
            </div>
          </div>

          <div className="flex items-center space-x-3.5">
            {/* Search command cue */}
            <div
              onClick={() => navigate(user?.role === 'TEACHER' ? '/faculty/search' : user?.role === 'ADMIN' ? '/admin/search' : '/student/search')}
              className="hidden sm:flex items-center space-x-2 text-xs text-muted-foreground hover:text-foreground border border-border hover:border-muted-foreground/30 rounded-xl px-3 py-1.5 bg-secondary/50 cursor-pointer transition-all duration-200 select-none min-w-[200px]"
            >
              <Search className="h-3.5 w-3.5 text-muted-foreground/80" />
              <span className="flex-1 text-left">Search resources...</span>
              <kbd className="inline-flex h-4.5 select-none items-center gap-0.5 rounded border border-border bg-secondary px-1.5 font-mono text-[9px] font-medium text-muted-foreground">
                <Command className="h-2 w-2" />
                <span>K</span>
              </kbd>
            </div>

            <ThemeToggle />
            
            <div className="h-9 w-px bg-border/40" />

            <Avatar fallback={user?.firstName || 'User'} src={null} size="sm" className="border border-border/85" />
          </div>
        </header>

        {/* Inner Content scroll area */}
        <main className="flex-1 p-6 overflow-y-auto bg-radial-mesh">
          <Suspense fallback={
            <div className="flex justify-center items-center h-64">
              <Spinner size="lg" className="text-primary" />
            </div>
          }>
            <Outlet />
          </Suspense>
        </main>
      </div>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {isMobileOpen && (
          <div className="fixed inset-0 z-50 md:hidden flex">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileOpen(false)}
              className="fixed inset-0 bg-background/80 backdrop-blur-md"
            />
            {/* Drawer */}
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="relative flex flex-col w-64 bg-background border-r border-border p-5 space-y-6 shadow-2xl h-full z-10"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="h-8 w-8 rounded-xl bg-primary flex items-center justify-center">
                    <Brain className="h-4.5 w-4.5 text-primary-foreground" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-extrabold text-sm tracking-tight text-foreground">Smart Campus ERP</span>
                    <span className="text-[10px] text-muted-foreground font-semibold uppercase tracking-widest">{user?.role === 'ADMIN' ? 'Admin Portal' : user?.role === 'TEACHER' ? 'Faculty Portal' : 'Student Hub'}</span>
                  </div>
                </div>
                <Button variant="ghost" size="icon" className="h-8 w-8 rounded-xl" onClick={() => setIsMobileOpen(false)}>
                  <X className="h-4.5 w-4.5" />
                </Button>
              </div>

              <nav className="flex-1 overflow-y-auto space-y-6 pr-4">
                {navigationGroups.map((group, gIdx) => (
                  <div key={gIdx} className="space-y-2.5">
                    <h4 className="px-3 text-[12px] font-bold uppercase tracking-wider text-muted-foreground/60 select-none">
                      {group.title}
                    </h4>
                    <div className="space-y-2">
                      {group.items.map((item) => {
                        const Icon = item.icon;
                        const active = isActive(item.href);
                        return (
                          <Link
                            key={item.name}
                            to={item.href}
                            onClick={() => setIsMobileOpen(false)}
                            className={`flex items-center rounded-xl text-[17px] font-semibold h-12 px-4 transition-colors ${
                              active
                                ? 'bg-primary text-primary-foreground font-bold shadow-sm'
                                : 'text-muted-foreground hover:text-foreground hover:bg-accent/20'
                            }`}
                          >
                            <Icon className="h-5.5 w-5.5 mr-4 shrink-0" />
                            <span className="truncate flex items-center gap-1.5">
                              {item.name}
                              {item.highlight && <Sparkles className="h-3.5 w-3.5 text-amber-400 fill-amber-400" />}
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </nav>

              <div className="border-t border-border/40 pt-5 space-y-5">
                <div className="flex items-center space-x-3.5 px-2">
                  <Avatar fallback={user?.firstName || 'User'} src={null} size="md" className="border border-border/80 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-[16px] font-semibold truncate text-foreground leading-snug">{user?.firstName} {user?.lastName}</p>
                    <p className="text-[14px] text-muted-foreground truncate capitalize font-semibold leading-tight">{user?.role.toLowerCase()}</p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  onClick={handleLogout}
                  className="w-full justify-start text-[16px] font-semibold rounded-xl text-destructive hover:bg-destructive/10 hover:text-destructive h-[52px] px-4"
                >
                  <LogOut className="h-5 w-5 mr-4" />
                  Sign Out
                </Button>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
export default DashboardLayout;
