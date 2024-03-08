import { Footer } from 'antd/es/layout/layout'
import { Flex, Typography, Space } from 'antd'

const { Title, Text } = Typography
export const AppFooter = () => {
  return (
    <>
        <Flex align='flex-start' justify='space-evenly' style={{marginTop: '20px'}}>
          
          <div>
            <Space direction='vertical'>
              <img
                src="./blue-ocean-logo.png"
                alt="blue-ocean"
                width={300}
              />
              <Text strong>Blue Ocean Garments & Safety Supply Inc</Text>
              <Text>All Rights Reserved ©</Text>
            </Space>
          </div>

          <div>
            <Space direction='vertical'>
              <Title level={5}>About</Title>
              <Text>How it works</Text>
              <Text>Featured</Text>
              <Text>Partnership</Text>
              <Text>Business Relation</Text>
            </Space>
          </div>

          <div>
            <Space direction='vertical'>
              <Title level={5}>Company</Title>
              <Text>Events</Text>
              <Text>Blogs</Text>
              <Text>Podcast</Text>
              <Text>Invite a friend</Text>
              <Title level={5}>Socials</Title>
              <Text>Facebook</Text>
              <Text>Instagram</Text>
              <Text>Twitter</Text>
              <Text>Linkedin</Text>
            </Space>
          </div>

        </Flex>
        <Footer style={{ textAlign: 'center', marginTop: '30px' }}>
            Blue Ocean Garments and Safety Supply Inc ©{new Date().getFullYear()}
        </Footer>
    </>
  )
}
