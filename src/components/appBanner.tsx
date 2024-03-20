import { Row, Col, Space, Flex, Button } from "antd"

export const AppBanner = () => {
  return (
    <>
        <div 
            style={{
                height: '800px',
                width: '100%',
                backgroundImage: 'url("./ocean.png")',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
            }}
        >
            <Row justify={'end'} style={{height: '100%'}}>
                <Col
                    xs={{span: 24}}
                    sm={{span: 24}}
                    md={{span: 24}}
                    lg={{span: 24}}
                    xl={{span: 12}}
                    xxl={{span: 12}}
                >
                    <Flex justify="center" align="center" style={{height: '100%'}}>
                        <Space direction="vertical" size={'small'}>
                            <h1 style={{fontSize: 50}}>We are commited</h1>
                            <h1 style={{fontSize: 35}}>to your safety</h1>
                            <Button type='primary' style={{marginTop: 30}}>Talk to us</Button>
                        </Space>
                    </Flex>
                </Col>
            </Row>
        </div>
    </>
  )
}
