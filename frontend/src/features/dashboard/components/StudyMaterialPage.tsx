import { useState } from 'react';
import { 
  useStudyMaterialsList, useSemestersList, useSubjectsBySemesterList,
  toggleLocalBookmark, isLocalBookmarked, trackDownload, trackRecentView 
} from '../../../hooks/useAcademicData';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '../../../components/ui/Card';
import { Button } from '../../../components/ui/Button';
import { Badge } from '../../../components/ui/Badge';
import { Spinner } from '../../../components/ui/Spinner';
import { Modal } from '../../../components/ui/Modal';
import { toast } from 'sonner';
import { 
  Download, Bookmark, Share2, Video, ExternalLink, 
  FolderOpen, BookOpen, Code, Calendar, User, Info, FileDigit 
} from 'lucide-react';
import { motion } from 'framer-motion';
import { SearchInput } from '../../../components/ui/SearchInput';

export const StudyMaterialPage = () => {
  const [search, setSearch] = useState('');
  const [semesterId, setSemesterId] = useState<string>('');
  const [subjectId, setSubjectId] = useState<string>('');
  const [category, setCategory] = useState<string>('');
  
  // Modal Preview state
  const [selectedMaterial, setSelectedMaterial] = useState<any | null>(null);

  // Queries
  const { data: semesters } = useSemestersList();
  const { data: subjects } = useSubjectsBySemesterList(semesterId || undefined);

  const { data: materials, isLoading, error, refetch } = useStudyMaterialsList({
    search: search || undefined,
    semesterId: semesterId || undefined,
    subjectId: subjectId || undefined,
    category: category || undefined,
  });

  const handleDownload = (mat: any) => {
    trackDownload({
      id: mat.id,
      title: mat.title,
      subject: mat.subject,
      fileType: mat.fileType
    });
    toast.success(`Downloading "${mat.title}"`);
  };

  const handleOpen = (mat: any) => {
    window.open(mat.fileUrl, '_blank');
    toast.success(`Opening reference resource...`);
  };

  const handleBookmark = (mat: any) => {
    const isAdded = toggleLocalBookmark({
      id: mat.id,
      title: mat.title,
      subject: mat.subject,
      fileType: mat.fileType,
      type: 'material'
    });
    toast.success(isAdded ? `Added to bookmarks` : `Removed from bookmarks`);
    refetch();
  };

  const handleShare = (mat: any) => {
    navigator.clipboard.writeText(`${window.location.origin}/materials/${mat.id}`);
    toast.success(`Share link copied to clipboard!`);
  };

  const handleView = (mat: any) => {
    trackRecentView({
      id: mat.id,
      title: mat.title,
      subject: mat.subject,
      fileType: mat.fileType,
      type: 'material'
    });
    setSelectedMaterial(mat);
  };

  const getCategoryIcon = (cat: string) => {
    const c = cat.toUpperCase();
    if (c === 'VIDEO_TUTORIALS') return <Video className="h-4 w-4" />;
    if (c === 'CODE_REFERENCE') return <Code className="h-4 w-4" />;
    return <BookOpen className="h-4 w-4" />;
  };

  const getCategoryLabel = (cat: string) => {
    switch (cat) {
      case 'REFERENCE_BOOK': return 'Reference Book';
      case 'TEXTBOOK': return 'Textbook';
      case 'LAB_MANUAL': return 'Lab Manual';
      case 'CHEAT_SHEET': return 'Cheat Sheet';
      case 'IMPORTANT_QUESTIONS': return 'Important Questions';
      case 'CODE_REFERENCE': return 'Code Reference';
      case 'VIDEO_TUTORIALS': return 'Video Tutorials';
      case 'PRACTICAL_FILE': return 'Practical File';
      default: return cat.replace('_', ' ');
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return 'Video Stream';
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
            <FolderOpen className="h-8 w-8 text-primary" />
            <span>Curated Academic Resources</span>
          </h2>
          <p className="text-[17px] text-muted-foreground">Access reference textbooks, developer resources, code snippets, and audio/video files</p>
        </div>
      </div>

      {/* Dynamic Hierarchy Filters Toolbar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4 bg-secondary/80 border border-border/40 p-4 rounded-2xl shadow-premium">
        <div className="relative md:col-span-2">
          <SearchInput
            placeholder="Search keywords..."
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

        {/* Category select */}
        <div>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="flex h-[52px] w-full rounded-xl border border-border/80 bg-background/50 px-4.5 text-[16px] focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary appearance-none cursor-pointer text-foreground font-semibold"
          >
            <option value="">All Categories</option>
            <option value="REFERENCE_BOOK">Reference Book</option>
            <option value="TEXTBOOK">Textbook</option>
            <option value="LAB_MANUAL">Lab Manual</option>
            <option value="CHEAT_SHEET">Cheat Sheet</option>
            <option value="IMPORTANT_QUESTIONS">Important Questions</option>
            <option value="CODE_REFERENCE">Code Reference</option>
            <option value="VIDEO_TUTORIALS">Video Tutorials</option>
            <option value="PRACTICAL_FILE">Practical File</option>
          </select>
        </div>
      </div>

      {/* Main Grid */}
      {isLoading ? (
        <div className="flex items-center justify-center py-24">
          <Spinner size="lg" className="text-primary" />
        </div>
      ) : error ? (
        <div className="p-8 border border-destructive/20 bg-destructive/5 rounded-2xl text-center space-y-4 max-w-md mx-auto my-12 shadow-premium">
          <FolderOpen className="h-14 w-14 text-destructive mx-auto" />
          <h3 className="text-[20px] font-bold text-destructive">Failed to Load Materials</h3>
          <p className="text-muted-foreground text-[15px] leading-relaxed">
            An error occurred while loading study reference materials. Check your connection or try again.
          </p>
          <Button onClick={() => refetch()} className="mx-auto text-[16px] h-11 px-6 rounded-xl font-bold">
            Retry Fetching
          </Button>
        </div>
      ) : materials && materials.length > 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {materials.map((mat: any) => {
            const bookmarked = isLocalBookmarked(mat.id, 'material');
            const isVideo = mat.category === 'VIDEO_TUTORIALS';

            return (
              <Card key={mat.id} className="flex flex-col justify-between hover:scale-[1.01] transition-all duration-200 cursor-pointer shadow-premium" onClick={() => handleView(mat)}>
                <CardHeader className="space-y-3 pb-4 p-8">
                  <div className="flex justify-between items-center gap-2">
                    <Badge variant="outline" className="flex items-center space-x-1.5 text-[14px] px-2.5 py-1 font-bold">
                      {getCategoryIcon(mat.category)}
                      <span>{getCategoryLabel(mat.category)}</span>
                    </Badge>
                    <Badge variant="secondary" className="text-[14px] px-2.5 py-1 font-bold">
                      {mat.fileType}
                    </Badge>
                  </div>
                  <CardTitle className="text-[20px] font-bold text-foreground leading-snug pt-1 line-clamp-1">{mat.title}</CardTitle>
                  <CardDescription className="text-[15px] text-muted-foreground/80 mt-1 truncate">{mat.subjectCode} • {typeof mat.subject === 'object' ? mat.subject.name : mat.subject}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3 pb-6 px-8">
                  <p className="text-[16px] text-muted-foreground leading-relaxed line-clamp-2">
                    {mat.description || 'Access this curated educational resource for syllabus reference.'}
                  </p>
                  
                  {/* Metadata display */}
                  <div className="border-t border-border/40 pt-4 space-y-2 text-[16px] text-muted-foreground font-semibold">
                    <div className="flex items-center space-x-2.5">
                      <User className="h-4.5 w-4.5 text-muted-foreground/60 shrink-0" />
                      <span className="truncate">By: {mat.uploadedBy}</span>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center space-x-2.5">
                        <Calendar className="h-4.5 w-4.5 text-muted-foreground/60 shrink-0" />
                        <span>Date: {mat.uploadDate}</span>
                      </div>
                      <div className="flex items-center space-x-1.5">
                        <FileDigit className="h-4.5 w-4.5 text-muted-foreground/60 shrink-0" />
                        <span>Size: {formatFileSize(mat.fileSize)}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="flex justify-end gap-2 border-t border-border/40 pt-4 pb-8 px-8" onClick={(e) => e.stopPropagation()}>
                  <Button variant="outline" size="icon" className="action-btn" onClick={() => handleBookmark(mat)} title="Bookmark">
                    <Bookmark className={bookmarked ? 'fill-primary text-primary border-transparent' : ''} />
                  </Button>
                  <Button variant="outline" size="icon" className="action-btn" onClick={() => handleShare(mat)} title="Share link">
                    <Share2 />
                  </Button>
                  <Button variant="outline" size="icon" className="action-btn" onClick={() => handleOpen(mat)} title="Open Direct Link">
                    <ExternalLink />
                  </Button>
                  {!isVideo && (
                    <Button variant="primary" className="h-11 px-5 text-[15px] font-semibold rounded-xl" onClick={() => handleDownload(mat)}>
                      <Download className="mr-2" />
                      Download
                    </Button>
                  )}
                  {isVideo && (
                    <Button variant="primary" className="h-11 px-5 text-[15px] font-semibold rounded-xl" onClick={() => handleOpen(mat)}>
                      <Video className="mr-2" />
                      Stream Video
                    </Button>
                  )}
                </CardFooter>
              </Card>
            );
          })}
        </motion.div>
      ) : (
        <div className="border border-dashed border-border/80 rounded-2xl p-20 text-center max-w-xl mx-auto space-y-5 shadow-premium">
          <FolderOpen className="h-14 w-14 text-muted-foreground/30 mx-auto" />
          <div className="space-y-2">
            <h3 className="text-[20px] font-bold text-foreground">No Materials Found</h3>
            <p className="text-[15px] text-muted-foreground leading-relaxed">
              We couldn't find any resources matching your query in the database.
            </p>
          </div>
          <Button onClick={() => { setSearch(''); setSemesterId(''); setSubjectId(''); setCategory(''); }} variant="outline" className="text-[16px] h-11 px-6 rounded-xl mx-auto font-semibold">
            Clear Filters
          </Button>
        </div>
      )}

      {/* Details Preview Modal */}
      <Modal
        isOpen={!!selectedMaterial}
        onClose={() => setSelectedMaterial(null)}
        title={selectedMaterial?.title || 'Academic Resource Detail'}
      >
        <div className="space-y-4 select-none">
          <div className="flex items-start space-x-3 bg-muted/10 p-3.5 border border-border/80 rounded-2xl">
            <Info className="h-4 w-4 text-primary shrink-0 mt-0.5" />
            <p className="text-xs text-foreground leading-relaxed">
              {selectedMaterial?.description || 'Curated syllabus resources uploaded by faculty for CSE term studies.'}
            </p>
          </div>
          
          <div className="grid grid-cols-2 gap-4 text-[10px] text-muted-foreground/90 uppercase font-bold border-t border-border/40 pt-3.5">
            <div className="space-y-0.5">
              <p className="text-[9px] text-muted-foreground/60 font-semibold">Author Profile</p>
              <p className="text-xs font-bold text-foreground">{selectedMaterial?.uploadedBy}</p>
            </div>
            <div className="space-y-0.5">
              <p className="text-[9px] text-muted-foreground/60 font-semibold">Upload Date</p>
              <p className="text-xs font-bold text-foreground">{selectedMaterial?.uploadDate}</p>
            </div>
            <div className="space-y-0.5">
              <p className="text-[9px] text-muted-foreground/60 font-semibold">File Format</p>
              <p className="text-xs font-bold text-foreground">{selectedMaterial?.fileType}</p>
            </div>
            <div className="space-y-0.5">
              <p className="text-[9px] text-muted-foreground/60 font-semibold">File Capacity</p>
              <p className="text-xs font-bold text-foreground">{formatFileSize(selectedMaterial?.fileSize || 0)}</p>
            </div>
          </div>

          <div className="flex gap-2 justify-end pt-4 border-t border-border/40">
            <Button variant="outline" size="sm" className="text-xs rounded-xl" onClick={() => setSelectedMaterial(null)}>
              Dismiss
            </Button>
            <Button variant="outline" size="sm" className="text-xs rounded-xl" onClick={() => { handleOpen(selectedMaterial); setSelectedMaterial(null); }}>
              Open / View
            </Button>
            {selectedMaterial?.category !== 'VIDEO_TUTORIALS' && (
              <Button variant="primary" size="sm" className="text-xs rounded-xl" onClick={() => { handleDownload(selectedMaterial); setSelectedMaterial(null); }}>
                Download Resource
              </Button>
            )}
          </div>
        </div>
      </Modal>
    </div>
  );
};
export default StudyMaterialPage;
