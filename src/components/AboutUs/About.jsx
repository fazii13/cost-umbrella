
import React, { useEffect } from 'react';
import '../../index.css'
import AboutUS from '../../assets/Images/ABOUT-US-1.png'
import Aboutimg from '../../assets/Images/About.jpg'
import { Link } from 'react-router-dom';

function About() {

    useEffect(() => {
        // Scroll to top when the component mounts
        window.scrollTo(0, 0);
    }, []);

    return (
        <>
            <div className="wrap" role="document" style={{ fontFamily: 'sans-serif' }}>
                <div className="content">
                    <main className="main">
                        <div className="page-header costumbrella-page-header"
                            style={{
                                backgroundImage: `url(${AboutUS})`,
                                backgroundColor: 'rgba(0, 0, 0, 0.5)', // Semi-transparent dark overlay
                                zIndex: 1, // Places the overlay behind the text
                            }}>
                            <div className="costumbrella-page-header-container"
                            >
                                <h1 id='lato-bold' style={{ textAlign: 'center' }}>About Us</h1>
                                <nav aria-label="breadcrumb" style={{ display: 'flex', justifyContent: 'center' }}>
                                    <ol className="breadcrumb" style={{ color: 'white' }}>
                                        <li className="breadcrumb-item">
                                            <Link to="/" style={{ color: 'white' }}>Home</Link>
                                        </li>
                                        <span style={{ color: 'white', margin: '0 8px' }}>/</span> {/* Slash styled inline */}
                                        <li className="breadcrumb-item active" aria-current="page" style={{ color: 'white' }}>About</li>
                                    </ol>
                                </nav>
                            </div>
                        </div>
                        <div className="costumbrella-page-content">
                            <div className="costumbrella-content-container costumbrella-content-container-narrow">
                                <div className="costumbrella-main-content">

                                    <div className="costumbrella-custom-block block-intro-text" style={{ marginTop: "0px", marginBottom: "40px" }}>
                                        <p className="editor-emphasized" id='lato-bold'
                                            style={{ textAlign: 'justify', color: '#0175A6' }}
                                        >
                                            Welcome to Cost Umbrella, where your vision meets expert cost management! As dedicated cost consultants, we specialize in transforming projects into success stories by maximizing value and ensuring the best return on your investment. Our mission is simple yet powerful: to provide clear, actionable insights that drive financial success.
                                        </p>
                                    </div>
                                    <p id='lato-regular' style={{ textAlign: 'justify', marginBottom: '20px' }}>
                                        At the core of our approach is a commitment to excellence. We don’t just crunch numbers; we partner with you to navigate the complexities of your projects, delivering precise cost estimates, strategic budget oversight, and tailored financial solutions that align with your unique goals. We believe that every project deserves a strong financial foundation, and we’re here to build it with you.
                                    </p>
                                    <p id='lato-regular' style={{ textAlign: 'justify', marginBottom: '20px' }}>
                                        We take pride in our accountability and continuous improvement. Our team is passionate about minimizing costs while maximizing quality and sustainability. By embracing innovation and best practices, we stay ahead of industry trends, ensuring that you receive cutting-edge solutions that propel your projects forward.
                                    </p>
                                    <p id='lato-regular' style={{ textAlign: 'justify', marginBottom: '20px' }}>At Cost Umbrella, we understand the challenges our clients face in today’s dynamic environment. That’s why we prioritize collaboration and open communication, building strong partnerships that foster trust and mutual success. Together, we can enhance project outcomes and create lasting impact.</p>
                                    <p id='lato-regular' style={{ marginBottom: '20px' }}>
                                        Our comprehensive suite of services includes:
                                    </p>
                                    {/* <h2><strong>Our Story</strong></h2> */}
                                    <p id='lato-regular' style={{ textAlign: 'justify', marginBottom: '20px' }}>
                                        <span style={{ color: '#68B345' }} id='lato-bold'>• Project Management:</span> Guiding you through every phase of your project with precision and care.
                                    </p>
                                    <p id='lato-regular' style={{ textAlign: 'justify', marginBottom: '20px' }}>
                                        <span style={{ color: '#68B345' }} id='lato-bold'>• Quantity Surveying:</span> Providing accurate cost assessments to keep your budget on track.
                                    </p>
                                    <p id='lato-regular' style={{ textAlign: 'justify', marginBottom: '20px' }}>
                                        <span style={{ color: '#68B345' }} id='lato-bold'>• Cost Management:</span> Implementing strategies that monitor and optimize costs throughout the project lifecycle.
                                    </p>
                                    <p id='lato-regular' style={{ textAlign: 'justify', marginBottom: '20px' }}>
                                        <span style={{ color: '#68B345' }} id='lato-bold'>• Procurement Services:</span> Ensuring efficient resource acquisition while keeping costs under control.
                                    </p>
                                    <h2 style={{ textAlign: 'justify', marginBottom: '20px', color: '#1975B9' }}><strong id='lato-bold'>Our Story</strong></h2>
                                    <p id='lato-regular' style={{ textAlign: 'justify', marginBottom: '20px' }}>
                                        Join us on this journey to success, where we turn your aspirations into reality with expert cost management at the helm. At Cost Umbrella, we don’t just manage costs; we build a brighter, more sustainable future for your projects. Let’s work together to achieve greatness.
                                    </p>
                                    <p id='lato-regular' style={{ textAlign: 'justify', marginBottom: '20px' }}>
                                        Our team boasts a proven track record in estimation, quantity surveying, planning, cost control, finance, and program management, with memberships in prestigious organizations like RICS, AACE, and PMI. Where others see complexity, we see opportunity. With our methodologies, experience, and insights, we help clients achieve their ambitious goals. Our deliverables are clear and user-friendly, featuring engaging dashboards that offer complete project insights. Our mission is to protect our clients’ interests, manage risks, and ensure projects are completed on time and within budget.
                                    </p>
                                </div>
                                <div className="costumbrella-sidebar">
                                    <div className='sidebar-item'><ul className="sidebar-cta-links">
                                        <li className="sidebar-cta-link">
                                            <a className="cta-title-text">
                                                <h4 id='lato-bold'>Our Portfolio</h4>
                                                <p></p>
                                            </a>
                                            <a id='lato-regular' href="/" className="cta-circle-button" style={{ color: '#1975B9' }}>
                                                Download PDF
                                            </a>
                                        </li>
                                    </ul>
                                    </div>
                                    <div className="wp-block-column">
                                        <figure className="wp-block-image size-large">
                                            <img
                                                src={Aboutimg}
                                                alt=""
                                                className="wp-image-110425"
                                            />
                                        </figure>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </main>
                </div>
            </div>
        </>
    )
}

export default About