import { Flex, Typography } from 'antd'
import { GalleryItem } from './galleryItem'

export const Gallery = () => {
    return (
      <>
        <Flex justify='center' style={{paddingTop: 20, paddingBottom: 100}}>
          <Typography.Title level={1} style={{fontSize: 50, margin: 0}}>
            Product Gallery
          </Typography.Title>
        </Flex>
        <div style={{marginBottom: 100}}>
          <Flex justify='space-evenly'>
            <GalleryItem 
              title='Coverall / Boiler Suits'
              description='A Coverall Safety Uniform is a highly functional and protective garment designed to ensure the safety and well-being of individuals in various industrial and hazardous work environments. Crafted with precision and attention to detail, this uniform serves as a reliable shield against potential workplace hazards, offering a comprehensive solution for workers across different industries.'
              image='./cover-alls.png'
            />
            <GalleryItem 
              title="Officer's Uniform"
              description='Short sleeve or long sleeve'
              image='./officers-uniform.png'
            />
          </Flex>
          <br />
          <Flex justify='space-evenly'>
            <GalleryItem 
              title="Officer's Pants"
              description='A Coverall Safety Uniform is a highly functional and protective garment designed to ensure the safety and well-being of individuals in various industrial and hazardous work environments. Crafted with precision and attention to detail, this uniform serves as a reliable shield against potential workplace hazards, offering a comprehensive solution for workers across different industries.'
              image='./officers-pants.png'
            />
            <GalleryItem 
              title="Officer's Uniform (Brown)"
              description='Short sleeve or long sleeve'
              image='./officers-uniform-brown.png'
            />
          </Flex>
        </div>
      </>
    )
}
