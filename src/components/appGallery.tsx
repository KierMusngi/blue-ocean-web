import { Row, Col, Card, Flex, Image } from 'antd'
import { ImageGallery } from './imageGallery';

export const AppGallery = () => {
    const items = [
        {
            title: 'Cover Alls',
            images: [
                './cover-alls.png',
            ],
            materials:[
                '100% Cotton',
                'Polycotton',
                'Brushed Twill'
            ]
        },
        {
            title: "Officer's Uniform",
            images: [
                './officers-uniform.png',
                './officers-uniform-brown.png',
            ],
            materials:[
                'Tetoron',
                'Swiss Cotton',
                'Clothman',
                'Brushed Twill',
                'Peach Twill',
                'Wrinkle-free',
                'Gabardin'
            ]
        },
        {
            title: "Officer's Pants",
            images: [
                './officers-pants.png',
                './officers-pants-brown.png',
            ],
            materials:[
                'Ruttenburg',
                'Brushed Twill',
                'Peach Twill',
                'Wrinkle-free',
                'Gabardin'
            ]
        },
        {
            title: "Cook Polo",
            images: [
                './cook-polo.png'
            ],
            materials:[
                'Brushed Twill',
                'Peach Twill',
                'Wrinkle-free',
                'Gabardin'
            ]
        },
        {
            title: "Checkered Pants",
            images: [
                './checkered-pants.png'
            ],
            materials:[
                'Brushed Twill',
                'Peach Twill',
                'Wrinkle-free',
                'Gabardin'
            ]
        },
        {
            title: "Winter Jacket / Parka Jacket",
            images: [
                './winter-jacket-parka.png'
            ],
            materials:[
                'Brushed Twill',
                'Peach Twill',
                'Wrinkle-free',
                'Gabardin'
            ]
        },
        {
            title: "Work Pants",
            images: [
                './work-pants.png'
            ],
            materials:[
                '100% Cotton',
            ]
        },
        {
            title: "Safety Goggles",
            images: [
                './safety-goggles.png'
            ],
            materials:[]
        },
        {
            title: "Knitted Gloves",
            images: [
                './knitted-gloves.png'
            ],
            materials:[]
        },
        {
            title: "Leather Gloves",
            images: [
                './leather-gloves.png'
            ],
            materials:[]
        },
        {
            title: "Hard Hat",
            images: [
                './hard-hat.png'
            ],
            materials:[]
        },
        {
            title: "Safety Shoes (Low Cut)",
            images: [
                './safety-shoes-low.png'
            ],
            materials:[]
        },
        {
            title: "Safety Shoes (High Cut)",
            images: [
                './safety-shoes-high.png'
            ],
            materials:[]
        },
        {
            title: "Shoulder Board",
            images: [
                './shoulder-board.png'
            ],
            materials:[]
        },
        {
            title: "Reflectorized Safety Vest",
            images: [
                './safety-vest.png'
            ],
            materials:[]
        },
        {
            title: "Apron",
            images: [
                './apron.png'
            ],
            materials:[]
        },
        {
            title: "Chef's Hat",
            images: [
                './chefs-hat.png'
            ],
            materials:[]
        },
    ];

    return (
        <>
            <div style={{height: '200px'}}>
                <Flex justify='center' align='center' style={{height: '100%'}}>
                    <h1>Gallery</h1>
                </Flex>
            </div>
            <div style={{padding: '0px 150px'}}>
                <Row justify={'center'} align={'middle'} gutter={[16, 16]} style={{height: '100%'}}>
                    {items.map((item) => (
                        <Col 
                            xs={{span: 24}}
                            sm={{span: 24}}
                            md={{span: 24}}
                            lg={{span: 24}}
                            xl={{span: 12}}
                            xxl={{span: 12}}
                        >
                            <Card hoverable>
                                <Row style={{height: '100%'}}>
                                    <Col span={12}>
                                        <ImageGallery
                                            images={item.images}
                                        />
                                    </Col>
                                    <Col span={12}>
                                        <Flex justify='center' align='center'>
                                            <h1>{item.title}</h1>    
                                        </Flex>
                                        <p>Materials</p>
                                        {item.materials.map((material) => (
                                            <ul>{material}</ul>
                                        ))}
                                        <p>Colors</p>
                                    </Col>
                                </Row>
                            </Card>
                        </Col>
                    ))}
                </Row>
            </div>
        </>
    )
}
