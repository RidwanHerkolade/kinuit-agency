import { createContext, useContext, useState } from 'react';
import { siteContent } from '../data/content';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppContextProvider');
  }
  return context;
};

export const AppContextProvider = ({ children }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(prev => !prev);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const value = {
    content: siteContent,
    isMobileMenuOpen,
    toggleMobileMenu,
    closeMobileMenu,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
