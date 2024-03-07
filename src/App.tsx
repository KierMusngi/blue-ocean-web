import React from 'react';
import { Content } from 'antd/es/layout/layout';
import Banner from './components/banner';
import { Gallery } from './components/gallery';

const App: React.FC = () => {
  return (
    <>
      <Content style={{
          padding: '0',
          background:'#EEEDEB',
          height: '550px'
        }}
      >
        <Banner />
      </Content>
      <Gallery />
    </>
  );
};

export default App;
