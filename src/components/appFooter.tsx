import { Footer } from 'antd/es/layout/layout'
import { Flex, Typography, Space, Row, Col, Button } from 'antd'
import { FacebookOutlined, InstagramOutlined, TwitterOutlined, LinkedinFilled } from '@ant-design/icons';

const { Title } = Typography;

export const AppFooter = () => {
  return (
    <div style={{height: '300px'}}>
        <Row style={{marginTop: '20px', height: '100%'}}>
          <Col 
            xs={{span: 24}}
            sm={{span: 24}}
            md={{span: 24}}
            lg={{span: 24}}
            xl={{span: 12}}
            xxl={{span: 12}}
          >
            <Flex justify='center' align='center' style={{height: '100%'}}>
              <Space direction='vertical'>
                <img
                  src="./blue-ocean-logo.png"
                  alt="blue-ocean"
                  width={300}
                />
              </Space>
            </Flex>
          </Col>
          <Col 
            xs={{span: 24}}
            sm={{span: 24}}
            md={{span: 24}}
            lg={{span: 24}}
            xl={{span: 12}}
            xxl={{span: 12}}
          >
            <Flex justify='center' align='center' style={{height: '100%'}}>
                <Space direction='vertical'>
                  <Flex justify='center' align='center'>
                    <Title level={5}>Socials</Title>
                  </Flex>
                  <Space>
                    <Button type='text'>
                      <FacebookOutlined style={{fontSize: 30}}/>
                    </Button>
                    <Button type='text'>
                      <InstagramOutlined style={{fontSize: 30}}/>
                    </Button>
                    <Button type='text'>
                      <TwitterOutlined style={{fontSize: 30}}/>
                    </Button>
                    <Button type='text'>
                      <LinkedinFilled style={{fontSize: 30}}/>
                    </Button>
                  </Space>
                </Space>
            </Flex>
          </Col>
        </Row>
        <Footer style={{ textAlign: 'center', marginTop: '30px' }}>
            Blue Ocean Garments and Safety Supply Inc ©{new Date().getFullYear()}
        </Footer>
    </div>
  )
}
