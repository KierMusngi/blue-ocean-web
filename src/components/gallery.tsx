import React from 'react'
import Card from 'antd/es/card/Card'
import { Flex, Space, Typography } from 'antd'

export const Gallery = () => {
    const imgStyle: React.CSSProperties = {
        display: 'block',
        width: '500px'
    };
    return (
      <>
        <div style={{marginTop: '100px', marginBottom: '100px', minWidth: '300px'}}>
          <Flex align='center' justify='space-evenly'>
            <Space direction='vertical' >
              <Typography.Title level={1} style={{fontSize: 72, margin: 0}}>
                We are commited
              </Typography.Title>
              <Typography.Title level={1} style={{fontSize: 72, margin: 0}}>
                to your safety ✅
              </Typography.Title>
            </Space>
            <img
              src="./safety.png"
              alt="safety"
              width={1200}
            />
          </Flex>
        </div>
        <Card style={{
            minWidth: 300,
            marginBottom: 100,
            marginLeft: 250,
            marginRight: 250}}
        >
          <Space direction='vertical'>
            <div>
                <Flex justify='center' style={{paddingTop: 20, paddingBottom: 20}}>
                  <Typography.Title level={1} style={{fontSize: 50, margin: 0}}>
                      Product Gallery
                  </Typography.Title>
                </Flex>
                <Flex gap="middle" justify="flex-start" style={{marginBottom: 30}}>
                    <img
                      alt="avatar"
                      src="https://image.made-in-china.com/202f0j00yCcYmNiMNjow/Poly-Coverall-Work-Suit-Protective-Safety-Uniform-for-Construction-Repairman.webp"
                      style={imgStyle}
                    />
                    <Flex vertical align="flex-start" justify="flex-start">
                      <Typography.Title level={1}>
                        Coverall Safety Uniform
                      </Typography.Title>
                      <Typography.Text italic>
                      A Coverall Safety Uniform is a highly functional and protective garment designed to ensure the safety and well-being of individuals in various industrial and hazardous work environments. Crafted with precision and attention to detail, this uniform serves as a reliable shield against potential workplace hazards, offering a comprehensive solution for workers across different industries.
                      </Typography.Text>
                    </Flex>
                </Flex>
                <Flex gap="middle" justify="flex-start">
                    <Flex vertical align="flex-start" justify="flex-start">
                      <Typography.Title level={1}>
                        Safety Uniform
                      </Typography.Title>
                      <Typography.Text italic>
                        The Safety Uniform is meticulously designed to prioritize the well-being and protection of the wearer in various hazardous environments. Crafted with cutting-edge materials and ergonomic considerations, this uniform ensures a high level of comfort without compromising on safety standards.
                      </Typography.Text>
                    </Flex>
                    <img
                      alt="avatar"
                      src="https://st4.depositphotos.com/16122460/25018/i/450/depositphotos_250183634-stock-photo-male-industrial-engineer-in-uniform.jpg"
                      style={imgStyle}
                    />
                </Flex>
            </div>
          </Space>
        </Card>
      </>
    )
}
