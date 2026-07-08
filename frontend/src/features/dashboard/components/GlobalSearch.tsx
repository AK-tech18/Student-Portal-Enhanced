import { useState, useEffect } from 'react';
import { useNotesList, usePYQsList, useStudyMaterialsList } from '../../../hooks/useAcademicData';
import { Card, CardHeader, CardTitle, CardContent } from '../../../components/ui/Card';
import { Spinner } from '../../../components/ui/Spinner';
import { Search, FileText, Download, Award, Video, Info } from 'lucide-react';
import { toast } from 'sonner';
import { motion } from 'framer-motion';
import { SearchInput } from '../../../components/ui/SearchInput';

export const GlobalSearch = () => {
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query);
    }, 300);
    return () => clearTimeout(timer);
  }, [query]);

  const { data: notes, isLoading: notesLoading } = useNotesList({ search: debouncedQuery || undefined });
  const { data: pyqs, isLoading: pyqsLoading } = usePYQsList({ search: debouncedQuery || undefined });
  const { data: materials, isLoading: materialsLoading } = useStudyMaterialsList({ search: debouncedQuery || undefined });

  const loading = notesLoading || pyqsLoading || materialsLoading;

  const highlightText = (text: string, highlight: string) => {
    if (!highlight.trim()) return <span>{text}</span>;
    const regex = new RegExp(`(${highlight})`, 'gi');
    const parts = text.split(regex);
    return (
      <span>
        {parts.map((part, i) =>
          regex.test(part) ? (
            <mark key={i} className="bg-primary/20 text-foreground rounded-md px-1 py-0.5 font-semibold">
              {part}
            </mark>
          ) : (
            part
          )
        )}
      </span>
    );
  };

  return (
    <div className="space-y-6 select-none max-w-4xl mx-auto pb-12">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-border/40 pb-5">
        <div className="space-y-1">
          <h2 className="text-xl font-bold tracking-tight text-foreground flex items-center space-x-2.5">
            <Search className="h-5 w-5 text-primary" />
            <span>Global Academic Search</span>
          </h2>
          <p className="text-xs text-muted-foreground">Search notes, past question papers, and reference guides across all semesters</p>
        </div>
      </div>

      {/* Search Input Bar */}
      <div className="relative z-10">
        <SearchInput
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Type to search (e.g., networks, transaction, exam cheatsheet)..."
          className="h-12 text-xs placeholder:text-muted-foreground/60 rounded-2xl border border-border/80 bg-background/50 focus:ring-1 focus:ring-primary focus:border-primary shadow-sm"
        />
      </div>

      {/* Loading Overlay */}
      {loading && (
        <div className="flex justify-center py-16">
          <Spinner size="lg" className="text-primary" />
        </div>
      )}

      {/* Search Result Categories */}
      {!loading && debouncedQuery && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {/* Notes Column */}
          <Card className="h-fit bg-card border-border">
            <CardHeader className="pb-3 border-b border-border/40 bg-[#151A21]">
              <CardTitle className="text-xs font-bold uppercase tracking-wider flex items-center space-x-2">
                <FileText className="h-4.5 w-4.5 text-blue-400" />
                <span>Notes ({notes?.length || 0})</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3.5 p-4">
              {notes && notes.length > 0 ? (
                notes.map((note: any) => (
                  <div key={note.id} className="p-3 border border-border/60 bg-[#151A21]/50 hover:border-primary/20 rounded-xl space-y-1.5 transition-all">
                    <p className="font-bold text-xs text-foreground truncate">
                      {highlightText(note.title, debouncedQuery)}
                    </p>
                    <p className="text-[10px] text-muted-foreground line-clamp-2 leading-relaxed">{note.description}</p>
                    <div className="flex justify-between items-center text-[9px] text-muted-foreground/80 font-bold uppercase pt-2 border-t border-border/40 mt-2">
                      <span>Sem {typeof note.semester === 'object' ? note.semester.name : note.semester}</span>
                      <span className="flex items-center space-x-0.5 cursor-pointer text-primary hover:text-primary-hover font-extrabold" onClick={() => toast.success(`Downloading note...`)}>
                        <Download className="h-3 w-3" />
                        <span>Get PDF</span>
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="py-8 text-center text-[10px] text-muted-foreground/80 space-y-1.5">
                  <Info className="h-6 w-6 text-muted-foreground/30 mx-auto" />
                  <p>No matching notes found.</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* PYQs Column */}
          <Card className="h-fit bg-card border-border">
            <CardHeader className="pb-3 border-b border-border/40 bg-[#151A21]">
              <CardTitle className="text-xs font-bold uppercase tracking-wider flex items-center space-x-2">
                <Award className="h-4.5 w-4.5 text-emerald-400" />
                <span>Past Papers ({pyqs?.length || 0})</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3.5 p-4">
              {pyqs && pyqs.length > 0 ? (
                pyqs.map((pyq: any) => (
                  <div key={pyq.id} className="p-3 border border-border/60 bg-[#151A21]/50 hover:border-primary/20 rounded-xl space-y-1.5 transition-all">
                    <p className="font-bold text-xs text-foreground">
                      {highlightText(typeof pyq.subject === 'object' ? pyq.subject.name : pyq.subject, debouncedQuery)}
                    </p>
                    <p className="text-[10px] text-muted-foreground font-semibold uppercase">{pyq.examType.replace('_', ' ')} ({pyq.year})</p>
                    <div className="flex justify-between items-center text-[9px] text-muted-foreground/80 font-bold uppercase pt-2 border-t border-border/40 mt-2">
                      <span>Sem {typeof pyq.semester === 'object' ? pyq.semester.name : pyq.semester}</span>
                      <span className="flex items-center space-x-0.5 cursor-pointer text-primary hover:text-primary-hover font-extrabold" onClick={() => toast.success(`Downloading paper...`)}>
                        <Download className="h-3 w-3" />
                        <span>Download</span>
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="py-8 text-center text-[10px] text-muted-foreground/80 space-y-1.5">
                  <Info className="h-6 w-6 text-muted-foreground/30 mx-auto" />
                  <p>No matching papers found.</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Materials Column */}
          <Card className="h-fit bg-card border-border">
            <CardHeader className="pb-3 border-b border-border/40 bg-[#151A21]">
              <CardTitle className="text-xs font-bold uppercase tracking-wider flex items-center space-x-2">
                <Video className="h-4.5 w-4.5 text-pink-400" />
                <span>References ({materials?.length || 0})</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3.5 p-4">
              {materials && materials.length > 0 ? (
                materials.map((mat: any) => (
                  <div key={mat.id} className="p-3 border border-border/60 bg-[#151A21]/50 hover:border-primary/20 rounded-xl space-y-1.5 transition-all">
                    <p className="font-bold text-xs text-foreground truncate">
                      {highlightText(mat.title, debouncedQuery)}
                    </p>
                    <p className="text-[10px] text-muted-foreground font-semibold uppercase">{mat.category}</p>
                    <div className="flex justify-between items-center text-[9px] text-muted-foreground/80 font-bold uppercase pt-2 border-t border-border/40 mt-2">
                      <span>Sem {typeof mat.semester === 'object' ? mat.semester.name : mat.semester}</span>
                      <span className="flex items-center space-x-0.5 cursor-pointer text-primary hover:text-primary-hover font-extrabold" onClick={() => toast.success(`Accessing material...`)}>
                        <Download className="h-3 w-3" />
                        <span>Link</span>
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="py-8 text-center text-[10px] text-muted-foreground/80 space-y-1.5">
                  <Info className="h-6 w-6 text-muted-foreground/30 mx-auto" />
                  <p>No matching materials found.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      )}

      {!debouncedQuery && (
        <div className="border border-dashed border-border/80 rounded-2xl p-16 text-center max-w-lg mx-auto space-y-4">
          <Search className="h-12 w-12 text-muted-foreground/30 mx-auto" />
          <div className="space-y-1">
            <h3 className="text-sm font-bold text-foreground">Awaiting Search Query</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Begin typing keywords above to run a unified search index across notes, past exam papers, and course guides.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
export default GlobalSearch;
