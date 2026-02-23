import { create } from 'zustand';
import { Driver } from '@/types';

interface AuthState {
  isAuthenticated: boolean;
  isOnboarded: boolean;
  driver: Driver | null;
  isLoading: boolean;
  login: (phone: string, password: string) => Promise<void>;
  verifyOtp: (code: string) => Promise<void>;
  setupProfile: (data: Partial<Driver>) => Promise<void>;
  logout: () => void;
  setOnboarded: () => void;
}

const mockDriver: Driver = {
  id: 'drv_001',
  name: 'Marcus Johnson',
  email: 'marcus.johnson@haulpro.com',
  phone: '+1 (555) 234-5678',
  avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
  licenseNumber: 'CDL-A-789456',
  vehicleType: 'Flatbed Truck',
  vehiclePlate: 'HP-4521-TX',
  vehicleCapacity: 12,
  rating: 4.87,
  totalDeliveries: 847,
  isActive: true,
  isOnline: true,
  createdAt: '2023-03-15T08:00:00Z',
};

export const useAuthStore = create<AuthState>((set) => ({
  isAuthenticated: false,
  isOnboarded: false,
  driver: null,
  isLoading: false,

  login: async (_phone: string, _password: string) => {
    set({ isLoading: true });
    await new Promise((res) => setTimeout(res, 1500));
    set({ isLoading: false });
  },

  verifyOtp: async (_code: string) => {
    set({ isLoading: true });
    await new Promise((res) => setTimeout(res, 1200));
    set({ isAuthenticated: true, driver: mockDriver, isLoading: false });
  },

  setupProfile: async (data: Partial<Driver>) => {
    set({ isLoading: true });
    await new Promise((res) => setTimeout(res, 1000));
    set((state) => ({
      driver: state.driver ? { ...state.driver, ...data } : mockDriver,
      isLoading: false,
    }));
  },

  logout: () => {
    set({ isAuthenticated: false, driver: null });
  },

  setOnboarded: () => {
    set({ isOnboarded: true });
  },
}));