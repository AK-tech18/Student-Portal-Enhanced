import { useStudentProfile, useStudentSubjects } from '../../../hooks/useStudentData';
import { Card, CardHeader, CardTitle, CardContent } from '../../../components/ui/Card';
import { Badge } from '../../../components/ui/Badge';
import { Spinner } from '../../../components/ui/Spinner';
import { User, GraduationCap, AlertTriangle, BookOpen, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export const Subjects = () => {
  const { data: profile, isLoading: isProfileLoading, error: profileError } = useStudentProfile();
  const { data: subjects, isLoading: isSubjectsLoading, error: subjectsError } = useStudentSubjects(profile?.id);

  if (isProfileLoading || isSubjectsLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Spinner size="lg" className="text-primary" />
      </div>
    );
  }

  if (profileError || subjectsError) {
    return (
      <div className="p-8 border border-destructive/20 bg-destructive/5 rounded-2xl text-center space-y-4 max-w-md mx-auto my-12">
        <AlertTriangle className="h-12 w-12 text-destructive mx-auto" />
        <h3 className="text-lg font-bold text-destructive">Failed to Load Subjects</h3>
        <p className="text-muted-foreground text-xs leading-relaxed">
          An error occurred while loading your enrolled subjects. Check your connection and try again.
        </p>
      </div>
    );
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.05 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="space-y-6 select-none pb-12">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-border/40 pb-5">
        <div className="space-y-1">
          <h2 className="text-xl font-bold tracking-tight text-foreground flex items-center space-x-2">
            <BookOpen className="h-5 w-5 text-primary" />
            <span>Course Catalog</span>
          </h2>
          <p className="text-xs text-muted-foreground">List of currently enrolled academic subjects and attendance status</p>
        </div>
        <div className="flex items-center space-x-2 text-xs font-semibold text-muted-foreground bg-[#151A21] border px-3 py-1.5 rounded-xl">
          <Sparkles className="h-4 w-4 text-amber-400 fill-amber-400" />
          <span>Active Semester: {profile?.batch ? 'Semester 6' : 'N/A'}</span>
        </div>
      </div>

      {subjects && subjects.length > 0 ? (
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {subjects.map((sub: any) => {
            const attPercent = sub.attendance?.percentage || 0;
            const isLow = attPercent < 75;

            return (
              <motion.div variants={itemVariants} key={sub.id}>
                <Card className="h-full flex flex-col justify-between hover:scale-[1.01] transition-transform duration-200">
                  <CardHeader className="space-y-2.5 pb-4">
                    <div className="flex justify-between items-center">
                      <Badge variant="outline">{sub.code}</Badge>
                      <Badge variant={isLow ? 'destructive' : 'success'}>
                        {attPercent}% Attendance
                      </Badge>
                    </div>
                    <CardTitle className="text-base font-bold text-foreground leading-snug pt-1">{sub.name}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    
                    {/* Attendance Progress Bar */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-[10px] text-muted-foreground/80 font-bold uppercase">
                        <span>Attendance Ratio</span>
                        <span>{attPercent}%</span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-muted/20 overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-300 ${
                            isLow ? 'bg-destructive shadow-sm shadow-destructive/10' : 'bg-emerald-500 shadow-sm shadow-emerald-500/10'
                          }`}
                          style={{ width: `${attPercent}%` }}
                        />
                      </div>
                    </div>

                    <div className="space-y-2 border-t border-border/40 pt-3">
                      <div className="flex items-center space-x-2 text-xs text-muted-foreground/90">
                        <User className="h-3.5 w-3.5 text-muted-foreground/70" />
                        <span className="truncate">Faculty: {sub.facultyName}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-xs text-muted-foreground/90">
                        <GraduationCap className="h-3.5 w-3.5 text-muted-foreground/70" />
                        <span>Credits Weight: {sub.credits} Units</span>
                      </div>
                      <div className="flex items-center space-x-2 text-xs text-muted-foreground/90">
                        <BookOpen className="h-3.5 w-3.5 text-muted-foreground/70" />
                        <span>Semester: {sub.semester || 'N/A'}</span>
                      </div>
                    </div>

                    {isLow && (
                      <div className="flex items-center space-x-2 text-[10px] text-destructive bg-destructive/10 p-2.5 rounded-xl border border-destructive/20 font-bold uppercase">
                        <AlertTriangle className="h-4 w-4 shrink-0" />
                        <span>Attendance below 75% threshold!</span>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      ) : (
        <div className="border border-dashed border-border/60 rounded-2xl p-16 text-center max-w-lg mx-auto space-y-4">
          <BookOpen className="h-12 w-12 text-muted-foreground/30 mx-auto" />
          <div className="space-y-1">
            <h3 className="text-sm font-bold text-foreground">No Enrolled Subjects</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              You are currently not registered for any courses this semester. Reach out to the academic registrar.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
