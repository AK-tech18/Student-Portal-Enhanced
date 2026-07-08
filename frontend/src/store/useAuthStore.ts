import { create } from 'zustand';
import { authService } from '../services/auth.service';

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'STUDENT' | 'TEACHER' | 'ADMIN';
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  accessToken: string | null;
  isLoading: boolean;
  setLoading: (loading: boolean) => void;
  setAuth: (user: User, token: string) => void;
  login: (credentials: any) => Promise<void>;
  registerUser: (data: any) => Promise<void>;
  logout: () => Promise<void>;
  refreshSession: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')!) : null,
  isAuthenticated: !!localStorage.getItem('accessToken'),
  accessToken: localStorage.getItem('accessToken'),
  isLoading: false,

  setLoading: (loading) => set({ isLoading: loading }),

  setAuth: (user, token) => {
    localStorage.setItem('user', JSON.stringify(user));
    localStorage.setItem('accessToken', token);
    set({ user, accessToken: token, isAuthenticated: true });
  },

  login: async (credentials) => {
    set({ isLoading: true });
    try {
      const data = await authService.login(credentials);
      const { user, accessToken, refreshToken } = data;
      localStorage.setItem('refreshToken', refreshToken);
      get().setAuth(user, accessToken);
    } catch (err: any) {
      // Graceful Fallback if backend is offline
      if (err.message === 'Network Error' || err.code === 'ERR_NETWORK' || err.response?.status === 502) {
        console.warn('Backend server is offline. Falling back to Mock Demo Mode.');
        
        const mockUsers = JSON.parse(localStorage.getItem('mockUsers') || '[]');
        const foundUser = mockUsers.find((u: any) => u.email === credentials.email && u.password === credentials.password);
        
        if (foundUser) {
          if (credentials.role && foundUser.role !== credentials.role) {
            const actualRoleName = foundUser.role === 'TEACHER' 
              ? 'Faculty' 
              : foundUser.role === 'STUDENT' 
                ? 'Student' 
                : 'Admin';
            throw new Error(`This account belongs to the ${actualRoleName} portal.`);
          }
          const { password: _, ...userWithoutPassword } = foundUser;
          localStorage.setItem('refreshToken', 'mock-refresh-token-demo');
          get().setAuth(userWithoutPassword, 'mock-access-token-demo');
          return;
        } else if (credentials.email === 'aditya.kaushal@college.edu' && credentials.password === 'password123') {
          if (credentials.role && credentials.role !== 'STUDENT') {
            throw new Error('This account belongs to the Student portal.');
          }
          const defaultUser: User = {
            id: 'mock-student-id',
            email: 'aditya.kaushal@college.edu',
            firstName: 'Aditya',
            lastName: 'Kaushal',
            role: 'STUDENT'
          };
          localStorage.setItem('refreshToken', 'mock-refresh-token-demo');
          get().setAuth(defaultUser, 'mock-access-token-demo');
          return;
        } else if (credentials.email === 'dr.anjali.sharma@college.edu' && credentials.password === 'password123') {
          if (credentials.role && credentials.role !== 'TEACHER') {
            throw new Error('This account belongs to the Faculty portal.');
          }
          const defaultTeacher: User = {
            id: 'mock-teacher-id',
            email: 'dr.anjali.sharma@college.edu',
            firstName: 'Anjali',
            lastName: 'Sharma',
            role: 'TEACHER'
          };
          localStorage.setItem('refreshToken', 'mock-refresh-token-demo');
          get().setAuth(defaultTeacher, 'mock-access-token-demo');
          return;
        } else if (credentials.email === 'admin@college.edu' && credentials.password === 'password123') {
          if (credentials.role && credentials.role !== 'ADMIN') {
            throw new Error('This account belongs to the Admin portal.');
          }
          const defaultAdmin: User = {
            id: 'mock-admin-id',
            email: 'admin@college.edu',
            firstName: 'System',
            lastName: 'Administrator',
            role: 'ADMIN'
          };
          localStorage.setItem('refreshToken', 'mock-refresh-token-demo');
          get().setAuth(defaultAdmin, 'mock-access-token-demo');
          return;
        }
        throw new Error('Invalid email or password (offline demo check)');
      }
      throw err;
    } finally {
      set({ isLoading: false });
    }
  },

  registerUser: async (registerData) => {
    set({ isLoading: true });
    try {
      const data = await authService.register(registerData);
      const { user, accessToken, refreshToken } = data;
      localStorage.setItem('refreshToken', refreshToken);
      get().setAuth(user, accessToken);
    } catch (err: any) {
      if (err.message === 'Network Error' || err.code === 'ERR_NETWORK' || err.response?.status === 502) {
        console.warn('Backend server is offline. Falling back to Mock Demo Mode.');
        
        const mockUsers = JSON.parse(localStorage.getItem('mockUsers') || '[]');
        const exists = mockUsers.some((u: any) => u.email === registerData.email);
        if (exists) {
          throw new Error('Email is already registered');
        }

        const newUser = {
          id: `mock-uuid-${Date.now()}`,
          email: registerData.email,
          firstName: registerData.firstName,
          lastName: registerData.lastName,
          role: registerData.role || 'STUDENT',
          password: registerData.password
        };

        mockUsers.push(newUser);
        localStorage.setItem('mockUsers', JSON.stringify(mockUsers));

        const { password: _, ...userWithoutPassword } = newUser;
        localStorage.setItem('refreshToken', 'mock-refresh-token-demo');
        get().setAuth(userWithoutPassword, 'mock-access-token-demo');
        return;
      }
      throw err;
    } finally {
      set({ isLoading: false });
    }
  },

  logout: async () => {
    const refreshToken = localStorage.getItem('refreshToken');
    if (refreshToken && refreshToken !== 'mock-refresh-token-demo') {
      try {
        await authService.logout(refreshToken);
      } catch (err) {
        console.warn('Backend logout failed:', err);
      }
    }
    localStorage.removeItem('user');
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    set({ user: null, accessToken: null, isAuthenticated: false });
  },

  refreshSession: async () => {
    const refreshToken = localStorage.getItem('refreshToken');
    if (!refreshToken) return;
    if (refreshToken === 'mock-refresh-token-demo') {
      set({ accessToken: 'mock-access-token-demo-refreshed', isAuthenticated: true });
      return;
    }
    set({ isLoading: true });
    try {
      const data = await authService.refresh(refreshToken);
      const { accessToken: newAccessToken, refreshToken: newRefreshToken } = data;
      localStorage.setItem('refreshToken', newRefreshToken);
      localStorage.setItem('accessToken', newAccessToken);
      set({ accessToken: newAccessToken, isAuthenticated: true });
    } catch (err) {
      console.warn('Session refresh failed, logging out:', err);
      await get().logout();
    } finally {
      set({ isLoading: false });
    }
  },
}));
