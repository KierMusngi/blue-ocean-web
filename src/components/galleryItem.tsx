import React from 'react'
import Card from 'antd/es/card/Card'
import { Space, Flex, Typography, ColorPicker } from 'antd'

export interface GalleryItemProps {
    title: string,
    description: string,
    image: string,
}

export const GalleryItem = ({ title, description, image }: GalleryItemProps)  => {
    const imgStyle: React.CSSProperties = {
        display: 'block',
        maxWidth:'500px'
    };
    return (
        <Card style={{
            minWidth: 300}}
            hoverable
        >
            <Space direction='vertical'>
              <Flex gap="middle" justify="flex-start" style={{marginBottom: 30}}>
                  <img
                    alt="avatar"
                    src={image}
                    style={imgStyle}
                  />
                  <Flex vertical align="flex-start" justify="flex-start">
                    <Typography.Title level={1}>
                      {title}
                    </Typography.Title>

                    <div style={{width: 500}}>
                      <Typography.Text>
                        {description}
                      </Typography.Text>
                    </div>

                    <Typography.Title level={4}>
                      Materials
                    </Typography.Title>
                    <Space direction='vertical' size={'small'}>
                      <Typography.Text strong>
                      ✅ 100% Cotton
                      </Typography.Text>
                      <Typography.Text strong>
                      ✅ Brushed Twill
                      </Typography.Text>
                      <Typography.Text strong>
                      ✅ Polycotton
                      </Typography.Text>
                    </Space>

                    <Typography.Title level={4}>
                      Sizes
                    </Typography.Title>
                    <Space size={'middle'}>
                      <Typography.Text strong>S</Typography.Text>
                      <Typography.Text strong>M</Typography.Text>
                      <Typography.Text strong>L</Typography.Text>
                      <Typography.Text strong>XL</Typography.Text>
                      <Typography.Text strong>2XL</Typography.Text>
                      <Typography.Text strong>3XL</Typography.Text>
                      <Typography.Text strong>4XL</Typography.Text>
                    </Space>

                    <Typography.Title level={3}>
                      Colors
                    </Typography.Title>
                    <Space direction='vertical' size={'middle'}>
                      <Space size={'middle'}>
                        <ColorPicker defaultValue='#FF4F07' disabled/>
                        <ColorPicker defaultValue='#000000' disabled/>
                        <ColorPicker defaultValue='#ffffff' disabled/>
                        <ColorPicker defaultValue='#E8C500' disabled/>
                      </Space>
                      <Space size={'middle'}>
                        <ColorPicker defaultValue='#615300' disabled/>
                        <ColorPicker defaultValue='#0015E5' disabled/>
                        <ColorPicker defaultValue='#727274' disabled/>
                        <ColorPicker defaultValue='#FF0000' disabled/>
                      </Space>
                    </Space>
                    
                  </Flex>
              </Flex>
            </Space>
        </Card>
    )
}
