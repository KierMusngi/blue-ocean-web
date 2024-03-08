import React from 'react';
import Banner from './components/banner';
import { Gallery } from './components/gallery';
import { Slogan } from './components/slogan';
const App: React.FC = () => {
  return (
    <>
      <Banner />
      <Slogan />
      <Gallery />
    </>
  );
};

export default App;
