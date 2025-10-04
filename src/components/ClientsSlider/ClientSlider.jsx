import React from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import '../ClientsSlider/ClientSlider.css'
import image1 from '../../assets/Images/Clients/01.png';
import image2 from '../../assets/Images/Clients/02.png';
import image3 from '../../assets/Images/Clients/03.png';
import image4 from '../../assets/Images/Clients/04.png';
import image5 from '../../assets/Images/Clients/05.png';
import image6 from '../../assets/Images/Clients/06.png';
import image7 from '../../assets/Images/Clients/07.png';
import image8 from '../../assets/Images/Clients/08.png';
import image9 from '../../assets/Images/Clients/09.png';
import image10 from '../../assets/Images/Clients/10.png';
import image11 from '../../assets/Images/Clients/11.png';
import image12 from '../../assets/Images/Clients/dar-al-riyadh-logo.png';

const ClientSlider = () => {
  const settings = {
    slidesToShow: 6,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 1500,
    arrows: false,
    dots: false,
    pauseOnHover: false,
    responsive: [
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 4,
        },
      },
      {
        breakpoint: 520,
        settings: {
          slidesToShow: 3,
        },
      },
    ],
  };

  const images = [image1, image2, image3, image4, image5, image6, image7, image8, image9, image10, image11, image12];

  return (
    <div class="row container mx-auto " >
      <h4 id='lato-bold' className="col-3 client-header " style={{ fontWeight: 'bold', textAlign: 'left', borderRight: '2px solid lightgray' }}>
        Our Clients
      </h4>
      <div class="col-9"> <Slider {...settings}>
        {images.map((image, index) => (
          <div className="slider" key={index}>
            <img src={image} alt={`Client logo ${index + 1}`} style={{ width: '100%', objectFit: 'contain' }} />
          </div>
        ))}
      </Slider></div>
    </div>
  );
};

export default ClientSlider;
