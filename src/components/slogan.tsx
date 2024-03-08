import { Flex, Typography, Space, Image, Row, Col } from "antd"

export const Slogan = () => {
  return (
    <div style={{marginTop: '100px', marginBottom: '100px', minWidth: '300px'}}>
        <Row justify={"center"} align={"middle"}>
            <Col
                xs={{span: 24}}
                sm={{span: 24}}
                md={{span: 24}}
                lg={{span: 24}}
                xl={{span: 24}}
                xxl={{span: 12}}
            >
                <Image
                    style={{ maxWidth: '90%', height: 'auto', display: "block", margin: "0 auto"}}
                    preview={false}
                    src="./safety.png"
                    alt="safety"
                />
            </Col>
            <Col
                xs={{span: 24}}
                sm={{span: 24}}
                md={{span: 24}}
                lg={{span: 24}}
                xl={{span: 24}}
                xxl={{span: 12}}
            >
                <Flex justify="center" align="center" style={{padding: 'auto 0'}}>
                    <Space direction='vertical' >
                        <Typography.Title level={1} style={{fontSize: 70, margin: 0}}>
                            We are commited
                        </Typography.Title>
                        <Typography.Title level={1} style={{fontSize: 70, margin: 0}}>
                            to your safety ✅
                        </Typography.Title>
                    </Space>
                </Flex>
            </Col>
        </Row>
    </div>
  )
}
