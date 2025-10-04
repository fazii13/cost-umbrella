import React, { useEffect } from 'react';
import image1 from '../../assets/Images/Clients/01.png'
import image2 from '../../assets/Images/Clients/02.png'
import image3 from '../../assets/Images/Clients/03.png'
import image4 from '../../assets/Images/Clients/04.png'
import image5 from '../../assets/Images/Clients/05.png'
import image6 from '../../assets/Images/Clients/06.png'
import image7 from '../../assets/Images/Clients/07.png'
import image8 from '../../assets/Images/Clients/08.png'
import image9 from '../../assets/Images/Clients/09.png'
import image10 from '../../assets/Images/Clients/10.png'
import image11 from '../../assets/Images/Clients/11.png'
import image12 from '../../assets/Images/Clients/dar-al-riyadh-logo.png'
import { Link } from 'react-router-dom';

import '../../components/Clients/Clients.css'; // Your custom CSS file
import { initJQueryFunctions } from '../../scripts/main.js';

const clients = () => {


    useEffect(() => {
        // Delay the initialization to ensure the DOM is fully ready
        const timer = setTimeout(() => {
            initJQueryFunctions();

        }, 10); // Adjust the delay as necessary

        return () => clearTimeout(timer); // Cleanup the timer on unmount
    }, []);

    useEffect(() => {
        // Scroll to top when the component mounts
        window.scrollTo(0, 0);
    }, []);


    return (
        <div>
            <div className="wrap" role="document" >
                <div className="content" style={{ paddingTop: '0px' }} >
                    <main className="main">
                        <div className="msp-header costumbrella-msp-header " style={{ background: '#f6f3ee', marginBottom: '-31px', paddingBottom: '40px', }}>
                            <input type="hidden" id="filterset" defaultValue="" />
                            <div className="costumbrella-msp-header-container">
                                <div className="msp-text-column msp-text1">
                                    <h5 id='lato-regular' style={{ textAlign: 'justify', textTransform: 'none' }}>
                                        At
                                        <span id='lato-regular' style={{ color: '#68b345', fontWeight: 'bold' }}> Cost Umbrella, </span>
                                        we proudly serve a diverse range of clients, delivering <strong style={{ color: '#68B345' }}>precise cost estimation, project management</strong> and value engineering tailored to their needs. Trusted by infrastructure leaders and private developers, we help shape projects that define the future of cities and industries.
                                    </h5>
                                    <h5 id='lato-regular' style={{ marginBottom: '2rem', textTransform: 'none' }}>
                                        Our focus on <strong style={{ color: '#68B345' }}>excellence, precision, and innovation</strong> builds long-term partnerships, ensuring every project is delivered <strong style={{ color: '#68B345' }}>on time and within budget.</strong>
                                    </h5>
                                    <h2 id='lato-bold' style={{ color: '#1975B9' }}>
                                        Collaborative Solutions
                                    </h2>
                                    <h5 id='lato-regular' style={{ marginBottom: '6rem', textTransform: 'none' }}>
                                        With a strong network of <strong style={{ color: '#68B345' }}>local and global clients,</strong> we provide solutions that enhance <strong style={{ color: '#68B345' }}>project performance</strong> while maintaining the highest standards of <strong style={{ color: '#68B345' }}>quality and safety.</strong>
                                    </h5>
                                </div>
                            </div>
                            <h1 style={{ textAlign: 'center', color: '#1975B9' }} id='lato-bold'>Our Clients</h1>
                            <div className="container mt-5">
                                <div className="row">
                                    <div className="col-md-3 col-sm-6 mb-4">
                                        <Link to='https://www.daralriyadh.com/en/' target='_blank' >
                                            <img className="msp-image2" src={image12}></img>
                                        </Link>
                                    </div>
                                    <div className="col-md-3 col-sm-6 mb-4">
                                        <Link to='https://www.mabconsult.com.sa/' target='_blank' >
                                            <img className="msp-image2" src={image2}></img>
                                        </Link>
                                    </div>
                                    <div className="col-md-3 col-sm-6 mb-4">
                                        <Link to='https://www.mbl.com.sa/' target='_blank' >
                                            <img className="msp-image2" src={image3}></img>
                                        </Link>
                                    </div>
                                    <div className="col-md-3 col-sm-6 mb-4">
                                        <Link to='https://omrania.com/' target='_blank'>
                                            <img className="msp-image2" src={image4}></img>
                                        </Link>
                                    </div>
                                    <div className="col-md-3 col-sm-6 mb-4">
                                        <Link to='https://advantabuild.com/' target='_blank'>
                                            <img className="msp-image2" src={image5}></img>
                                        </Link>
                                    </div>
                                    <div className="col-md-3 col-sm-6 mb-4">
                                        <Link to='https://www.neom.com/en-us' target='_blank'>
                                            <img className="msp-image2" src={image6}></img>
                                        </Link>
                                    </div>
                                    <div className="col-md-3 col-sm-6 mb-4">
                                        <Link to='https://www.refad.com.sa/' target='_blank'>
                                            <img className="msp-image2" src={image7}></img>
                                        </Link>
                                    </div>
                                    <div className="col-md-3 col-sm-6 mb-4">
                                        <Link to='https://www.ihcc.sa/' target='_blank'>
                                            <img className="msp-image2" src={image8}></img>
                                        </Link>
                                    </div>
                                    <div className="col-md-3 col-sm-6 mb-4">
                                        <Link to='https://baheej.estate/' target='_blank' >
                                            <img className="msp-image2" src={image9}></img>
                                        </Link>
                                    </div>
                                    <div className="col-md-3 col-sm-6 mb-4">
                                        <Link to='https://english.crcc.cn/' target='_blank' >
                                            <img className="msp-image2" src={image10}></img>
                                        </Link>
                                    </div>
                                    <div className="col-md-3 col-sm-6 mb-4">
                                        <Link to='https://www.aramco.com/en' target='_blank' >
                                            <img className="msp-image2" src={image11}></img>
                                        </Link>
                                    </div>
                                    <div className="col-md-3 col-sm-6 mb-4">
                                        <Link to='https://harbico.com/' target='_blank'>
                                            <img className="msp-image2" src={image1}></img>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>


                    </main>
                </div>
            </div>

        </div>
    )
}

export default clients