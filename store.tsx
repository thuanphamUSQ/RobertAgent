import React, { createContext, useContext, useState, useEffect } from 'react';
import { StoreContextType, StoreState, SiteConfig, Tool, Booking } from './types';
import { INITIAL_STATE } from './constants';

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<StoreState>(() => {
    // Persist to local storage to simulate database persistence across reloads
    const saved = localStorage.getItem('tech_toolbox_db');
    return saved ? JSON.parse(saved) : INITIAL_STATE;
  });

  useEffect(() => {
    localStorage.setItem('tech_toolbox_db', JSON.stringify(state));
  }, [state]);

  const login = (password: string) => {
    if (password === 'admin123') {
      setState(prev => ({ ...prev, isAuthenticated: true, userRole: 'admin' }));
      return true;
    }
    return false;
  };

  const logout = () => {
    setState(prev => ({ ...prev, isAuthenticated: false, userRole: 'guest' }));
  };

  const updateConfig = (config: Partial<SiteConfig>) => {
    setState(prev => ({
      ...prev,
      config: { ...prev.config, ...config }
    }));
  };

  const addTool = (tool: Tool) => {
    setState(prev => ({ ...prev, tools: [...prev.tools, tool] }));
  };

  const updateTool = (id: string, tool: Partial<Tool>) => {
    setState(prev => ({
      ...prev,
      tools: prev.tools.map(t => t.id === id ? { ...t, ...tool } : t)
    }));
  };

  const deleteTool = (id: string) => {
    setState(prev => ({
      ...prev,
      tools: prev.tools.filter(t => t.id !== id)
    }));
  };

  const addBooking = (booking: Booking) => {
    setState(prev => ({ ...prev, bookings: [...prev.bookings, booking] }));
  };

  const updateBookingStatus = (id: string, status: Booking['status']) => {
    setState(prev => ({
      ...prev,
      bookings: prev.bookings.map(b => b.id === id ? { ...b, status } : b)
    }));
  };

  return (
    <StoreContext.Provider value={{
      ...state,
      login,
      logout,
      updateConfig,
      addTool,
      updateTool,
      deleteTool,
      addBooking,
      updateBookingStatus
    }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};
