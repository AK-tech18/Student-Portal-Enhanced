import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../../../components/ui/Card';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '../../../components/ui/Table';
import { Badge } from '../../../components/ui/Badge';
import { Button } from '../../../components/ui/Button';
import { Eye, Download, Trash, History, Info } from 'lucide-react';
import { toast } from 'sonner';


export const HistoryPage = () => {
  const [recents, setRecents] = useState<any[]>([]);
  const [downloads, setDownloads] = useState<any[]>([]);

  useEffect(() => {
    setRecents(JSON.parse(localStorage.getItem('recentlyViewed') || '[]'));
    setDownloads(JSON.parse(localStorage.getItem('downloadHistory') || '[]'));
  }, []);

  const clearHistory = () => {
    localStorage.removeItem('recentlyViewed');
    localStorage.removeItem('downloadHistory');
    setRecents([]);
    setDownloads([]);
    toast.success('Activity and download logs cleared.');
  };

  return (
    <div className="space-y-6 select-none pb-12">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-border/40 pb-5">
        <div className="space-y-1">
          <h2 className="text-xl font-bold tracking-tight text-foreground flex items-center space-x-2.5">
            <History className="h-5 w-5 text-primary" />
            <span>Activity History</span>
          </h2>
          <p className="text-xs text-muted-foreground">Audit recently accessed lecture sheets and local download logs</p>
        </div>
        
        {(recents.length > 0 || downloads.length > 0) && (
          <Button variant="ghost" onClick={clearHistory} className="text-destructive hover:bg-destructive/10 text-xs h-9 rounded-xl">
            <Trash className="h-4 w-4 mr-1.5" />
            Clear Logs
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Recently Viewed */}
        <div className="lg:col-span-1">
          <Card className="h-full flex flex-col justify-between">
            <CardHeader className="pb-3 border-b border-border/40">
              <CardTitle className="text-sm font-bold flex items-center space-x-2">
                <Eye className="h-4 w-4 text-primary" />
                <span>Recently Viewed</span>
              </CardTitle>
              <CardDescription className="text-[10px]">Top 10 recently accessed materials</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 p-0 overflow-y-auto max-h-[450px]">
              {recents.length > 0 ? (
                <div className="divide-y divide-border/40">
                  {recents.slice(0, 10).map((item: any, idx: number) => (
                    <div key={`${item.id}-${idx}`} className="p-4 flex justify-between items-center hover:bg-muted/5 transition-colors gap-3">
                      <div className="min-w-0 flex-1">
                        <p className="font-semibold text-xs text-foreground truncate">{item.title}</p>
                        <p className="text-[10px] text-muted-foreground truncate mt-0.5">{typeof item.subject === 'object' ? item.subject.name : item.subject}</p>
                      </div>
                      <Badge variant="outline" className="capitalize shrink-0">{item.type}</Badge>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-16 text-center text-xs text-muted-foreground/80 space-y-2 max-w-xs mx-auto">
                  <Info className="h-8 w-8 text-muted-foreground/30 mx-auto" />
                  <p>No recent activity has been logged yet.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Download History Table */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader className="pb-3 border-b border-border/40">
              <CardTitle className="text-sm font-bold flex items-center space-x-2">
                <Download className="h-4 w-4 text-primary" />
                <span>Download History Log</span>
              </CardTitle>
              <CardDescription className="text-[10px]">Record of document templates downloaded locally</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              {downloads.length > 0 ? (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>File Name</TableHead>
                      <TableHead>Subject</TableHead>
                      <TableHead>Format</TableHead>
                      <TableHead>Download Time</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {downloads.slice(0, 15).map((item: any, idx: number) => (
                      <TableRow key={`${item.id}-${idx}`}>
                        <TableCell className="font-bold text-foreground max-w-[200px] truncate">{item.title}</TableCell>
                        <TableCell className="text-xs">{typeof item.subject === 'object' ? item.subject.name : item.subject}</TableCell>
                        <TableCell>
                          <Badge variant="secondary">{item.fileType}</Badge>
                        </TableCell>
                        <TableCell className="text-xs text-muted-foreground/80">
                          {new Date(item.downloadDate).toLocaleDateString()} at {new Date(item.downloadDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              ) : (
                <div className="py-20 text-center text-xs text-muted-foreground/80 space-y-2 border border-dashed border-border/80 rounded-2xl max-w-sm mx-auto my-6">
                  <Download className="h-8 w-8 text-muted-foreground/30 mx-auto" />
                  <p>No downloaded materials logged.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};
export default HistoryPage;
