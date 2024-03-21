import { Image, Carousel } from "antd";

interface ImageGalleryProps {
    images: string[]
};

export const ImageGallery = (props: ImageGalleryProps) => {
    const { images } = props;

    const contentStyle: React.CSSProperties = {
        margin: 0,
        height: '100%',
        color: '#fff',
        lineHeight: '160px',
        textAlign: 'center',
    };

    const onChange = (currentSlide: number) => {
        console.log(currentSlide);
    };
    
    return (
        <>
            <Carousel afterChange={onChange} style={{height: '100%'}}>
                {images.map((image) => (
                    <div>
                        <Image 
                            src={image}
                            preview={false}
                        />
                    </div>
                ))}
            </Carousel>
        </>
    )
}
