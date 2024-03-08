import React from "react";
import { Image, Flex } from "antd";

const Banner: React.FC = () => {
    return(
        <div style={{
            padding: '0',
            height: 'auto',
            backgroundImage: './ocean.png'
          }}
        >
            <Flex vertical justify="center">
                <div className="flex" style={{paddingTop: '100px'}}>
                    <Image
                        width={1000}
                        src="./blue-ocean-logo.png"
                        preview={false}
                    />
                </div>
                <div>
                <svg className="waves" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" viewBox="0 24 150 28" preserveAspectRatio="none" shape-rendering="auto">
                    <defs>
                        <path id="gentle-wave" d="M-160 44c30 0 58-18 88-18s 58 18 88 18 58-18 88-18 58 18 88 18 v44h-352z" />
                    </defs>
                    <g className="parallax">
                        <use xlinkHref="#gentle-wave" x="48" y="0" fill="rgba(56, 122, 223, 0.7" />
                        <use xlinkHref="#gentle-wave" x="48" y="3" fill="rgba(56, 122, 223, 0.5)" />
                        <use xlinkHref="#gentle-wave" x="48" y="5" fill="rgba(56, 122, 223, 0.3)" />
                        <use xlinkHref="#gentle-wave" x="48" y="7" fill="rgba(56, 122, 223, 0.8)" />
                    </g>
                </svg>
                </div>
            </Flex>
        </div>
    );
}

export default Banner;
