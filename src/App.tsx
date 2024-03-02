import React from 'react';
import { Layout, Menu, Card, Col, Row, theme } from 'antd';
import WaveBanner from './components/wave-banner';

const { Meta } = Card;
const { Header, Content, Footer } = Layout;

const items = [
  {
    key: 'home',
    label: 'Blue Ocean Garments and Safety Supply Inc',
  },
  {
    key: 'gallery',
    label: 'Gallery',
  },
  {
    key: 'about-us',
    label: 'About Us',
  },
];

const App: React.FC = () => {
  const {
    token: { colorBgContainer },
  } = theme.useToken();

  return (
    <Layout>
      <Header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 1,
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          background: '#ffff',
        }}
      >
        <Menu
          mode="horizontal"
          defaultSelectedKeys={['2']}
          items={items}
          style={{ flex: 1, minWidth: 0 }}
        />
      </Header>
      <Content style={{ padding: '0', background: 'radial-gradient(at left top, #2767C1, #170C6D)', height: '700px'}}>
          <WaveBanner />
      </Content>
      <Content style={{ padding: '0' }} className='centered-content'>
        
        <div
          style={{
            padding: 24,
            height: '100%',
            background: colorBgContainer,
          }}
          className='inner-content'
        >
          <Row gutter={16}>
            <Col span={8}>
              <Card
                hoverable
                style={{ width: 400 }}
                cover={<img alt="example" src="https://os.alipayobjects.com/rmsportal/QBnOOoLaAfKPirc.png" />}
              >
                <Meta title="Europe Street beat" description="www.instagram.com" />
              </Card>
            </Col>
            <Col span={8}>
              <Card
                hoverable
                style={{ width: 400 }}
                cover={<img alt="example" src="https://os.alipayobjects.com/rmsportal/QBnOOoLaAfKPirc.png" />}
              >
                <Meta title="Europe Street beat" description="www.instagram.com" />
              </Card>
            </Col>
            <Col span={8}>
              <Card
                hoverable
                style={{ width: 400 }}
                cover={<img alt="example" src="https://os.alipayobjects.com/rmsportal/QBnOOoLaAfKPirc.png" />}
              >
                <Meta title="Europe Street beat" description="www.instagram.com" />
              </Card>
            </Col>
          </Row>
          <br />
          <Row gutter={16}>
            <Col span={8}>
              <Card
                hoverable
                style={{ width: 400 }}
                cover={<img alt="example" src="https://os.alipayobjects.com/rmsportal/QBnOOoLaAfKPirc.png" />}
              >
                <Meta title="Europe Street beat" description="www.instagram.com" />
              </Card>
            </Col>
            <Col span={8}>
              <Card
                hoverable
                style={{ width: 400 }}
                cover={<img alt="example" src="https://os.alipayobjects.com/rmsportal/QBnOOoLaAfKPirc.png" />}
              >
                <Meta title="Europe Street beat" description="www.instagram.com" />
              </Card>
            </Col>
            <Col span={8}>
              <Card
                hoverable
                style={{ width: 400 }}
                cover={<img alt="example" src="https://os.alipayobjects.com/rmsportal/QBnOOoLaAfKPirc.png" />}
              >
                <Meta title="Europe Street beat" description="www.instagram.com" />
              </Card>
            </Col>
          </Row>
        </div>
      </Content>
      <Footer style={{ textAlign: 'center', marginTop: 'auto'}}>
        Blue Ocean Garments and Safety Supply Inc ©{new Date().getFullYear()}
      </Footer>
    </Layout>
  );
};

export default App;