import { useState } from 'react';
import { MenuOutlined } from '@ant-design/icons';
import { Button, Row, Col, Drawer, Space, Flex } from 'antd';


export const AppHeaderMobile = () => {
    const [open, setOpen] = useState(false);

    const showDrawer = () => {
        setOpen(true);
      };
    
    const onClose = () => {
      setOpen(false);
    };

    return (
        <>
            <Row justify={'start'} style={{height: '100%'}}>
                <Col span={8}>
                    <Flex justify='center' align='center' style={{height: '100%'}}>
                    <Button type="text" onClick={showDrawer}>
                    <MenuOutlined />
                    </Button>
                    </Flex>
                </Col>
                <Col span={8}>
                    <Flex justify='center' align='center' style={{height: '100%'}}>
                        <img
                            src="./blue-ocean-logo.png"
                            alt="blue-ocean"
                            width={200}
                        />
                    </Flex>
                </Col>
            </Row>
            <Drawer
                placement='left'
                closable={false}
                onClose={onClose}
                open={open}
            >
                <Space.Compact direction='vertical' block size='middle'>
                    <Button block>
                        Home
                    </Button>
                    <Button block>
                        Gallery
                    </Button>
                    <Button block>
                        About Us
                    </Button>
                </Space.Compact>
            </Drawer>
        </>
    )
}
