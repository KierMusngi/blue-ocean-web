import { Row, Col, Card, Flex } from 'antd'

export const AppGallery = () => {
    const items = [
        'Item A',
        'Item B',
        'Item C',
    ];

    return (
        <>
            <div style={{height: '200px'}}>
                <Flex justify='center' align='center' style={{height: '100%'}}>
                    <h1>Gallery</h1>
                </Flex>
            </div>
            <div style={{padding: '0px 25px'}}>
                <Row justify={'center'} align={'middle'} gutter={[16, 16]}>
                    {items.map((item) => (
                        <Col 
                            xs={{span: 24}}
                            sm={{span: 24}}
                            md={{span: 24}}
                            lg={{span: 24}}
                            xl={{span: 12}}
                            xxl={{span: 12}}
                        >
                            <Card style={{height: 600}}>
                                <Flex justify='center' align='center' style={{height: '100%'}}>
                                    {item}
                                </Flex>
                            </Card>
                        </Col>
                    ))}
                </Row>
            </div>
        </>
    )
}
