
import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../../index.css'
import CPDImg from '../../assets/Images/CPD-Img.png';
import Img1 from '../../assets/Images/CPD/Img-1.png'
import Img2 from '../../assets/Images/CPD/Img-2.jpg'
import Img3 from '../../assets/Images/CPD/Img-3.jpg'
import Img4 from '../../assets/Images/CPD/Img-4.jpg'

function CPD() {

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
                                backgroundImage: `url(${CPDImg})`,
                                backgroundColor: 'rgba(0, 0, 0, 0.5)', // Semi-transparent dark overlay
                                zIndex: 1, // Places the overlay behind the text
                            }}>
                            <div className="costumbrella-page-header-container"
                            >
                                <h1 id='lato-bold' style={{ textAlign: 'center' }}>Continuing Professional Development</h1>
                                <nav aria-label="breadcrumb" style={{ display: 'flex', justifyContent: 'center' }}>
                                    <ol className="breadcrumb" style={{ color: 'white' }}>
                                        <li className="breadcrumb-item">
                                            <Link to="/" style={{ color: 'white' }}>Home</Link>
                                        </li>
                                        <span style={{ color: 'white', margin: '0 8px' }}>/</span> {/* Slash styled inline */}
                                        <li className="breadcrumb-item active" aria-current="page" style={{ color: 'white' }}>CPD</li>
                                    </ol>
                                </nav>
                            </div>
                        </div>


                        <div className="costumbrella-page-content">
                            <div className="costumbrella-content-container costumbrella-content-container-narrow">
                                <div className="costumbrella-main-content">

                                    <h1 style={{ color: '#1975B9' }} id='lato-bold'>Saudi Arabia Chapter</h1>
                                    <p id='lato-regular' style={{ textAlign: 'justify', marginBottom: '20px' }}>Cost Umbrella recently had the privilege of hosting a highly engaging <strong style={{ color: '#68B345' }}>Continuing Professional Development (CPD) session in Jeddah, Saudi Arabia,</strong> aimed at enhancing knowledge and skills in contract management. The session, titled <strong style={{ color: '#68B345' }}>“FIDIC Contracts: Prolongation Costs, Entitlement, and Assessment”,</strong> took place at the prestigious <strong style={{ color: '#68B345' }}>Narsis Alhamra Hotel</strong> and was attended by a diverse group of professionals from the construction and engineering industries.</p>
                                    <Link
                                        className="costumbrella-global-cta costumbrella-global-cta-bold costumbrella-global-cta-sml  costumbrella-global-cta"
                                        to="/CPD/Saudi-Arabia"
                                        style={{ color: '#0175A6' }}
                                    >
                                        See more
                                    </Link>

                                    <div style={{ borderTop: '2px solid #dad8cc' }}>
                                        <h1 style={{ marginTop: '2rem', color: '#1975B9' }} id='lato-bold'>Pakistan Chapter</h1>
                                        <p id='lato-regular' style={{ textAlign: 'justify', marginBottom: '20px' }}>
                                            As part of our continuous effort to support professional growth and promote industry excellence, <strong style={{ color: '#68B345' }}>Cost Umbrella</strong> recently organized a comprehensive <strong style={{ color: '#68B345' }}>Quality Management (QC/QA) event in Islamabad, Pakistan.</strong> The event was held at the modern and vibrant Loomnest | Coworking Spaces, providing a dynamic environment for attendees to engage with key quality control and assurance topics.
                                        </p>
                                        <Link
                                            className="costumbrella-global-cta costumbrella-global-cta-bold costumbrella-global-cta-sml  costumbrella-global-cta"
                                            to="/CPD/Pakistan"
                                            style={{ color: '#0175A6' }}
                                        >
                                            See more
                                        </Link>
                                    </div>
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
                                                src={Img2}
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

export default CPD