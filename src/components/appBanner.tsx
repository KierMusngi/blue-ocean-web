import { Row, Col, Space, Flex, Button, Image } from "antd"

export const AppBanner = () => {
  return (
    <>
        <div 
            style={{
                height: '800px',
                width: '100%',
                backgroundImage: 'url("./ocean-update.png")',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                color: 'white'
            }}
        >
            <Row justify={'center'} align={'middle'} style={{height: '100%'}}>
                <Image
                    src="./blue-ocean-logo.png"
                    width={1000}
                />
            </Row>
            {/* <Row justify={'end'} style={{height: '50%'}}>
                <Col
                    xs={{span: 24}}
                    sm={{span: 24}}
                    md={{span: 24}}
                    lg={{span: 24}}
                    xl={{span: 24}}
                    xxl={{span: 24}}
                >
                    <Flex justify="center" align="center" style={{height: '100%'}}>
                        <Space direction="vertical" size={'small'}>
                            <h1 style={{fontSize: 70}}>We are committed</h1>
                            <h1 style={{fontSize: 50}}>to your safety</h1>
                            <Button type='primary' style={{marginTop: 30}}>Talk to us</Button>
                        </Space>
                    </Flex>
                </Col>
            </Row> */}
        </div>
    </>
  )
}
