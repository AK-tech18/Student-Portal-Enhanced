import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '../../../components/ui/Card';
import { Badge } from '../../../components/ui/Badge';
import { Button } from '../../../components/ui/Button';
import { Bookmark, Download, ExternalLink, Trash } from 'lucide-react';
import { toast } from 'sonner';
import { motion } from 'framer-motion';

export const BookmarksPage = () => {
  const [bookmarks, setBookmarks] = useState<any[]>([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('bookmarks') || '[]');
    setBookmarks(saved);
  }, []);

  const handleRemove = (id: string, type: string) => {
    const saved = JSON.parse(localStorage.getItem('bookmarks') || '[]');
    const filtered = saved.filter((b: any) => !(b.id === id && b.type === type));
    localStorage.setItem('bookmarks', JSON.stringify(filtered));
    setBookmarks(filtered);
    toast.success('Bookmark removed.');
  };

  return (
    <div className="space-y-6 select-none pb-12">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-border/40 pb-5">
        <div className="space-y-1">
          <h2 className="text-xl font-bold tracking-tight text-foreground flex items-center space-x-2.5">
            <Bookmark className="h-5 w-5 text-primary" />
            <span>Saved Reference Library</span>
          </h2>
          <p className="text-xs text-muted-foreground">Manage bookmarked lecture notes, exam sheets, and tutorial recordings</p>
        </div>
      </div>

      {bookmarks.length > 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {bookmarks.map((b: any, index: number) => (
            <Card key={`${b.id}-${index}`} className="flex flex-col justify-between hover:scale-[1.01] transition-transform duration-200">
              <CardHeader className="space-y-2 pb-3">
                <div className="flex justify-between items-center">
                  <Badge variant="outline" className="capitalize">{b.type}</Badge>
                  <Badge variant="secondary">{b.fileType}</Badge>
                </div>
                <CardTitle className="text-sm font-bold text-foreground leading-snug pt-1 line-clamp-1">{b.title}</CardTitle>
                <CardDescription className="text-[10px] truncate">{typeof b.subject === 'object' ? b.subject.name : b.subject}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2 pb-4">
                <div className="text-[10px] text-muted-foreground/80 leading-relaxed border-t border-border/40 pt-3">
                  Saved on: <span className="text-foreground font-semibold">{new Date(b.bookmarkedAt || Date.now()).toLocaleDateString()}</span>
                </div>
              </CardContent>
              <CardFooter className="flex justify-between gap-2 border-t border-border/40 pt-3.5">
                <Button variant="ghost" size="sm" onClick={() => handleRemove(b.id, b.type)} className="text-destructive hover:bg-destructive/10 hover:text-destructive text-xs h-8 rounded-lg">
                  <Trash className="h-4 w-4 mr-1.5" />
                  Remove
                </Button>
                
                {b.type === 'material' && b.fileType === 'Video' ? (
                  <a href={b.fileUrl} target="_blank" rel="noreferrer">
                    <Button variant="primary" size="sm" className="h-8 text-xs font-semibold rounded-lg">
                      <ExternalLink className="h-4 w-4 mr-1.5" />
                      Watch
                    </Button>
                  </a>
                ) : (
                  <Button variant="primary" size="sm" className="h-8 text-xs font-semibold rounded-lg" onClick={() => toast.success(`Downloading file...`)}>
                    <Download className="h-4 w-4 mr-1.5" />
                    Download
                  </Button>
                )}
              </CardFooter>
            </Card>
          ))}
        </motion.div>
      ) : (
        <div className="border border-dashed border-border/80 rounded-2xl p-16 text-center max-w-lg mx-auto space-y-4">
          <Bookmark className="h-12 w-12 text-muted-foreground/30 mx-auto animate-bounce" />
          <div className="space-y-1">
            <h3 className="text-sm font-bold text-foreground">No Bookmarks Saved</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Your saved library is empty. Click the bookmark icon on lecture notes or question papers to pin them here for quick access.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
export default BookmarksPage;
