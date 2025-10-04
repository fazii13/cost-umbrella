
import React, { useEffect } from 'react';
import '../../index.css'
import VSN from '../../assets/Images/misson02.png'
import { Link } from 'react-router-dom';

function Vision() {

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
                                backgroundImage: `url(${VSN})`,
                                backgroundColor: 'rgba(0, 0, 0, 0.5)', // Semi-transparent dark overlay
                                zIndex: 1, // Places the overlay behind the text
                            }}>
                            <div className="costumbrella-page-header-container"
                            >
                                <h1 id='lato-bold' style={{ textAlign: 'center' }}>Vision & Mission</h1>
                                <nav aria-label="breadcrumb" style={{ display: 'flex', justifyContent: 'center' }}>
                                    <ol className="breadcrumb" style={{ color: 'white' }}>
                                        <li className="breadcrumb-item">
                                            <Link to="/" style={{ color: 'white' }}>Home</Link>
                                        </li>
                                        <span style={{ color: 'white', margin: '0 8px' }}>/</span> {/* Slash styled inline */}
                                        <li className="breadcrumb-item active" aria-current="page" style={{ color: 'white' }}>Vision</li>
                                    </ol>
                                </nav>
                            </div>
                        </div>


                        <div className="costumbrella-page-content">
                            <div className="costumbrella-content-container costumbrella-content-container-narrow">
                                <div className="costumbrella-main-content">
                                    <div
                                        className="costumbrella-custom-block block-intro-text"
                                        style={{ textAlign: 'justify' }}
                                    >
                                        <h4 id='lato-bold'>
                                            <strong id='lato-bold' style={{ marginBottom: '2rem', color: '#1975B9' }}>VISION AND MISSION</strong>
                                        </h4>
                                        <p style={{ textAlign: 'justify' }} id='lato-regular'>
                                            Innovating Cost Management for Construction Excellence.
                                        </p>
                                    </div>
                                    <div
                                        className="costumbrella-custom-block block-intro-text"
                                        style={{ marginTop: '2rem', textAlign: 'justify' }}
                                    >
                                        <h4 id='lato-bold'>
                                            <strong id='lato-bold' style={{ color: '#1975B9' }}>Vision</strong>
                                        </h4>
                                        <p style={{ textAlign: 'justify' }} id='lato-regular'>
                                            Efficient cost management for optimal construction outcomes.
                                        </p>
                                    </div>
                                    <div
                                        className="costumbrella-custom-block block-intro-text"
                                        style={{ marginTop: '2rem', textAlign: 'justify' }}
                                    >
                                        <h4>
                                            <strong id='lato-bold' style={{ color: '#1975B9' }}>Mission</strong>
                                        </h4>
                                    </div>
                                    <p style={{ marginBottom: '2rem', textAlign: 'justify' }} id='lato-regular'>
                                        Revolutionizing construction with innovative cost management for excellence.
                                    </p>
                                    <h2>
                                        <strong id='lato-bold' style={{ color: '#1975B9' }}>Our Values</strong>
                                    </h2>
                                    <h6 style={{ color: '#68B345', marginTop: '2rem', fontWeight: 'bold', textAlign: 'justify' }} id='lato-regular'>
                                        •	Client:
                                    </h6>
                                    <p style={{ marginBottom: '1rem', textAlign: 'justify' }} id='lato-regular'>
                                        We go extra miles, we do not want only to get the assignment, we want to deliver it as per expectation of clients.
                                    </p>
                                    <h6 style={{ color: '#68B345', fontWeight: 'bold', textAlign: 'justify' }} id='lato-regular'>
                                        •	Excellence:
                                    </h6>
                                    <p style={{ marginBottom: '1rem', textAlign: 'justify' }} id='lato-regular'>
                                        We are committed to delivering exceptional services and solutions, upholding the highest professional standards, and continuously striving for excellence in all aspects of our work.
                                    </p>
                                    <h6 style={{ color: '#68B345', fontWeight: 'bold', textAlign: 'justify' }} id='lato-regular'>
                                        •	Integrity:
                                    </h6>
                                    <p style={{ marginBottom: '1rem', textAlign: 'justify' }} id='lato-regular'>
                                        We conduct our company with absolute integrity, honesty, and openness therefore fostering trust among our clients, partners, and team members.
                                    </p>
                                    <h6 style={{ color: '#68B345', fontWeight: 'bold', textAlign: 'justify' }} id='lato-regular'>
                                        •	Collaboration:
                                    </h6>
                                    <p style={{ marginBottom: '1rem', textAlign: 'justify' }} id='lato-regular'>
                                        We conduct our company with absolute integrity, honesty, and openness, therefore fostering trust among our clients, partners, and team members.
                                    </p>
                                    <h6 style={{ color: '#68B345', fontWeight: 'bold', textAlign: 'justify' }} id='lato-regular'>
                                        •	Accountability:
                                    </h6>
                                    <p style={{ marginBottom: '1rem', textAlign: 'justify' }} id='lato-regular'>
                                        We take full Accountability for our actions, results, and commitments, ensure we deliver on our promises, and hold ourselves accountable for our contributions
                                    </p>
                                    <h6 style={{ color: '#68B345', fontWeight: 'bold', textAlign: 'justify' }} id='lato-regular'>
                                        •	Social responsibility:
                                    </h6>
                                    <p style={{ marginBottom: '1rem', textAlign: 'justify' }} id='lato-regular'>
                                        We recognize our role in the community and the wider environment, striving to make a positive impact through sustainable practices and initiatives.
                                    </p>
                                </div>
                                <div className="costumbrella-sidebar">
                                    <div className="sidebar-item">
                                        <ul className="sidebar-cta-links">
                                            <li className="sidebar-cta-link">
                                                <a
                                                    href="/"
                                                    className="cta-title-text"
                                                >
                                                    <h4 id='lato-bold'>Our Portfolio</h4>
                                                    <p />
                                                </a>
                                                <a
                                                    id='lato-regular'
                                                    style={{ color: '#1975B9' }}
                                                    href="/"
                                                    className="cta-circle-button"
                                                >
                                                    Learn more
                                                </a>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </main>
                </div >
            </div >
        </>
    )
}

export default Vision