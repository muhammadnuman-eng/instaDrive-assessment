import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react';
import { mockDeliveries } from '../data/mockDeliveries';
import { DeliveryItem, UserProfile } from '../types/app';

type DriverLocation = { latitude: number; longitude: number };

type AppStateContextType = {
  user: UserProfile | null;
  deliveries: DeliveryItem[];
  currentLocation: DriverLocation;
  pendingOtp: string | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  requestOtp: (phoneNumber: string) => Promise<void>;
  verifyOtp: (otp: string) => Promise<boolean>;
  markDelivered: (deliveryId: string) => void;
};

const defaultLocation = { latitude: 31.5204, longitude: 74.3587 };

const AppStateContext = createContext<AppStateContextType | undefined>(undefined);

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [deliveries, setDeliveries] = useState<DeliveryItem[]>(mockDeliveries);
  const [pendingOtp, setPendingOtp] = useState<string | null>(null);

  const login = useCallback(async (email: string, password: string) => {
    if (!email || !password) {
      throw new Error('Email and password are required.');
    }
    setUser({ email, phoneVerified: false });
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setPendingOtp(null);
    setDeliveries(mockDeliveries);
  }, []);

  const requestOtp = useCallback(async (phoneNumber: string) => {
    if (!phoneNumber || phoneNumber.length < 10) {
      throw new Error('Enter a valid phone number.');
    }
    const generatedOtp = '123456';
    setPendingOtp(generatedOtp);
    setUser(prev => (prev ? { ...prev, phoneNumber } : prev));
  }, []);

  const verifyOtp = useCallback(
    async (otp: string) => {
      const isValid = otp === pendingOtp;
      if (isValid) {
        setUser(prev => (prev ? { ...prev, phoneVerified: true } : prev));
        setPendingOtp(null);
      }
      return isValid;
    },
    [pendingOtp],
  );

  const markDelivered = useCallback((deliveryId: string) => {
    setDeliveries(prev =>
      prev.map(item =>
        item.id === deliveryId ? { ...item, status: 'delivered' } : item,
      ),
    );
  }, []);

  const value = useMemo(
    () => ({
      user,
      deliveries,
      currentLocation: defaultLocation,
      pendingOtp,
      login,
      logout,
      requestOtp,
      verifyOtp,
      markDelivered,
    }),
    [
      user,
      deliveries,
      pendingOtp,
      login,
      logout,
      requestOtp,
      verifyOtp,
      markDelivered,
    ],
  );

  return (
    <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>
  );
}

export const useAppState = () => {
  const context = useContext(AppStateContext);
  if (!context) {
    throw new Error('useAppState must be used within AppStateProvider');
  }
  return context;
};

