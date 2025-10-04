import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import grow from '../../assets/Images/grow.jpg';
import idea from '../../assets/Images/idea-bg.png';
import banner from '../../assets/Images/banner-vid.mp4';

function Careers() {

    useEffect(() => {
        // Scroll to top when the component mounts
        window.scrollTo(0, 0);
    }, []);

    return (
        <>
            <div className="wrap" role="document">
                <div className="content">
                    <main className="main">
                        <div className="costumbrella-careers-content" style={{ textAlign: 'justify', marginBottom: '2rem' }}>
                            <div className="costumbrella-content-container costumbrella-content-container-full">
                                <div className="costumbrella-main-content">
                                    <style></style>
                                    <div className="costumbrella-custom-block careers-header my-0" style={{ backgroundColor: '#025f86', marginTop: '0px', marginBottom: '40px', }}>
                                        <div className="careers-header-content">
                                            <div id="careers-video-bg" style={{ opacity: '70%' }}>
                                                <div className="video-bg-overlay"></div>
                                                <video
                                                    autoPlay
                                                    muted
                                                    loop
                                                    style={{ width: '100%', height: 'auto' }}
                                                >
                                                    <source src={banner} type="video/mp4" />
                                                    Your browser does not support the video tag.
                                                </video>
                                            </div>
                                            <div className="row no-gutters header-container">
                                                <div className="col careers-title">
                                                    <div className="header-title">
                                                        <p className="careers-sub-title" id='lato-regular'>Careers</p>
                                                        <h1 id='lato-bold'>Shape the Future of Construction with Us!
                                                        </h1>
                                                    </div>
                                                    <div className="header-content">
                                                        <p id='lato-regular'>Join Cost Umbrella, where your talents can reshape communities and redefine the future of construction and project management. Together, we can turn bold ideas into reality!
                                                        </p>
                                                    </div>
                                                    <div className="cta-container">

                                                        <div className="cta-button-container">
                                                            <a href="mailto:careers@costumbrella.com" className="costumbrella-global-cta costumbrella-global-cta-sml costumbrella-global-cta-bold costumbrella-global-cta-e-green-transparent" id='lato-regular'>Apply now</a>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>


                                    <div className="costumbrella-custom-block link-column-block my-0 careers-links-block-container link-block-midnight-teal" style={{ marginTop: '0px', marginBottom: '40px' }}>
                                        <div className="row no-gutters h-100">

                                            <div className="col-sm-12 col-md-12 col-lg-4 careers-link-block">
                                                <div className="link-block-title">
                                                    <h3 id='lato-bold' style={{ color: '#68B345' }}>Search for Careers:
                                                    </h3>
                                                </div>
                                                <div className="link-block-content">
                                                    <p id='lato-regular'>Dive into exciting career opportunities that align with your passion and skills. Discover where your journey can take you!
                                                    </p>
                                                </div>
                                            </div>


                                            <div className="col-sm-12 col-md-12 col-lg-4 careers-link-block">
                                                <div className="link-block-title">
                                                    <h3 id='lato-bold' style={{ color: '#68B345' }}>Join Our Talent Network:
                                                    </h3>
                                                </div>
                                                <div className="link-block-content">
                                                    <p id='lato-regular'>Become part of our community! Stay connected and receive updates tailored to your interests, ensuring you're always in the loop.
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="col-sm-12 col-md-12 col-lg-4 careers-link-block">
                                                <div className="link-block-title">
                                                    <h3 id='lato-bold' style={{ color: '#68B345' }}>Sustainable Legacies:
                                                    </h3>
                                                </div>
                                                <div className="link-block-content">
                                                    <p id='lato-regular'>Together, we’ll create lasting impacts that not only meet today’s challenges but also pave the way for a better tomorrow. Let's make a difference!
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>


                                    <div className="full-width-media theme-white layout-one-half my-0 media-stacked" style={{ marginTop: '0px', marginBottom: '40px' }}>
                                        <div className="row no-gutters flex-sm-wrap ">
                                            <div className="col-lg-6 col-sm-12 col-md-12 media-text-content">
                                                <div className="media-text-content-wrapper">
                                                    <div className="media-text-title">
                                                        <h2 id='lato-bold'>Join Our Team</h2>
                                                    </div>
                                                    <div className="media-text-text" style={{ marginTop: '2rem' }}>
                                                        <p id='lato-regular'>
                                                            At <strong style={{ color: '#0175A6' }}>Cost Umbrella,</strong> we believe that our success is driven by the talent and passion of our team. We are committed to fostering a dynamic and inclusive work environment that encourages growth, innovation, and collaboration. If you are looking to advance your career and make a meaningful impact in the construction and project management industry, we invite you to explore our current job opportunities.
                                                        </p>

                                                    </div>
                                                </div>
                                            </div>
                                            <div className="col-lg-6 col-md-12 col-sm-12 media-image-container" style={{ backgroundColor: '#000', minHeight: '350px', borderRadius: '20px', marginTop: '3rem', marginBottom: '3rem' }}>
                                                <div className="media-image" style={{ backgroundImage: `url(${grow})`, opacity: '100%' }}></div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="costumbrella-custom-block block-full-width-banner my-0 full-width-banner-container" style={{ backgroundColor: '#025f86', marginTop: '0px', marginBottom: '40px' }}>
                                        <div className="full-width-banner" style={{ backgroundImage: `url(${idea})`, opacity: '25%', }}>

                                        </div>
                                        <section className="banner-content">
                                            <h3 id='lato-bold'>Bring Your Expertise and Vision.
                                            </h3>
                                            <div className="text-content">
                                                <p>We invite professionals like you to bring your insights and unique perspectives to tackle our clients' biggest challenges. As part of our dynamic team, you’ll work on diverse projects that span various sectors, including healthcare, infrastructure, and hospitality.</p>
                                            </div>
                                            <div className="cta-container">
                                                <div className="cta-button-container">
                                                    <Link to='/projects' className="costumbrella-global-cta costumbrella-global-cta-sml costumbrella-global-cta-bold costumbrella-global-cta-white-transparent" id='lato-regular'>View our work</Link>
                                                </div>
                                            </div>
                                        </section>
                                    </div>


                                    <div className="article-column-block-container my-0 article-block-horizontal">
                                        <div className="row no-gutters">
                                            <div className="col-lg-3 col-md-6 col-sm-12 article-column-block">
                                                <div className="article-content-wrapper" style={{ minHeight: '300px' }}>
                                                    <div className="article-column-title">
                                                        <h3 id='lato-bold' style={{ color: '#68B345', paddingTop: '6rem' }}>Growth Opportunities</h3>
                                                        <div className="article-column-content" style={{ color: 'black' }}>
                                                            <p id='lato-regular' style={{ color: 'black' }}>We offer comprehensive training and professional development programs to help you enhance your skills and advance your career.</p>
                                                        </div>
                                                    </div>
                                                    <div className="article-column-cta">
                                                        <a href="equity-diversity-and-inclusion/index.html" aria-label="read more" className="costumbrella-global-cta costumbrella-global-cta-xs costumbrella-global-cta-green-transparent">Learn More</a>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="col-lg-3 col-md-6 col-sm-12 article-column-block">
                                                <div className="article-content-wrapper" style={{ minHeight: '300px' }}>
                                                    <div className="article-column-title">
                                                        <h3 id='lato-bold' style={{ color: '#68B345', paddingTop: '6rem' }}>Collaborative Culture</h3>
                                                        <div className="article-column-content">
                                                            <p id='lato-regular' style={{ color: 'black' }}>Our team-oriented environment promotes open communication and teamwork, allowing you to thrive while working alongside industry experts.</p>
                                                        </div>
                                                    </div>
                                                    <div className="article-column-cta">
                                                        <a href="../blog/tags/people-spotlight/index.html" aria-label="read more" className="costumbrella-global-cta costumbrella-global-cta-xs costumbrella-global-cta-green-transparent">Learn More</a>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="col-lg-3 col-md-6 col-sm-12 article-column-block">
                                                <div className="article-content-wrapper" style={{ minHeight: '300px' }}>
                                                    <div className="article-column-title">
                                                        <h3 id='lato-bold' style={{ color: '#68B345', paddingTop: '6rem' }}>Diverse Projects</h3>
                                                        <div className="article-column-content">
                                                            <p id='lato-regular' style={{ color: 'black' }}>Engage in a variety of projects that challenge your abilities and broaden your experience across different sectors.</p>
                                                        </div>
                                                    </div>
                                                    <div className="article-column-cta">
                                                        <a href="https://costumbrella.jobs/" aria-label="read more" className="costumbrella-global-cta costumbrella-global-cta-xs costumbrella-global-cta-green-transparent">Learn More</a>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="col-lg-3 col-md-6 col-sm-12 article-column-block">
                                                <div className="article-content-wrapper" style={{ minHeight: '300px' }}>
                                                    <div className="article-column-title">
                                                        <h3 id='lato-bold' style={{ color: '#68B345', paddingTop: '6rem' }}>Work-Life Balance</h3>
                                                        <div className="article-column-content">
                                                            <p id='lato-regular' style={{ color: 'black' }}>We understand the importance of maintaining a healthy work-life balance and offer flexible working arrangements to support your lifestyle.</p>
                                                        </div>
                                                    </div>
                                                    <div className="article-column-cta">
                                                        <a href="/services" aria-label="read more" className="costumbrella-global-cta costumbrella-global-cta-xs costumbrella-global-cta-green-transparent">Learn More</a>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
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

export default Careers