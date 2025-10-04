
import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../../index.css'
import CPDImg from '../../assets/Images/CPD-Img.png';
import Img2 from '../../assets/Images/CPD/PK-IMG1.jpg'
import Img4 from '../../assets/Images/CPD/PK-IMG2.jpg'

function Pakistani() {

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
                                <h1 id='lato-bold' style={{ textAlign: 'center' }}>Pakistan</h1>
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
                                    <h1 id='lato-bold' style={{ color: '#1975B9' }}>Pakistan Chapter</h1>
                                    <p className="editor-emphasized" id='lato-bold'
                                        style={{ textAlign: 'justify' }}
                                    >
                                        Ensuring Project Success: Highlights from the QC/QA Session
                                    </p>

                                    <p id='lato-regular' style={{ textAlign: 'justify', marginBottom: '20px' }}>
                                        As part of our continuous effort to support professional growth and promote industry excellence, <strong style={{ color: '#68B345' }}>Cost Umbrella</strong> recently organized a comprehensive <strong style={{ color: '#68B345' }}>Quality Management (QC/QA) event in Islamabad, Pakistan.</strong> The event was held at the modern and vibrant Loomnest | Coworking Spaces, providing a dynamic environment for attendees to engage with key quality control and assurance topics.
                                    </p>

                                    <div className="wp-block-columns westkpwloon-images">
                                       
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

                                    <h4 id='lato-bold' style={{ marginTop: '2rem', color: '#1975B9' }}>Focus of the Event:</h4>

                                    <p id='lato-regular' style={{ textAlign: 'justify', marginBottom: '20px' }}>
                                        The event was designed to give professionals across the construction and engineering industries a deep dive into <strong style={{ color: '#68B345' }}>Quality Control (QC) and Quality Assurance (QA)</strong> processes. The aim was to equip participants with the knowledge and skills necessary to implement effective QC/QA systems that meet both local and international standards, ensuring quality at every stage of the project lifecycle.</p>

                                    <h4 id='lato-bold' style={{ marginTop: '2rem', color: '#1975B9' }}>Key Highlights:</h4>
                                    <p id='lato-bold' style={{ color: '#0175A6' }}>
                                        1.	In-Depth QC/QA Frameworks:
                                    </p>
                                    <p id='lato-regular' style={{ marginBottom: '20px' }}>The event featured
                                        The session began by laying a strong foundation of the fundamental principles of Quality Management. Topics such as <strong style={{ color: '#68B345' }}>ISO standards, compliance requirements, and best practices</strong> in QC/QA were explored, providing participants with a robust understanding of quality protocols and how to maintain them across projects.
                                    </p>
                                    <p id='lato-bold' style={{ color: '#0175A6' }}>
                                        2.	Practical Implementation:
                                    </p>
                                    <p id='lato-regular' style={{ marginBottom: '20px' }}>The event featured
                                        The event didn’t just focus on theory; it provided actionable insights on how to apply QC/QA frameworks in real-world scenarios. Participants learned how to create quality management plans, conduct audits, and set up performance indicators to track and improve quality on ongoing and future projects.
                                    </p>
                                    <p id='lato-bold' style={{ color: '#0175A6' }}>
                                        3.	Workshops and Case Studies:
                                    </p>
                                    <p id='lato-regular' style={{ marginBottom: '20px' }}>The event featured
                                        A key highlight of the event was the hands-on workshops, where attendees could work through real-world case studies and simulate quality management strategies. These interactive sessions helped professionals understand how to proactively address quality issues before they escalate, ensuring project success.
                                    </p>
                                    <p id='lato-bold' style={{ color: '#0175A6' }}>
                                        4.	Collaboration and Networking:
                                    </p>
                                    <p id='lato-regular' style={{ marginBottom: '20px' }}>The event featured
                                        The atmosphere at <strong style={{ color: '#68B345' }}>Loomnest | Coworking Spaces</strong> encouraged collaboration and networking. Attendees from diverse fields within construction and engineering shared insights, discussed common challenges, and formed new professional relationships that could lead to future partnerships and collaborations.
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

export default Pakistani