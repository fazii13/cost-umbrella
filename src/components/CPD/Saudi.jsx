
import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../../index.css'
import CPDImg from '../../assets/Images/CPD-Img.png';
import Img2 from '../../assets/Images/CPD/Img-2.jpg'
import Img3 from '../../assets/Images/CPD/Img-3.jpg'
import Img4 from '../../assets/Images/CPD/Img-4.jpg'

function Saudi() {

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
                                <h1 id='lato-bold' style={{ textAlign: 'center' }}>Saudi Arbia</h1>
                                <nav aria-label="breadcrumb" style={{ display: 'flex', justifyContent: 'center' }}>
                                    <ol className="breadcrumb" style={{ color: 'white' }}>
                                        <li className="breadcrumb-item">
                                            <Link to="/" style={{ color: 'white' }}>Home</Link>
                                        </li>
                                        <span style={{ color: 'white', margin: '0 8px' }}>/</span> {/* Slash styled inline */}
                                        <li className="breadcrumb-item active" aria-current="page" style={{ color: 'white' }}><Link to="/CPD" style={{ color: 'white' }}>CPD</Link></li>
                                    </ol>
                                </nav>
                            </div>
                        </div>


                        <div className="costumbrella-page-content">
                            <div className="costumbrella-content-container costumbrella-content-container-narrow">
                                <div className="costumbrella-main-content">

                                    <h1 id='lato-bold' style={{ color: '#1975B9' }}>Saudi Arabia Chapter</h1>
                                    <div className="costumbrella-custom-block block-intro-text" style={{ marginTop: "2.5rem" }}>
                                        <p className="editor-emphasized" id='lato-bold'
                                            style={{ textAlign: 'justify' }}
                                        >
                                            FIDIC Contracts – Prolongation Costs, Entitlement, and Assessment
                                        </p>
                                    </div>
                                    <p id='lato-regular' style={{ textAlign: 'justify', marginBottom: '20px' }}>Cost Umbrella recently had the privilege of hosting a highly engaging <strong style={{ color: '#68B345' }}>Continuing Professional Development (CPD) session in Jeddah, Saudi Arabia,</strong> aimed at enhancing knowledge and skills in contract management. The session, titled <strong style={{ color: '#68B345' }}>“FIDIC Contracts: Prolongation Costs, Entitlement, and Assessment”,</strong> took place at the prestigious <strong style={{ color: '#68B345' }}>Narsis Alhamra Hotel</strong> and was attended by a diverse group of professionals from the construction and engineering industries.</p>
                                    <div className="wp-block-columns westkpwloon-images">
                                        <div className="wp-block-column">
                                            <figure className="wp-block-image size-large">
                                                <img
                                                    src={Img3}
                                                    alt=""
                                                    className="wp-image-110425"
                                                />
                                            </figure>
                                        </div>
                                        <div className="wp-block-column">
                                            <figure className="wp-block-image size-large is-resized">
                                                <img
                                                    loading="lazy"
                                                    src={Img2}
                                                    alt="Image source: https://www.westkowloon.hk/en/"
                                                    className="wp-image-110428"
                                                    width={725}
                                                    height="407.8125"
                                                />
                                            </figure>
                                            <p />
                                        </div>
                                    </div>


                                    <h4 id='lato-bold' style={{ marginTop: '2rem', color: '#1975B9' }}>The Event in Focus:</h4>

                                    <p id='lato-regular' style={{ textAlign: 'justify', marginBottom: '20px' }}>The CPD session focused on providing in-depth knowledge and practical tools related to prolongation costs, entitlements, and assessment methods within <strong style={{ color: '#68B345' }}>FIDIC contracts.</strong> This topic is of particular importance for professionals involved in large-scale construction projects, where understanding the nuances of contract management can significantly impact project success.</p>

                                    <h4 id='lato-bold' style={{ marginTop: '2rem', color: '#1975B9' }}>Key Highlights of the CPD Event:</h4>
                                    <p id='lato-bold' style={{ marginTop: '2rem', color: '#0175A6' }}>
                                        1.	Interactive Learning:
                                    </p>
                                    <p id='lato-regular' style={{ textAlign: 'justify', marginBottom: '20px' }}>Attendees were able to engage in detailed discussions around the complexities of <strong style={{ color: '#68B345' }}>FIDIC contracts.</strong> The session addressed critical areas such as:</p>
                                    <p>
                                        <strong>•</strong> Understanding <strong style={{ color: '#68B345' }}>prolongation costs</strong> and the correct approach to claim them.
                                    </p>
                                    <p>
                                        <strong>•</strong> Determining contractor <strong style={{ color: '#68B345' }}>entitlements</strong> under FIDIC agreements.
                                    </p>
                                    <p>
                                        <strong>•</strong> Practical methods of assessing these claims to ensure contractual compliance and effective cost control.
                                    </p>

                                    <p id='lato-bold' style={{ marginTop: '2rem', color: '#0175A6' }}>
                                        2. Expert-Led Presentations:
                                    </p>

                                    <p id='lato-regular' style={{ marginBottom: '20px' }}>The event featured presentations from industry experts with years of experience in contract management and FIDIC frameworks. These experts provided valuable insights, offering real-world examples that highlighted the importance of accurate cost and entitlement assessments in avoiding disputes and delays.</p>

                                    <p id='lato-bold' style={{ marginTop: '2rem', color: '#0175A6' }}>
                                        3. Hands-On Case Studies:
                                    </p>

                                    <p id='lato-regular' style={{ textAlign: 'justify', marginBottom: '20px' }}>
                                        Participants were introduced to case studies that allowed them to see how theoretical knowledge of FIDIC contract clauses can be applied in real-world scenarios. This practical approach ensured that the learning was not only informative but also actionable for day-to-day project management.
                                    </p>

                                    <p id='lato-bold' style={{ marginTop: '2rem', color: '#0175A6' }}>
                                        4. Networking and Collaboration:
                                    </p>

                                    <p id='lato-regular' style={{ textAlign: 'justify', marginBottom: '20px' }}>
                                        The CPD session also served as an excellent networking platform. Participants had the chance to meet like-minded professionals from various sectors of the construction and engineering industries, exchange ideas, and discuss challenges related to contract management.
                                    </p>

                                    <div className="wp-block-columns westkpwloon-images">
                                        <div className="wp-block-column">
                                            <figure className="wp-block-image size-large">
                                                <img
                                                    src={Img4}
                                                    alt=""
                                                    className="wp-image-110425"
                                                />
                                            </figure>
                                        </div>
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
                                        <div className="sidebar-item" style={{ marginTop: '2rem' }}>
                                            <div className="sidebar-item side-project-services">
                                                <h2
                                                    id="lato-bold"
                                                    style={{
                                                        margin: '0',
                                                        color: '#0175A6',
                                                        borderBottom: 'solid 1px',
                                                        marginBottom: '20px',
                                                        padding: '5px 2px',
                                                    }}
                                                >
                                                    Services
                                                </h2>

                                                <ul className="side-project-services-list">
                                                    <li className="side-project-services-item">
                                                        <Link to="/services-details/program/project-management" style={{ color: '#68B345' }}>
                                                            Program / Project Management{" "}
                                                        </Link>
                                                    </li>
                                                    <li className="side-project-services-item">
                                                        <Link to="/services-details/capital-budgeting" style={{ color: '#68B345' }}>
                                                            Capital Budgeting{" "}
                                                        </Link>
                                                    </li>
                                                    <li className="side-project-services-item">
                                                        <Link to="/services-details/quantity-surveying" style={{ color: '#68B345' }}>
                                                            Quantity Surveying (BOQ){" "}
                                                        </Link>
                                                    </li>
                                                    <li className="side-project-services-item">
                                                        <Link to="/services-details/procurement" style={{ color: '#68B345' }}>
                                                            Procurement{" "}
                                                        </Link>
                                                    </li>
                                                    <li className="side-project-services-item">
                                                        <Link to="/services-details/software-training" style={{ color: '#68B345' }}>
                                                            Software Training & Database{" "}
                                                        </Link>
                                                    </li>
                                                    <li className="side-project-services-item">
                                                        <Link to="/services-details/contract-management" style={{ color: '#68B345' }}>
                                                            Contract Management{" "}
                                                        </Link>
                                                    </li>
                                                    <li className="side-project-services-item">
                                                        <Link to="/services-details/project-control" style={{ color: '#68B345' }}>
                                                            Project Control / Procurement{" "}
                                                        </Link>
                                                    </li>
                                                    <li className="side-project-services-item">
                                                        <Link to="/services-details/cost-management" style={{ color: '#68B345' }}>
                                                            Cost Management (Tendering & Scheduling){" "}
                                                        </Link>
                                                    </li>
                                                    <li className="side-project-services-item">
                                                        <Link to="/services-details/value-engineering" style={{ color: '#68B345' }}>
                                                            Value Engineering
                                                        </Link>
                                                    </li>
                                                    <li className="side-project-services-item">
                                                        <Link to="/services-details/lifecycle-costing" style={{ color: '#68B345' }}>
                                                            Lifecycle Costing (LCC)
                                                        </Link>
                                                    </li>
                                                    <li className="side-project-services-item">
                                                        <Link to="/services-details/architecture&management" style={{ color: '#68B345' }}>
                                                            CDM Architecture & Cost Management
                                                        </Link>
                                                    </li>
                                                    <li className="side-project-services-item">
                                                        <Link to="/services-details/building-surveying" style={{ color: '#68B345' }}>
                                                            Building Surveying
                                                        </Link>
                                                    </li>
                                                    <li className="side-project-services-item">
                                                        <Link to="/services-details/PPP/P3" style={{ color: '#68B345' }}>
                                                            PPP/P3 Advisory
                                                        </Link>
                                                    </li>
                                                    <li className="side-project-services-item">
                                                        <Link to="/services-details/BIM-management" style={{ color: '#68B345' }}>
                                                            BIM Management
                                                        </Link>
                                                    </li>
                                                    <li className="side-project-services-item">
                                                        <Link to="/services-details/construction-management" style={{ color: '#68B345' }}>
                                                            Construction Management
                                                        </Link>
                                                    </li>
                                                    <li className="side-project-services-item">
                                                        <Link to="/services-details/carbon-emission" style={{ color: '#68B345' }}>
                                                            Carbon Emission
                                                        </Link>
                                                    </li>
                                                </ul>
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

export default Saudi