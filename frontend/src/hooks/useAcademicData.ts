import { useQuery } from '@tanstack/react-query';
import api from '../services/api';

// Realistic mock academic resources database
const defaultMockNotes = [
  { id: "note-1", title: "Data Structures - Complete Notes", subject: "Data Structures & Algorithms", subjectCode: "CS301", semester: 6, uploadedBy: "Dr. R. K. Sen", uploadDate: "2026-06-01", downloads: 142, description: "Detailed handwritten notes covering Arrays, Linked Lists, Trees, Graphs, and Sorting Algorithms.", fileUrl: "#", fileType: "PDF" },
  { id: "note-2", title: "Computer Networks Lecture Slides", subject: "Computer Networks", subjectCode: "CS302", semester: 6, uploadedBy: "Prof. S. Dutta", uploadDate: "2026-06-15", downloads: 98, description: "Lecture slides covering OSI Model, TCP/IP Suite, routing algorithms, and socket programming.", fileUrl: "#", fileType: "PPTX" },
  { id: "note-3", title: "DBMS Transaction Management Guide", subject: "Database Management Systems", subjectCode: "CS303", semester: 6, uploadedBy: "Prof. P. Sharma", uploadDate: "2026-06-18", downloads: 74, description: "Study guide focusing on ACID properties, concurrency control protocols, and locking mechanisms.", fileUrl: "#", fileType: "PDF" },
  { id: "note-4", title: "Theory of Computation - Simplification Guidelines", subject: "Theory of Computation", subjectCode: "CS304", semester: 6, uploadedBy: "Dr. Vinay Kumar", uploadDate: "2026-06-20", downloads: 55, description: "Quick revision notes on DFA/NFA simplification and Chomsky hierarchy.", fileUrl: "#", fileType: "PDF" },
];

const defaultMockPYQs = [
  { id: "pyq-1", subject: "Data Structures & Algorithms", subjectCode: "CS301", semester: 6, year: 2025, examType: "MID_SEMESTER", faculty: "Dr. R. K. Sen", downloads: 210, fileType: "PDF" },
  { id: "pyq-2", subject: "Computer Networks", subjectCode: "CS302", semester: 6, year: 2025, examType: "END_SEMESTER", faculty: "Prof. S. Dutta", downloads: 185, fileType: "PDF" },
  { id: "pyq-3", subject: "Database Management Systems", subjectCode: "CS303", semester: 6, year: 2024, examType: "END_SEMESTER", faculty: "Prof. P. Sharma", downloads: 120, fileType: "PDF" },
  { id: "pyq-4", subject: "Theory of Computation", subjectCode: "CS304", semester: 6, year: 2024, examType: "MID_SEMESTER", faculty: "Dr. Vinay Kumar", downloads: 88, fileType: "PDF" },
];

const defaultMockStudyMaterials = [
  { id: "mat-1", title: "Introduction to OSI Model", category: "Video Link", subject: "Computer Networks", subjectCode: "CS302", semester: 6, fileUrl: "https://www.youtube.com/watch?v=vv4y_uOneC0", fileType: "Video", downloads: 300, uploadedBy: "Prof. S. Dutta", uploadDate: "2026-06-02" },
  { id: "mat-2", title: "Complete Database Systems Textbook", category: "Textbook", subject: "Database Management Systems", subjectCode: "CS303", semester: 6, fileUrl: "#", fileType: "PDF", downloads: 240, uploadedBy: "Prof. P. Sharma", uploadDate: "2026-05-14" },
  { id: "mat-3", title: "Algorithms Design Manual Code Examples", category: "Code Reference", subject: "Data Structures & Algorithms", subjectCode: "CS301", semester: 6, fileUrl: "#", fileType: "ZIP", downloads: 155, uploadedBy: "Dr. R. K. Sen", uploadDate: "2026-06-08" },
];

// Helper functions for localStorage tracking
export const trackDownload = (item: { id: string; title: string; subject: string; fileType: string }) => {
  const history = JSON.parse(localStorage.getItem('downloadHistory') || '[]');
  const exists = history.some((h: any) => h.id === item.id && h.downloadDate.split('T')[0] === new Date().toISOString().split('T')[0]);
  if (!exists) {
    history.unshift({
      ...item,
      downloadDate: new Date().toISOString()
    });
    localStorage.setItem('downloadHistory', JSON.stringify(history));
  }
};

export const toggleLocalBookmark = (item: { id: string; title: string; subject: string; fileType: string; type: 'note' | 'pyq' | 'material' }) => {
  const bookmarks = JSON.parse(localStorage.getItem('bookmarks') || '[]');
  const index = bookmarks.findIndex((b: any) => b.id === item.id && b.type === item.type);
  
  if (index >= 0) {
    bookmarks.splice(index, 1);
    localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
    return false; // Removed
  } else {
    bookmarks.unshift({
      ...item,
      bookmarkedAt: new Date().toISOString()
    });
    localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
    return true; // Added
  }
};

export const isLocalBookmarked = (id: string, type: 'note' | 'pyq' | 'material') => {
  const bookmarks = JSON.parse(localStorage.getItem('bookmarks') || '[]');
  return bookmarks.some((b: any) => b.id === id && b.type === type);
};

export const trackRecentView = (item: { id: string; title: string; subject: string; fileType: string; type: 'note' | 'pyq' | 'material' }) => {
  const recents = JSON.parse(localStorage.getItem('recentlyViewed') || '[]');
  // Filter out duplicate
  const filtered = recents.filter((r: any) => !(r.id === item.id && r.type === item.type));
  filtered.unshift({
    ...item,
    viewedAt: new Date().toISOString()
  });
  // Cap at 10 items
  localStorage.setItem('recentlyViewed', JSON.stringify(filtered.slice(0, 10)));
};

export const useNotesList = (filters?: { semesterId?: string; semester?: number; subjectId?: string; subject?: string; search?: string; sort?: string }) => {
  return useQuery({
    queryKey: ['notes', filters],
    queryFn: async () => {
      try {
        const response = await api.get('/notes', { params: filters });
        const data = response.data.data;
        const notes = Array.isArray(data) ? data : (data?.notes || []);
        return notes.map((note: any) => ({
          id: note.id,
          title: note.title,
          description: note.description,
          subject: note.subject?.name || note.subject || '',
          subjectCode: note.subject?.code || note.subjectCode || '',
          semester: note.semester?.name || note.semester || '',
          uploadedBy: note.uploadedBy ? (typeof note.uploadedBy === 'object' ? `${note.uploadedBy.firstName} ${note.uploadedBy.lastName}` : note.uploadedBy) : 'Uploader',
          uploadDate: note.createdAt ? new Date(note.createdAt).toLocaleDateString() : note.uploadDate || '',
          downloads: note.downloads || 0,
          fileUrl: note.fileUrl,
          fileType: note.fileType,
          fileSize: note.fileSize || 1850000,
        }));
      } catch (err: any) {
        if (err.message === 'Network Error' || err.code === 'ERR_NETWORK') {
          console.warn('Notes offline: falling back to mock notes.');
          
          let list = [...defaultMockNotes];
          if (filters?.semester) {
            list = list.filter(n => n.semester === Number(filters.semester));
          }
          if (filters?.subject) {
            list = list.filter(n => n.subject.toLowerCase().includes(filters.subject!.toLowerCase()));
          }
          if (filters?.search) {
            list = list.filter(n => n.title.toLowerCase().includes(filters.search!.toLowerCase()) || n.description.toLowerCase().includes(filters.search!.toLowerCase()));
          }
          if (filters?.sort) {
            if (filters.sort === 'downloads') {
              list.sort((a, b) => b.downloads - a.downloads);
            } else if (filters.sort === 'alphabetical') {
              list.sort((a, b) => a.title.localeCompare(b.title));
            } else {
              list.sort((a, b) => b.uploadDate.localeCompare(a.uploadDate));
            }
          }
          return list.map(n => ({ ...n, fileSize: 1850000 }));
        }
        throw err;
      }
    }
  });
};

export const usePYQsList = (filters?: { semesterId?: string; semester?: number; subjectId?: string; subject?: string; search?: string; examType?: string }) => {
  return useQuery({
    queryKey: ['pyqs', filters],
    queryFn: async () => {
      try {
        const response = await api.get('/pyqs', { params: filters });
        const data = response.data.data;
        const pyqs = Array.isArray(data) ? data : (data?.pyqs || []);
        return pyqs.map((pyq: any) => ({
          id: pyq.id,
          title: pyq.title,
          subject: pyq.subject?.name || pyq.subject || '',
          subjectCode: pyq.subject?.code || pyq.subjectCode || '',
          semester: pyq.semester?.name || pyq.semester || '',
          year: pyq.year,
          examType: pyq.examType || '',
          faculty: pyq.faculty || (pyq.uploadedBy ? (typeof pyq.uploadedBy === 'object' ? `Dr. ${pyq.uploadedBy.firstName} ${pyq.uploadedBy.lastName}` : pyq.uploadedBy) : 'Uploader'),
          downloads: pyq.downloads || 0,
          fileUrl: pyq.fileUrl,
          fileType: pyq.fileType || 'PDF',
          fileSize: 1450000,
          uploadDate: pyq.createdAt ? new Date(pyq.createdAt).toLocaleDateString() : '',
        }));
      } catch (err: any) {
        if (err.message === 'Network Error' || err.code === 'ERR_NETWORK') {
          console.warn('PYQs offline: falling back to mock PYQs.');
          let list = [...defaultMockPYQs];
          if (filters?.semester) {
            list = list.filter(p => p.semester === Number(filters.semester));
          }
          if (filters?.subject) {
            list = list.filter(p => p.subject.toLowerCase().includes(filters.subject!.toLowerCase()));
          }
          if (filters?.search) {
            list = list.filter(p => p.subject.toLowerCase().includes(filters.search!.toLowerCase()));
          }
          if (filters?.examType) {
            list = list.filter(p => p.examType === filters.examType);
          }
          return list.map(p => ({ ...p, fileSize: 1450000, uploadDate: '2026-06-10' }));
        }
        throw err;
      }
    }
  });
};

export const useStudyMaterialsList = (filters?: { semesterId?: string; semester?: number; subjectId?: string; subject?: string; search?: string; category?: string }) => {
  return useQuery({
    queryKey: ['materials', filters],
    queryFn: async () => {
      try {
        const response = await api.get('/study-materials', { params: filters });
        const data = response.data.data;
        const materials = Array.isArray(data) ? data : (data?.materials || data?.studyMaterials || []);
        return materials.map((mat: any) => ({
          id: mat.id,
          title: mat.title,
          description: mat.description,
          category: mat.category || '',
          subject: mat.subject?.name || mat.subject || '',
          subjectCode: mat.subject?.code || mat.subjectCode || '',
          semester: mat.semester?.name || mat.semester || '',
          fileUrl: mat.fileUrl,
          fileSize: mat.fileSize || 0,
          fileType: mat.fileType || (mat.category === 'VIDEO_TUTORIALS' ? 'Video' : mat.category === 'CODE_REFERENCE' ? 'ZIP' : 'PDF'),
          downloads: mat.downloads || 0,
          uploadedBy: mat.uploadedBy ? (typeof mat.uploadedBy === 'object' ? `${mat.uploadedBy.firstName} ${mat.uploadedBy.lastName}` : mat.uploadedBy) : 'Uploader',
          uploadDate: mat.createdAt ? new Date(mat.createdAt).toLocaleDateString() : mat.uploadDate || '',
        }));
      } catch (err: any) {
        if (err.message === 'Network Error' || err.code === 'ERR_NETWORK') {
          console.warn('Study Materials offline: falling back to mock study materials.');
          let list = [...defaultMockStudyMaterials];
          if (filters?.semester) {
            list = list.filter(m => m.semester === Number(filters.semester));
          }
          if (filters?.subject) {
            list = list.filter(m => m.subject.toLowerCase().includes(filters.subject!.toLowerCase()));
          }
          if (filters?.search) {
            list = list.filter(m => m.title.toLowerCase().includes(filters.search!.toLowerCase()));
          }
          if (filters?.category) {
            list = list.filter(m => m.category.toLowerCase().includes(filters.category!.toLowerCase()));
          }
          return list;
        }
        throw err;
      }
    }
  });
};

export const useSemestersList = () => {
  return useQuery({
    queryKey: ['semesters'],
    queryFn: async () => {
      try {
        const response = await api.get('/semesters');
        const data = response.data.data;
        return Array.isArray(data) ? data : (data?.semesters || data || []);
      } catch (err: any) {
        console.error('Failed to fetch semesters:', err);
        return [];
      }
    }
  });
};

export const useSubjectsBySemesterList = (semesterId?: string) => {
  return useQuery({
    queryKey: ['subjects-by-semester', semesterId],
    queryFn: async () => {
      if (!semesterId) return [];
      try {
        const response = await api.get(`/subjects/semester/${semesterId}`);
        const data = response.data.data;
        return Array.isArray(data) ? data : (data?.subjects || data || []);
      } catch (err: any) {
        console.error('Failed to fetch subjects by semester:', err);
        return [];
      }
    },
    enabled: !!semesterId,
  });
};
