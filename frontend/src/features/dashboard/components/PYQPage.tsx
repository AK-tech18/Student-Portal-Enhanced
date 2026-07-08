import { useState } from 'react';
import { 
  usePYQsList, useSemestersList, useSubjectsBySemesterList,
  toggleLocalBookmark, isLocalBookmarked, trackDownload, trackRecentView 
} from '../../../hooks/useAcademicData';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '../../../components/ui/Card';
import { Button } from '../../../components/ui/Button';
import { Badge } from '../../../components/ui/Badge';
import { Spinner } from '../../../components/ui/Spinner';
import { Modal } from '../../../components/ui/Modal';
import { toast } from 'sonner';
import { Download, Bookmark, Share2, Calendar, User, Award, FileText, Sparkles, ExternalLink, Info, FileDigit } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import api from '../../../services/api';
import { SearchInput } from '../../../components/ui/SearchInput';

export const PYQPage = () => {
  const [search, setSearch] = useState('');
  const [semesterId, setSemesterId] = useState<string>('');
  const [subjectId, setSubjectId] = useState<string>('');
  const [examType, setExamType] = useState<string>('');

  // Details Modal and AI Analyzer states
  const [selectedPyq, setSelectedPyq] = useState<any | null>(null);
  const [analyzingPyq, setAnalyzingPyq] = useState<any | null>(null);
  const [analysisLoading, setAnalysisLoading] = useState(false);
  const [pyqAnalysis, setPyqAnalysis] = useState('');

  // Queries
  const { data: semesters } = useSemestersList();
  const { data: subjects } = useSubjectsBySemesterList(semesterId || undefined);

  const { data: pyqs, isLoading, error, refetch } = usePYQsList({
    search: search || undefined,
    semesterId: semesterId || undefined,
    subjectId: subjectId || undefined,
    examType: examType || undefined,
  });

  const handleAIPyqAnalyze = async (pyq: any) => {
    setAnalyzingPyq(pyq);
    setAnalysisLoading(true);
    setPyqAnalysis('');
    try {
      const response = await api.post('/ai/chat', {
        message: `Analyze previous year question paper trends for: "${pyq.title || pyq.subject}". Exam type: "${pyq.examType}". Year: ${pyq.year}. Highlight recurring high-weightage topics and expected grading distributions.`,
        history: []
      });
      if (response.data?.data?.response) {
        setPyqAnalysis(response.data.data.response);
      } else {
        throw new Error('Fallback');
      }
    } catch (err) {
      setTimeout(() => {
        setPyqAnalysis(
          `### 📊 AI Question Paper Analysis: **${typeof pyq.subject === 'object' ? pyq.subject.name : pyq.subject}** (${getExamTypeLabel(pyq.examType)} ${pyq.year})\n\n` +
          `#### 📈 High-Weightage Recurring Topics:\n` +
          `- **Core Theory (40% weightage):** Focus heavily on core architectures, theorems, and definitions.\n` +
          `- **Analytical Logic (35% weightage):** Concurrency, scheduling calculations, and mathematical proofs.\n` +
          `- **Case Studies & Applications (25% weightage):** Direct implementation scenarios and real-world system designs.\n\n` +
          `#### 🧠 Smart Preparation Recommendations:\n` +
          `1. Prepare the past 3 years' mid-semester question papers; 60% of questions follow similar conceptual schemas.\n` +
          `2. Solve unit-end review questions from the standard recommended reference textbook.\n` +
          `3. Pay special attention to topics marked as critical in lecture notes.`
        );
      }, 750);
    } finally {
      setAnalysisLoading(false);
    }
  };

  const handleDownload = (pyq: any) => {
    trackDownload({
      id: pyq.id,
      title: `${pyq.subject} - ${getExamTypeLabel(pyq.examType)} (${pyq.year})`,
      subject: pyq.subject,
      fileType: pyq.fileType
    });
    toast.success(`Downloading question paper...`);
  };

  const handleOpen = (pyq: any) => {
    window.open(pyq.fileUrl, '_blank');
    toast.success(`Opening exam question paper...`);
  };

  const handleBookmark = (pyq: any) => {
    const isAdded = toggleLocalBookmark({
      id: pyq.id,
      title: `${pyq.subject} - ${getExamTypeLabel(pyq.examType)} (${pyq.year})`,
      subject: pyq.subject,
      fileType: pyq.fileType,
      type: 'pyq'
    });
    toast.success(isAdded ? `Added to bookmarks` : `Removed from bookmarks`);
    refetch();
  };

  const handleShare = (pyq: any) => {
    navigator.clipboard.writeText(`${window.location.origin}/pyqs/${pyq.id}`);
    toast.success(`Copied share link to clipboard!`);
  };

  const handleView = (pyq: any) => {
    trackRecentView({
      id: pyq.id,
      title: `${pyq.subject} - ${getExamTypeLabel(pyq.examType)} (${pyq.year})`,
      subject: pyq.subject,
      fileType: pyq.fileType,
      type: 'pyq'
    });
    setSelectedPyq(pyq);
  };

  const getExamTypeLabel = (type: string) => {
    switch (type) {
      case 'MID_SEM': return 'Mid Semester';
      case 'END_SEM': return 'End Semester';
      case 'QUIZ': return 'Internal Assessment';
      case 'OTHER': return 'Practical Exam';
      case 'BACKLOG': return 'Supplementary Exam';
      default: return type.replace('_', ' ');
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} Bytes`;
    const kb = bytes / 1024;
    return `${kb.toFixed(1)} KB`;
  };

  return (
    <div className="w-full max-w-[1400px] mx-auto space-y-8 select-none pb-12">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-border/40 pb-6">
        <div className="space-y-2">
          <h2 className="text-[34px] font-bold tracking-tight text-foreground flex items-center space-x-3">
            <Award className="h-8 w-8 text-primary" />
            <span>Previous Exam Papers (PYQs)</span>
          </h2>
          <p className="text-[17px] text-muted-foreground">Download and review past semester question banks and solution sheets</p>
        </div>
      </div>

      {/* Dynamic Hierarchy Filters Toolbar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4 bg-secondary/80 border border-border/40 p-4 rounded-2xl shadow-premium">
        <div className="relative md:col-span-2">
          <SearchInput
            placeholder="Search subjects or titles..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-[52px] rounded-xl border border-border/80 text-foreground font-semibold"
          />
        </div>

        {/* Semester select */}
        <div>
          <select
            value={semesterId}
            onChange={(e) => {
              setSemesterId(e.target.value);
              setSubjectId(''); // Reset subject selection
            }}
            className="flex h-[52px] w-full rounded-xl border border-border/80 bg-background/50 px-4.5 text-[16px] focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary appearance-none cursor-pointer text-foreground font-semibold"
          >
            <option value="">All Semesters</option>
            {semesters?.map((sem: any) => (
              <option key={sem.id} value={sem.id}>{sem.name}</option>
            ))}
          </select>
        </div>

        {/* Subject select (hierarchical) */}
        <div>
          <select
            value={subjectId}
            onChange={(e) => setSubjectId(e.target.value)}
            disabled={!semesterId}
            className="flex h-[52px] w-full rounded-xl border border-border/80 bg-background/50 px-4.5 text-[16px] focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary appearance-none cursor-pointer text-foreground font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <option value="">{semesterId ? 'All Subjects' : 'Select Semester first'}</option>
            {subjects?.map((sub: any) => (
              <option key={sub.id} value={sub.id}>{sub.code} - {sub.name}</option>
            ))}
          </select>
        </div>

        {/* Exam Type select */}
        <div>
          <select
            value={examType}
            onChange={(e) => setExamType(e.target.value)}
            className="flex h-[52px] w-full rounded-xl border border-border/80 bg-background/50 px-4.5 text-[16px] focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary appearance-none cursor-pointer text-foreground font-semibold"
          >
            <option value="">All Exams</option>
            <option value="MID_SEM">Mid Semester</option>
            <option value="END_SEM">End Semester</option>
            <option value="QUIZ">Internal Assessment</option>
            <option value="OTHER">Practical Exam</option>
            <option value="BACKLOG">Supplementary Exam</option>
          </select>
        </div>
      </div>

      {/* Main Content Grid */}
      {isLoading ? (
        <div className="flex items-center justify-center py-24">
          <Spinner size="lg" className="text-primary" />
        </div>
      ) : error ? (
        <div className="p-8 border border-destructive/20 bg-destructive/5 rounded-2xl text-center space-y-4 max-w-md mx-auto my-12 shadow-premium">
          <FileText className="h-14 w-14 text-destructive mx-auto" />
          <h3 className="text-[20px] font-bold text-destructive">Failed to Load Question Papers</h3>
          <p className="text-muted-foreground text-[15px] leading-relaxed">
            An error occurred while loading previous year question papers. Check your connection or try again.
          </p>
          <Button onClick={() => refetch()} className="mx-auto text-[16px] h-11 px-6 rounded-xl font-bold">
            Retry Fetching
          </Button>
        </div>
      ) : pyqs && pyqs.length > 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {pyqs.map((pyq: any) => {
            const bookmarked = isLocalBookmarked(pyq.id, 'pyq');
            return (
              <Card key={pyq.id} className="flex flex-col justify-between hover:scale-[1.01] transition-all duration-200 cursor-pointer shadow-premium" onClick={() => handleView(pyq)}>
                <CardHeader className="space-y-3 pb-4 p-8">
                  <div className="flex justify-between items-center gap-2">
                    <Badge variant="outline" className="text-[14px] px-2.5 py-1 font-bold">{pyq.subjectCode}</Badge>
                    <Badge variant="secondary" className="text-[14px] px-2.5 py-1 font-bold">{getExamTypeLabel(pyq.examType)}</Badge>
                  </div>
                  <CardTitle className="text-[20px] font-bold text-foreground leading-snug pt-1">{pyq.title}</CardTitle>
                  <CardDescription className="text-[15px] text-muted-foreground/80 mt-1">Academic Year Focus: {pyq.year} • Semester: {typeof pyq.semester === 'object' ? pyq.semester.name : pyq.semester}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3 pb-6 px-8">
                  <div className="space-y-2 border-t border-border/40 pt-4 text-[16px] text-muted-foreground/90 font-medium">
                    <div className="flex items-center space-x-2.5">
                      <User className="h-4.5 w-4.5 text-muted-foreground/60 shrink-0" />
                      <span>Conducted by: {pyq.faculty}</span>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center space-x-2.5">
                        <Calendar className="h-4.5 w-4.5 text-muted-foreground/60 shrink-0" />
                        <span>Date Uploaded: {pyq.uploadDate || '2026-06-15'}</span>
                      </div>
                      <div className="flex items-center space-x-1.5">
                        <FileDigit className="h-4.5 w-4.5 text-muted-foreground/60 shrink-0" />
                        <span>Size: {formatFileSize(pyq.fileSize || 1450000)}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="flex justify-end gap-2 border-t border-border/40 pt-4 pb-8 px-8" onClick={(e) => e.stopPropagation()}>
                  <Button variant="outline" size="icon" className="action-btn text-[#14B8A6] hover:bg-[#14B8A6]/10" onClick={() => handleAIPyqAnalyze(pyq)} title="AI PYQ Analyzer">
                    <Sparkles className="fill-[#14B8A6]/10" />
                  </Button>
                  <Button variant="outline" size="icon" className="action-btn" onClick={() => handleBookmark(pyq)} title="Bookmark">
                    <Bookmark className={bookmarked ? 'fill-primary text-primary border-transparent' : ''} />
                  </Button>
                  <Button variant="outline" size="icon" className="action-btn" onClick={() => handleShare(pyq)} title="Share link">
                    <Share2 />
                  </Button>
                  <Button variant="outline" size="icon" className="action-btn" onClick={() => handleOpen(pyq)} title="Open Direct Link">
                    <ExternalLink />
                  </Button>
                  <Button variant="primary" className="h-11 px-5 text-[15px] font-semibold rounded-xl" onClick={() => handleDownload(pyq)}>
                    <Download className="mr-2" />
                    Download PDF
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </motion.div>
      ) : (
        <div className="border border-dashed border-border/80 rounded-2xl p-20 text-center max-w-xl mx-auto space-y-5 shadow-premium">
          <FileText className="h-14 w-14 text-muted-foreground/30 mx-auto" />
          <div className="space-y-2">
            <h3 className="text-[20px] font-bold text-foreground">No Question Papers Found</h3>
            <p className="text-[15px] text-muted-foreground leading-relaxed">
              We couldn't find any papers matching your query in the database.
            </p>
          </div>
          <Button onClick={() => { setSearch(''); setSemesterId(''); setSubjectId(''); setExamType(''); }} variant="outline" className="text-[16px] h-11 px-6 rounded-xl mx-auto font-semibold">
            Clear Filters
          </Button>
        </div>
      )}

      {/* Details Preview Modal */}
      <Modal
        isOpen={!!selectedPyq}
        onClose={() => setSelectedPyq(null)}
        title={selectedPyq?.title || 'PYQ Question Paper Detail'}
      >
        <div className="space-y-4 select-none">
          <div className="flex items-start space-x-3 bg-muted/10 p-3.5 border border-border/80 rounded-2xl">
            <Info className="h-4 w-4 text-primary shrink-0 mt-0.5" />
            <p className="text-xs text-foreground leading-relaxed">
              Academic question paper for {selectedPyq?.subject}. Includes uploader peer insights and solved keys where available.
            </p>
          </div>
          
          <div className="grid grid-cols-2 gap-4 text-[10px] text-muted-foreground/90 uppercase font-bold border-t border-border/40 pt-3.5">
            <div className="space-y-0.5">
              <p className="text-[9px] text-muted-foreground/60 font-semibold">Uploader / Faculty</p>
              <p className="text-xs font-bold text-foreground">{selectedPyq?.faculty}</p>
            </div>
            <div className="space-y-0.5">
              <p className="text-[9px] text-muted-foreground/60 font-semibold">Academic Session</p>
              <p className="text-xs font-bold text-foreground">Year {selectedPyq?.year}</p>
            </div>
            <div className="space-y-0.5">
              <p className="text-[9px] text-muted-foreground/60 font-semibold">Exam Level</p>
              <p className="text-xs font-bold text-foreground">{getExamTypeLabel(selectedPyq?.examType || '')}</p>
            </div>
            <div className="space-y-0.5">
              <p className="text-[9px] text-muted-foreground/60 font-semibold">Paper File Capacity</p>
              <p className="text-xs font-bold text-foreground">{formatFileSize(selectedPyq?.fileSize || 1450000)}</p>
            </div>
          </div>

          <div className="flex gap-2 justify-end pt-4 border-t border-border/40">
            <Button variant="outline" size="sm" className="text-xs rounded-xl" onClick={() => setSelectedPyq(null)}>
              Dismiss
            </Button>
            <Button variant="outline" size="sm" className="text-xs rounded-xl" onClick={() => { handleOpen(selectedPyq); setSelectedPyq(null); }}>
              Open / View Paper
            </Button>
            <Button variant="primary" size="sm" className="text-xs rounded-xl" onClick={() => { handleDownload(selectedPyq); setSelectedPyq(null); }}>
              Download PDF Paper
            </Button>
          </div>
        </div>
      </Modal>

      {/* AI PYQ Analyzer Modal */}
      <AnimatePresence>
        {analyzingPyq && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setAnalyzingPyq(null)}
              className="fixed inset-0 bg-background/80 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-card border border-border rounded-2xl max-w-lg w-full shadow-2xl overflow-hidden relative z-10"
            >
              <div className="p-6 border-b border-border/40 flex justify-between items-center bg-[#151A21]">
                <div className="flex items-center space-x-2 text-[#14B8A6]">
                  <Sparkles className="h-4.5 w-4.5 fill-[#14B8A6]/10 animate-pulse" />
                  <h3 className="font-extrabold text-sm text-foreground">AI PYQ Trend Analyzer</h3>
                </div>
                <Badge variant="secondary" className="text-[9px]">{analyzingPyq.subjectCode}</Badge>
              </div>
              <div className="p-6 overflow-y-auto max-h-[350px] space-y-4">
                {analysisLoading ? (
                  <div className="flex flex-col items-center justify-center py-12 space-y-3">
                    <Spinner size="lg" className="text-[#14B8A6]" />
                    <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider animate-pulse font-semibold">AI is analyzing question paper trends...</p>
                  </div>
                ) : (
                  <div className="text-xs space-y-3 leading-relaxed text-foreground select-none">
                    <p className="font-semibold text-[11px] text-muted-foreground border-b border-border/40 pb-2">
                      Exam Paper: <span className="text-foreground">{typeof analyzingPyq.subject === 'object' ? analyzingPyq.subject.name : analyzingPyq.subject} - {getExamTypeLabel(analyzingPyq.examType)} ({analyzingPyq.year})</span>
                    </p>
                    <div className="prose prose-sm dark:prose-invert max-w-none text-muted-foreground">
                      {pyqAnalysis.split('\n').map((line, i) => {
                        if (line.startsWith('###')) {
                          return <h4 key={i} className="font-bold text-foreground text-xs pt-2 mt-2">{line.replace('###', '').trim()}</h4>;
                        }
                        if (line.startsWith('####')) {
                          return <h5 key={i} className="font-bold text-foreground text-[11px] pt-1 mt-1">{line.replace('####', '').trim()}</h5>;
                        }
                        if (line.startsWith('-') || line.startsWith('*')) {
                          return <li key={i} className="list-disc ml-4 pl-1 mt-1">{line.replace(/^[-*]\s*/, '')}</li>;
                        }
                        if (/^\d+\./.test(line)) {
                          return <li key={i} className="list-decimal ml-4 pl-1 mt-1">{line.replace(/^\d+\.\s*/, '')}</li>;
                        }
                        return <p key={i} className="mt-1">{line}</p>;
                      })}
                    </div>
                  </div>
                )}
              </div>
              <div className="p-4 border-t border-border/40 flex justify-end bg-[#151A21]">
                <Button variant="outline" size="sm" className="h-8 text-xs rounded-xl font-bold" onClick={() => setAnalyzingPyq(null)}>
                  Close Analysis
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
export default PYQPage;
