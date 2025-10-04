import React from 'react';
import { useLocation } from 'react-router-dom';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import BannerImg1 from '../assets/Images/banner-img03.png';
import BannerImg2 from '../assets/Images/banner-img1.png';
import BannerImg4 from '../assets/Images/banner-img4.png';

const Banner = () => {
    const location = useLocation();  // Get current route


    const settings = {
        fade: true,
        infinite: true,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        speed: 1000,
        autoplaySpeed: 5000,
        cssEase: "linear",
        dots: true,
        appendDots: dots => (
            <div
                style={{
                    position: 'absolute',
                    bottom: '30px', // Position the dots at the bottom
                    width: '100%',
                }}
            >
                <ul style={{ margin: '0px' }}> {dots} </ul>
            </div>
        ),
    };

    return (
        <div key={location.pathname} style={{ overflow: 'hidden', marginTop: '2rem' }}>
            <div className="slider-container">
                <Slider {...settings}>
                    <div>
                        <h3>
                            <div
                                className="msp-featured-image"
                                style={{
                                    overflowX: 'hidden',
                                    marginTop: '30px',
                                    backgroundImage: `url(${BannerImg1})`,
                                }}
                            >
                                {/* <div>
                                    <h1 style={{ fontWeight: 'normal' }}>Smart Solutions</h1>
                                    <h1 style={{ color: '#0175a6' }}>for Optimized Spending</h1>
                                </div> */}
                            </div>
                        </h3>
                    </div>
                    <div>
                        <h3>
                            <div
                                className="msp-featured-image"
                                style={{
                                    overflowX: 'hidden',
                                    marginTop: '30px',
                                    backgroundImage: `url(${BannerImg2})`,
                                }}
                            >
                                {/* <div className="costumbrella-page-header-container">
                                    <h1 style={{ fontWeight: 'normal' }}>Smart Solutions</h1>
                                    <h1 style={{ color: '#0175a6' }}>for Optimized Spending</h1>
                                </div> */}
                            </div>
                        </h3>
                    </div>

                    <div>
                        <h3>
                            <div
                                className="msp-featured-image"
                                style={{
                                    overflowX: 'hidden',
                                    marginTop: '30px',
                                    backgroundImage: `url(${BannerImg4})`,
                                }}
                            >
                                {/* <div className="costumbrella-page-header-container">
                                    <h1 style={{ fontWeight: 'normal' }}>Smart Solutions</h1>
                                    <h1 style={{ color: '#0175a6' }}>for Optimized Spending</h1>
                                </div> */}
                            </div>
                        </h3>
                    </div>
                    {/* <div>
                        <h3>
                            <div className="page-header costumbrella-page-header"
                                style={{ backgroundImage: `url(${BannerImg5})` }}>
                                <div className="costumbrella-page-header-container">
                                    <h1>About us</h1>
                                </div>
                            </div>
                        </h3>
                    </div> */}
                </Slider>
            </div>
        </div>
    );
}

export default Banner;
