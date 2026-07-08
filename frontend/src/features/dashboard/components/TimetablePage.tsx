import { useState } from 'react';
import { useStudentDashboard, useStudentTimetable } from '../../../hooks/useStudentData';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../../../components/ui/Card';
import { Spinner } from '../../../components/ui/Spinner';
import { Badge } from '../../../components/ui/Badge';
import { Calendar, Clock, MapPin, User, Sparkles, BookOpen } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const TimetablePage = () => {
  const { data: dashboard, isLoading: isDashboardLoading, error: dashboardError } = useStudentDashboard();
  const { data: timetable, isLoading: isTimetableLoading, error: timetableError } = useStudentTimetable(dashboard?.currentSemester?.id);

  const getCurrentDayOfWeek = (): 'MONDAY' | 'TUESDAY' | 'WEDNESDAY' | 'THURSDAY' | 'FRIDAY' => {
    const days: Array<'MONDAY' | 'TUESDAY' | 'WEDNESDAY' | 'THURSDAY' | 'FRIDAY'> = [
      'MONDAY', // Sunday
      'MONDAY',
      'TUESDAY',
      'WEDNESDAY',
      'THURSDAY',
      'FRIDAY',
      'MONDAY'  // Saturday
    ];
    const today = new Date().getDay();
    return days[today];
  };

  const [selectedDay, setSelectedDay] = useState<'MONDAY' | 'TUESDAY' | 'WEDNESDAY' | 'THURSDAY' | 'FRIDAY'>(getCurrentDayOfWeek());

  if (isDashboardLoading || isTimetableLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Spinner size="lg" className="text-primary" />
      </div>
    );
  }

  if (dashboardError || timetableError) {
    return (
      <div className="p-8 border border-destructive/20 bg-destructive/5 rounded-2xl text-center space-y-4 max-w-md mx-auto my-12">
        <Calendar className="h-12 w-12 text-destructive mx-auto" />
        <h3 className="text-lg font-bold text-destructive">Failed to Load Timetable</h3>
        <p className="text-muted-foreground text-xs leading-relaxed">
          An error occurred while loading your weekly class schedules. Check your connection or try again.
        </p>
      </div>
    );
  }

  const daysList: Array<'MONDAY' | 'TUESDAY' | 'WEDNESDAY' | 'THURSDAY' | 'FRIDAY'> = [
    'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY'
  ];

  const dailySlots = timetable ? timetable.filter((slot: any) => slot.dayOfWeek === selectedDay) : [];

  // Ongoing/upcoming highlights helper
  const isSlotOngoing = (index: number) => index === 0;
  const isSlotUpcoming = (index: number) => index === 1;

  return (
    <div className="space-y-6 select-none pb-12">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-border/40 pb-5">
        <div className="space-y-1">
          <h2 className="text-xl font-bold tracking-tight text-foreground flex items-center space-x-2.5">
            <Calendar className="h-5 w-5 text-primary" />
            <span>Class Timetable</span>
          </h2>
          <p className="text-xs text-muted-foreground">Review your weekly academic lectures schedule and classroom mappings</p>
        </div>
      </div>

      {/* Weekday selector tab list */}
      <div className="flex bg-[#151A21] border border-border/60 rounded-xl p-1 w-fit select-none relative z-10">
        {daysList.map((day) => {
          const active = selectedDay === day;
          return (
            <button
              key={day}
              onClick={() => setSelectedDay(day)}
              className={`relative px-4 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                active ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {active && (
                <motion.div
                  layoutId="activeDayTab"
                  className="absolute inset-0 bg-[#242B36] border border-border/40 rounded-lg -z-10 shadow-sm"
                  transition={{ type: 'spring', damping: 20, stiffness: 200 }}
                />
              )}
              <span>{day.slice(0, 3)}</span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Daily Schedule List */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader className="pb-3 border-b border-border/40">
              <CardTitle className="capitalize text-sm font-bold flex items-center space-x-2">
                <BookOpen className="h-4 w-4 text-primary" />
                <span>{selectedDay.toLowerCase()} Lecture timeline</span>
              </CardTitle>
              <CardDescription className="text-[10px]">Lectures configured for selected weekday</CardDescription>
            </CardHeader>
            <CardContent className="pt-5 pb-6">
              <AnimatePresence mode="wait">
                {dailySlots.length > 0 ? (
                  <motion.div
                    key={selectedDay}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="space-y-4"
                  >
                    {dailySlots.map((slot: any, idx: number) => {
                      const ongoing = isSlotOngoing(idx);
                      const upcoming = isSlotUpcoming(idx);

                      return (
                        <div
                          key={slot.id}
                          className={`p-4 rounded-2xl border transition-all duration-300 hover:border-primary/20 ${
                            ongoing 
                              ? 'bg-primary/5 border-primary/45 shadow-sm' 
                              : upcoming
                              ? 'bg-amber-500/5 border-amber-500/35'
                              : 'bg-card/40 border-border/80'
                          }`}
                        >
                          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                            <div className="space-y-1">
                              <div className="flex items-center space-x-2">
                                <span className="font-bold text-sm text-foreground">{slot.subjectName}</span>
                                {ongoing && (
                                  <Badge variant="primary" className="animate-pulse py-0 px-2.5 rounded-md text-[9px]">Ongoing</Badge>
                                )}
                                {upcoming && (
                                  <Badge variant="outline" className="bg-amber-500/10 text-amber-400 border-amber-500/25 py-0 px-2 rounded-md text-[9px]">Next</Badge>
                                )}
                              </div>
                              <p className="text-[10px] text-muted-foreground/80 font-semibold uppercase tracking-wider">{slot.subjectCode}</p>
                            </div>

                            <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                              <span className="flex items-center space-x-1.5">
                                <Clock className="h-3.5 w-3.5 text-primary" />
                                <span className="font-semibold text-foreground">{slot.time}</span>
                              </span>
                              <span className="flex items-center space-x-1.5">
                                <MapPin className="h-3.5 w-3.5 text-muted-foreground/80" />
                                <span className="font-bold text-foreground">{slot.room}</span>
                              </span>
                            </div>
                          </div>

                          <div className="border-t border-border/40 pt-3 mt-3 flex items-center space-x-2 text-[10px] text-muted-foreground/80 font-bold uppercase">
                            <User className="h-3.5 w-3.5 text-muted-foreground/60" />
                            <span>Professor: {slot.facultyName}</span>
                          </div>
                        </div>
                      );
                    })}
                  </motion.div>
                ) : (
                  <div className="py-16 text-center text-xs text-muted-foreground/80 space-y-2 border border-dashed border-border/80 rounded-2xl max-w-sm mx-auto">
                    <Calendar className="h-8 w-8 text-muted-foreground/30 mx-auto" />
                    <p>No lectures scheduled for {selectedDay.toLowerCase()}. Enjoy your day off!</p>
                  </div>
                )}
              </AnimatePresence>
            </CardContent>
          </Card>
        </div>

        {/* Highlight Widgets Sidebar */}
        <div className="space-y-6">
          
          <Card className="bg-primary/5 border-primary/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-xs font-bold uppercase tracking-wider text-primary flex items-center space-x-1.5">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Ongoing Session</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="py-4">
              {dailySlots.length > 0 ? (
                <div className="space-y-2">
                  <p className="font-extrabold text-sm text-foreground leading-tight">{dailySlots[0].subjectName}</p>
                  <p className="text-[10px] text-muted-foreground/80 font-semibold tracking-wider uppercase">{dailySlots[0].subjectCode}</p>
                  <div className="flex items-center space-x-1.5 text-xs text-primary font-bold pt-2 border-t border-primary/10 mt-3">
                    <Clock className="h-3.5 w-3.5" />
                    <span>{dailySlots[0].time}</span>
                  </div>
                  <div className="flex items-center space-x-1.5 text-xs text-muted-foreground">
                    <MapPin className="h-3.5 w-3.5" />
                    <span>Room: {dailySlots[0].room}</span>
                  </div>
                </div>
              ) : (
                <p className="text-xs text-muted-foreground leading-relaxed">No active lectures are currently ongoing.</p>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Next Up</CardTitle>
            </CardHeader>
            <CardContent className="py-4">
              {dailySlots.length > 1 ? (
                <div className="space-y-2">
                  <p className="font-extrabold text-sm text-foreground leading-tight">{dailySlots[1].subjectName}</p>
                  <p className="text-[10px] text-muted-foreground/80 font-semibold tracking-wider uppercase">{dailySlots[1].subjectCode}</p>
                  <div className="flex items-center space-x-1.5 text-xs text-amber-400 font-bold pt-2 border-t border-border/40 mt-3">
                    <Clock className="h-3.5 w-3.5" />
                    <span>{dailySlots[1].time}</span>
                  </div>
                  <div className="flex items-center space-x-1.5 text-xs text-muted-foreground">
                    <MapPin className="h-3.5 w-3.5" />
                    <span>Room: {dailySlots[1].room}</span>
                  </div>
                </div>
              ) : (
                <p className="text-xs text-muted-foreground leading-relaxed">No upcoming class slots configured.</p>
              )}
            </CardContent>
          </Card>
          
        </div>
      </div>
    </div>
  );
};
