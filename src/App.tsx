import React from 'react';
import { Layout, Menu, Card, Col, Row, Image, theme } from 'antd';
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
      <Content style={{ padding: '0', background: '#EEEDEB', height: '550px'}}>
          <WaveBanner />
      </Content>
      <Content style={{ padding: '0' }} className='centered-content'>
        <div
          style={{
            padding: 24,
            height: '100%',
            background: colorBgContainer,
            paddingLeft: '170px'
          }}
          className='inner-content'
        >
          <div className='inner-content flex'>
            <h1>Cover all</h1>
          </div>
          <Row gutter={16}>
            <Col span={8}>
              <Card
                hoverable
                style={{ width: 400 }}
                cover={<img alt="example" src="https://i.ebayimg.com/images/g/a8IAAOSwqbFihhEa/s-l1200.jpg" />}
              >
                <Meta title="Cover all" description="www.instagram.com" />
              </Card>
            </Col>
            <Col span={8}>
              <Card
                hoverable
                style={{ width: 400 }}
                cover={<img alt="example" src="https://st4.depositphotos.com/16122460/24085/i/450/depositphotos_240852354-stock-photo-protective-workwear-white-background-safety.jpg" />}
              >
                <Meta title="Safety equiments" description="www.instagram.com" />
              </Card>
            </Col>
            <Col span={8}>
              <Card
                hoverable
                style={{ width: 400 }}
                cover={<img alt="example" src="https://i.pinimg.com/736x/43/7e/80/437e8059dfa8e4bcc9b745c3b191ce43.jpg" />}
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