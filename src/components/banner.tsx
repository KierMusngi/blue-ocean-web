import React from "react";
import { Image } from "antd";

const Banner: React.FC = () => {
    return(
        <>
            <div className="inner-head flex" style={{paddingTop: '100px'}}>
                <Image
                    width={1000}
                    src="./blue-ocean-logo.png"
                    preview={false}
                />
            </div>
            <svg className="waves" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" viewBox="0 24 150 28" preserveAspectRatio="none" shape-rendering="auto">
                <defs>
                    <path id="gentle-wave" d="M-160 44c30 0 58-18 88-18s 58 18 88 18 58-18 88-18 58 18 88 18 v44h-352z" />
                </defs>
                <g className="parallax">
                    <use xlinkHref="#gentle-wave" x="48" y="0" fill="rgba(21, 18, 184, 0.7" />
                    <use xlinkHref="#gentle-wave" x="48" y="3" fill="rgba(21, 18, 184, 0.5)" />
                    <use xlinkHref="#gentle-wave" x="48" y="5" fill="rgba(21, 18, 184, 0.3)" />
                    <use xlinkHref="#gentle-wave" x="48" y="7" fill="rgba(21, 18, 184, 0.2)" />
                </g>
            </svg>
        </>
    );
}

export default Banner;
