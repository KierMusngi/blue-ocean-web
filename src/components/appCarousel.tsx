import { Carousel } from "antd"

export const AppCarousel = () => {
    const contentStyle: React.CSSProperties = {
        height: '160px',
        lineHeight: '160px',
        textAlign: 'center',
    };

    return (
        <>
            <Carousel autoplay>
                <div>
                    <h3 style={contentStyle}>Exhibit A</h3>
                </div>
                <div>
                    <h3 style={contentStyle}>Exhibit B</h3>
                </div>
                <div>
                    <h3 style={contentStyle}>Exhibit C</h3>
                </div>
                <div>
                    <h3 style={contentStyle}>Exhibit D</h3>
                </div>
            </Carousel>
        </>
    )
}
