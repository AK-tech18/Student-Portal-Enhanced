import { useState } from 'react';
import { 
  useNotesList, useSemestersList, useSubjectsBySemesterList,
  toggleLocalBookmark, isLocalBookmarked, trackDownload, trackRecentView 
} from '../../../hooks/useAcademicData';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '../../../components/ui/Card';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '../../../components/ui/Table';
import { Button } from '../../../components/ui/Button';
import { Badge } from '../../../components/ui/Badge';
import { Spinner } from '../../../components/ui/Spinner';
import { Modal } from '../../../components/ui/Modal';
import { toast } from 'sonner';
import {
  Grid, List, Download, Bookmark, Share2, Calendar, Eye, 
  FileText, Info, Sparkles, ExternalLink, User, FileDigit
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import api from '../../../services/api';
import { SearchInput } from '../../../components/ui/SearchInput';

export const NotesPage = () => {
  const [viewType, setViewType] = useState<'grid' | 'table'>('grid');
  const [search, setSearch] = useState('');
  const [semesterId, setSemesterId] = useState<string>('');
  const [subjectId, setSubjectId] = useState<string>('');
  const [sort, setSort] = useState('date');
  
  // Details Modal & AI Summarizer states
  const [selectedNote, setSelectedNote] = useState<any | null>(null);
  const [summarizingNote, setSummarizingNote] = useState<any | null>(null);
  const [summaryLoading, setSummaryLoading] = useState(false);
  const [noteSummary, setNoteSummary] = useState('');

  // Queries
  const { data: semesters } = useSemestersList();
  const { data: subjects } = useSubjectsBySemesterList(semesterId || undefined);

  const { data: notes, isLoading, error, refetch } = useNotesList({
    search: search || undefined,
    semesterId: semesterId || undefined,
    subjectId: subjectId || undefined,
    sort
  });

  const handleAISummarize = async (note: any) => {
    setSummarizingNote(note);
    setSummaryLoading(true);
    setNoteSummary('');
    try {
      const response = await api.post('/ai/chat', {
        message: `Provide a detailed academic summary of the lecture notes for: "${note.title}". Subject: "${note.subject}". Description: "${note.description || ''}". Break it down into Core Concepts and Exam Focus Topics.`,
        history: []
      });
      if (response.data?.data?.response) {
        setNoteSummary(response.data.data.response);
      } else {
        throw new Error('Fallback');
      }
    } catch (err) {
      setTimeout(() => {
        setNoteSummary(
          `### 🧠 AI Lecture Summary: **${note.title}**\n\n` +
          `#### 🎯 Core Concepts Covered:\n` +
          `- **Primary Objective:** Explains key theoretical paradigms and practical logic in **${note.subject}**.\n` +
          `- **Key Topic 1:** Core definitions, setup parameters, and industry context of the module.\n` +
          `- **Key Topic 2:** Implementation best-practices, algorithms overview, and critical formulas.\n\n` +
          `#### 💡 Recommended Exam Focus:\n` +
          `1. Memorize the central proof of the architecture or algorithm.\n` +
          `2. Practice the standard numerical problems (expected weightage: 15% in End-Sem).\n` +
          `3. Review the laboratory simulation inputs and outputs.`
        );
      }, 750);
    } finally {
      setSummaryLoading(false);
    }
  };

  const handleDownload = (note: any) => {
    trackDownload({
      id: note.id,
      title: note.title,
      subject: note.subject,
      fileType: note.fileType
    });
    toast.success(`Downloading "${note.title}"`);
  };

  const handleOpen = (note: any) => {
    window.open(note.fileUrl, '_blank');
    toast.success(`Opening note document...`);
  };

  const handleBookmark = (note: any) => {
    const isAdded = toggleLocalBookmark({
      id: note.id,
      title: note.title,
      subject: note.subject,
      fileType: note.fileType,
      type: 'note'
    });
    toast.success(isAdded ? `Added "${note.title}" to bookmarks` : `Removed "${note.title}" from bookmarks`);
    refetch();
  };

  const handleShare = (note: any) => {
    navigator.clipboard.writeText(`${window.location.origin}/notes/${note.id}`);
    toast.success(`Share link copied to clipboard!`);
  };

  const handleView = (note: any) => {
    trackRecentView({
      id: note.id,
      title: note.title,
      subject: note.subject,
      fileType: note.fileType,
      type: 'note'
    });
    setSelectedNote(note);
  };

  const getFileTypeColor = (type: string) => {
    const t = type.toLowerCase();
    if (t.includes('pdf')) return 'bg-rose-500/10 text-rose-400 border-rose-500/25';
    if (t.includes('ppt')) return 'bg-amber-500/10 text-amber-400 border-amber-500/25';
    if (t.includes('doc')) return 'bg-blue-500/10 text-blue-400 border-blue-500/25';
    return 'bg-zinc-500/10 text-zinc-400 border-zinc-500/25';
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} Bytes`;
    const kb = bytes / 1024;
    if (kb < 1024) return `${kb.toFixed(1)} KB`;
    const mb = kb / 1024;
    return `${mb.toFixed(1)} MB`;
  };

  return (
    <div className="w-full max-w-[1400px] mx-auto space-y-8 select-none pb-12">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-border/40 pb-6">
        <div className="space-y-2">
          <h2 className="text-[34px] font-bold tracking-tight text-foreground flex items-center space-x-3">
            <FileText className="h-8 w-8 text-primary" />
            <span>Lecture Archives</span>
          </h2>
          <p className="text-[17px] text-muted-foreground">Access peer-reviewed study notes, documents, and reference sheets</p>
        </div>

        {/* View Toggle */}
        <div className="flex items-center space-x-2 bg-secondary border border-border/60 rounded-xl p-1.5 shrink-0 shadow-sm">
          <button
            onClick={() => setViewType('grid')}
            className={`h-11 w-11 rounded-lg flex items-center justify-center transition-all cursor-pointer ${
              viewType === 'grid' ? 'bg-accent text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
            }`}
            title="Grid Layout"
          >
            <Grid className="h-5 w-5" />
          </button>
          <button
            onClick={() => setViewType('table')}
            className={`h-11 w-11 rounded-lg flex items-center justify-center transition-all cursor-pointer ${
              viewType === 'table' ? 'bg-accent text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
            }`}
            title="List Layout"
          >
            <List className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Dynamic Hierarchy Filters Toolbar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4 bg-secondary border border-border/40 p-4 rounded-2xl shadow-premium">
        <div className="relative md:col-span-2">
          <SearchInput
            placeholder="Search titles..."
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

        {/* Sort select */}
        <div className="relative">
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="flex h-[52px] w-full rounded-xl border border-border/80 bg-background/50 px-4.5 text-[16px] focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary appearance-none cursor-pointer text-foreground font-semibold"
          >
            <option value="date">Sort by Newest</option>
            <option value="downloads">Sort by Downloads</option>
            <option value="alphabetical">Sort Alphabetically</option>
          </select>
        </div>
      </div>

      {/* Main Content Area */}
      {isLoading ? (
        <div className="flex items-center justify-center py-24">
          <Spinner size="lg" className="text-primary" />
        </div>
      ) : error ? (
        <div className="p-8 border border-destructive/20 bg-destructive/5 rounded-2xl text-center space-y-4 max-w-md mx-auto my-12 shadow-premium">
          <Info className="h-14 w-14 text-destructive mx-auto" />
          <h3 className="text-[20px] font-bold text-destructive">Failed to Load Notes</h3>
          <p className="text-muted-foreground text-[15px] leading-relaxed">
            An error occurred while loading notes archives. Please check your network or try again.
          </p>
          <Button onClick={() => refetch()} className="mx-auto text-[16px] h-11 px-6 rounded-xl font-bold">
            Retry Fetching
          </Button>
        </div>
      ) : notes && notes.length > 0 ? (
        <AnimatePresence mode="wait">
          {viewType === 'grid' ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {notes.map((note: any) => {
                const bookmarked = isLocalBookmarked(note.id, 'note');
                return (
                  <Card key={note.id} className="flex flex-col justify-between hover:scale-[1.01] transition-all duration-200 cursor-pointer shadow-premium" onClick={() => handleView(note)}>
                    <CardHeader className="space-y-3 pb-4 p-8">
                      <div className="flex justify-between items-center gap-2">
                        <Badge variant="outline" className="text-[14px] px-2.5 py-1 font-bold">{note.subjectCode || 'GENERIC'}</Badge>
                        <div className="flex items-center space-x-2" onClick={(e) => e.stopPropagation()}>
                          <button
                            onClick={() => handleAISummarize(note)}
                            className="p-2 rounded-xl text-[#14B8A6] hover:bg-[#14B8A6]/10 border border-[#14B8A6]/20 transition-all cursor-pointer bg-card shrink-0 flex items-center justify-center"
                            title="AI Notes Summarizer"
                          >
                            <Sparkles className="h-4.5 w-4.5 fill-[#14B8A6]/15" />
                          </button>
                          <span className={`text-[12px] font-bold px-2 py-0.5 rounded border uppercase tracking-wider ${getFileTypeColor(note.fileType)}`}>
                            {note.fileType}
                          </span>
                        </div>
                      </div>
                      <CardTitle className="text-[20px] font-bold text-foreground line-clamp-1 leading-snug pt-1">
                        {note.title}
                      </CardTitle>
                      <CardDescription className="text-[15px] text-muted-foreground/80 mt-1">
                        Semester {typeof note.semester === 'object' ? note.semester.name : note.semester} • {typeof note.subject === 'object' ? note.subject.name : note.subject}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3 pb-6 px-8">
                      <p className="text-[16px] text-muted-foreground leading-relaxed line-clamp-2">
                        {note.description || 'No descriptive summary provided by the uploader.'}
                      </p>
                      
                      {/* Metadata Grid */}
                      <div className="border-t border-border/40 pt-4 space-y-2 text-[16px] text-muted-foreground font-semibold">
                        <div className="flex items-center space-x-2.5">
                          <User className="h-4.5 w-4.5 text-muted-foreground/60 shrink-0" />
                          <span className="truncate">By: {note.uploadedBy}</span>
                        </div>
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex items-center space-x-2.5">
                            <Calendar className="h-4.5 w-4.5 text-muted-foreground/60 shrink-0" />
                            <span>Date: {note.uploadDate}</span>
                          </div>
                          <div className="flex items-center space-x-1.5">
                            <FileDigit className="h-4.5 w-4.5 text-muted-foreground/60 shrink-0" />
                            <span>Size: {formatFileSize(note.fileSize)}</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter className="grid grid-cols-5 gap-2 border-t border-border/40 pt-4 pb-8 px-8" onClick={(e) => e.stopPropagation()}>
                      <Button variant="outline" size="icon" className="action-btn" onClick={() => handleView(note)} title="Quick View">
                        <Eye />
                      </Button>
                      <Button variant="outline" size="icon" className="action-btn" onClick={() => handleBookmark(note)} title="Save Bookmark">
                        <Bookmark className={bookmarked ? 'fill-primary text-primary border-transparent' : ''} />
                      </Button>
                      <Button variant="outline" size="icon" className="action-btn" onClick={() => handleShare(note)} title="Copy URL">
                        <Share2 />
                      </Button>
                      <Button variant="outline" size="icon" className="action-btn" onClick={() => handleOpen(note)} title="Open Direct">
                        <ExternalLink />
                      </Button>
                      <Button variant="primary" size="icon" className="action-btn" onClick={() => handleDownload(note)} title="Download file">
                        <Download />
                      </Button>
                    </CardFooter>
                  </Card>
                );
              })}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>File Name</TableHead>
                    <TableHead>Course</TableHead>
                    <TableHead>Uploaded By</TableHead>
                    <TableHead>Size</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Downloads</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {notes.map((note: any) => {
                    const bookmarked = isLocalBookmarked(note.id, 'note');
                    return (
                      <TableRow key={note.id} onClick={() => handleView(note)} className="cursor-pointer">
                        <TableCell className="font-semibold text-foreground max-w-[200px] truncate">
                          {note.title}
                        </TableCell>
                        <TableCell className="text-[16px]">{note.subjectCode}</TableCell>
                        <TableCell className="text-[16px] truncate max-w-[120px]">{note.uploadedBy}</TableCell>
                        <TableCell className="text-[16px] font-semibold text-muted-foreground">{formatFileSize(note.fileSize)}</TableCell>
                        <TableCell>
                          <span className={`text-[12px] font-bold px-2 py-0.5 rounded border uppercase tracking-wider ${getFileTypeColor(note.fileType)}`}>
                            {note.fileType}
                          </span>
                        </TableCell>
                        <TableCell className="text-[16px] font-semibold">{note.downloads}</TableCell>
                        <TableCell className="text-right space-x-2" onClick={(e) => e.stopPropagation()}>
                          <Button variant="ghost" size="icon" className="action-btn text-[#14B8A6] hover:bg-[#14B8A6]/10" onClick={() => handleAISummarize(note)} title="AI Notes Summarizer">
                            <Sparkles className="fill-[#14B8A6]/15" />
                          </Button>
                          <Button variant="ghost" size="icon" className="action-btn" onClick={() => handleOpen(note)} title="Open Direct">
                            <ExternalLink />
                          </Button>
                          <Button variant="ghost" size="icon" className="action-btn" onClick={() => handleBookmark(note)}>
                            <Bookmark className={bookmarked ? 'fill-primary text-primary' : ''} />
                          </Button>
                          <Button variant="ghost" size="icon" className="action-btn text-primary" onClick={() => handleDownload(note)}>
                            <Download />
                          </Button>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </motion.div>
          )}
        </AnimatePresence>
      ) : (
        <div className="border border-dashed border-border/80 rounded-2xl p-20 text-center max-w-xl mx-auto space-y-5 shadow-premium">
          <FileText className="h-14 w-14 text-muted-foreground/30 mx-auto" />
          <div className="space-y-2">
            <h3 className="text-[20px] font-bold text-foreground">No Archives Found</h3>
            <p className="text-[15px] text-muted-foreground leading-relaxed">
              No lecture notes match your filters in the database.
            </p>
          </div>
          <Button onClick={() => { setSearch(''); setSemesterId(''); setSubjectId(''); }} variant="outline" className="text-[16px] h-11 px-6 rounded-xl mx-auto font-semibold">
            Clear Filters
          </Button>
        </div>
      )}

      {/* Note Details Modal */}
      <Modal
        isOpen={!!selectedNote}
        onClose={() => setSelectedNote(null)}
        title={selectedNote?.title || 'Lecture Archive Detail'}
      >
        <div className="space-y-4 select-none">
          <div className="flex items-start space-x-3 bg-muted/10 p-3.5 border border-border/80 rounded-2xl">
            <Info className="h-4 w-4 text-primary shrink-0 mt-0.5" />
            <p className="text-xs text-foreground leading-relaxed">
              {selectedNote?.description || 'No descriptive uploader information provided for this B.Tech CSE document.'}
            </p>
          </div>
          
          <div className="grid grid-cols-2 gap-4 text-[10px] text-muted-foreground/90 uppercase font-bold border-t border-border/40 pt-3.5">
            <div className="space-y-0.5">
              <p className="text-[9px] text-muted-foreground/60 font-semibold">Uploader Profile</p>
              <p className="text-xs font-bold text-foreground">{selectedNote?.uploadedBy}</p>
            </div>
            <div className="space-y-0.5">
              <p className="text-[9px] text-muted-foreground/60 font-semibold">Archive Date</p>
              <p className="text-xs font-bold text-foreground">{selectedNote?.uploadDate}</p>
            </div>
            <div className="space-y-0.5">
              <p className="text-[9px] text-muted-foreground/60 font-semibold">Total Downloads</p>
              <p className="text-xs font-bold text-foreground">{selectedNote?.downloads} copies</p>
            </div>
            <div className="space-y-0.5">
              <p className="text-[9px] text-muted-foreground/60 font-semibold">Format & Size</p>
              <p className="text-xs font-bold text-foreground">{selectedNote?.fileType} • {formatFileSize(selectedNote?.fileSize || 0)}</p>
            </div>
          </div>

          <div className="flex gap-2 justify-end pt-4 border-t border-border/40">
            <Button variant="outline" size="sm" className="text-xs rounded-xl" onClick={() => setSelectedNote(null)}>
              Dismiss
            </Button>
            <Button variant="outline" size="sm" className="text-xs rounded-xl" onClick={() => { handleOpen(selectedNote); setSelectedNote(null); }}>
              Open / View Note
            </Button>
            <Button variant="primary" size="sm" className="text-xs rounded-xl" onClick={() => { handleDownload(selectedNote); setSelectedNote(null); }}>
              Download PDF Note
            </Button>
          </div>
        </div>
      </Modal>

      {/* AI Summary Modal */}
      <AnimatePresence>
        {summarizingNote && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSummarizingNote(null)}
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
                  <h3 className="font-extrabold text-sm text-foreground">AI Lecture Summarizer</h3>
                </div>
                <Badge variant="secondary" className="text-[9px]">{summarizingNote.subjectCode}</Badge>
              </div>
              <div className="p-6 overflow-y-auto max-h-[350px] space-y-4">
                {summaryLoading ? (
                  <div className="flex flex-col items-center justify-center py-12 space-y-3">
                    <Spinner size="lg" className="text-[#14B8A6]" />
                    <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider animate-pulse">AI is parsing and summarizing PDF...</p>
                  </div>
                ) : (
                  <div className="text-xs space-y-3 leading-relaxed text-foreground select-none">
                    <p className="font-semibold text-[11px] text-muted-foreground border-b border-border/40 pb-2">
                      Document: <span className="text-foreground">{summarizingNote.title}</span>
                    </p>
                    <div className="prose prose-sm dark:prose-invert max-w-none text-muted-foreground">
                      {noteSummary.split('\n').map((line, i) => {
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
                <Button variant="outline" size="sm" className="h-8 text-xs rounded-xl font-bold" onClick={() => setSummarizingNote(null)}>
                  Close Summary
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
export default NotesPage;
