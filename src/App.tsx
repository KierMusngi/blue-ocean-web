import React from 'react';
import { useMediaQuery } from 'react-responsive';
import './App.css';

import { AppHeader } from './components/appHeader';
import { AppContent } from './components/appContent';
import { AppFooter } from './components/appFooter';

const App: React.FC = () => {
  const isMobile = useMediaQuery({ query: '(max-width: 992px)' });
  return (
    <>
      <AppHeader isMobile={isMobile} />
      <AppContent />
      <AppFooter />
    </>
  );
};

export default App;
