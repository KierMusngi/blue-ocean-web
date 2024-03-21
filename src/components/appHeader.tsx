import { Header } from 'antd/es/layout/layout';
import { Button, Row, Col, Flex, Space } from 'antd';
import { AppHeaderMobile } from './appHeaderMobile';

interface AppHeaderProps {
    isMobile: boolean
};

export const AppHeader = (props: AppHeaderProps) => {
    const {
        isMobile
    } = props;


    const headerStyle: React.CSSProperties = {
        textAlign: 'center',
        paddingInline: 48,
        lineHeight: '64px',
        backgroundColor: '#fff',
        height: '100px',
    };
    return (
        <>
            <Header style={headerStyle}>
                {isMobile ? (
                    <AppHeaderMobile />
                ):(
                    <Row justify={'start'} style={{height: '100%'}}>
                        <Col span={8}>
                            <Flex justify='center' align='center' style={{height: '100%'}}>
                                <img
                                    src="./blue-ocean-icon-logo.png"
                                    alt="blue-ocean"
                                    width={50}
                                />
                            </Flex>
                        </Col>
                        <Col span={8}>
                            <Flex justify='center' align='center' style={{height: '100%'}}>
                                <Space size={'large'}>
                                    <Button type='text'>
                                        Home
                                    </Button>
                                    <Button type='text'>
                                        Gallery
                                    </Button>
                                    <Button type='text'>
                                        About Us
                                    </Button>
                                </Space>
                            </Flex>
                        </Col>
                    </Row>
                )}
            </Header>
        </>
    )
}
