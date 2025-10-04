import React, { useEffect } from 'react';
import image1 from '../../assets/Images/services/Program-Management-Project-Management.png'
import image2 from '../../assets/Images/services/Capital-Budgeting.png'
import image3 from '../../assets/Images/services/Quantity-Surveying-2.png'
import image4 from '../../assets/Images/services/Procurement.png'
import image5 from '../../assets/Images/services/Software-Training.png'
import image6 from '../../assets/Images/services/contract-02.png'
import image7 from '../../assets/Images/services/Project-Control.png'
import image8 from '../../assets/Images/services/Cost-Management.png'
import image9 from '../../assets/Images/services/Value-Engineering.png'
import image10 from '../../assets/Images/services/lifecycle.png'
import image11 from '../../assets/Images/services/CDM.png'
import image12 from '../../assets/Images/services/Building-Surveying.png'
import image13 from '../../assets/Images/services/Public-Private.png'
import image14 from '../../assets/Images/services/BIM.png'
import image15 from '../../assets/Images/services/Construction-Management.png'
import image16 from '../../assets/Images/services/Carbon-Emission.png'
import image17 from '../../assets/Images/services/Integrated Project Performance Audits.png'
import image18 from '../../assets/Images/services/Valuation & Advisory.png'
import image19 from '../../assets/Images/services/Governance & SOP Consultancy.png'
import image20 from '../../assets/Images/services/Real Estate Optimization & Strategy.png'
import { Link } from 'react-router-dom';
import { initJQueryFunctions } from '../../scripts/main.js';

const MainService = () => {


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
            <div className="wrap" role="document">
                <div className="content">
                    <main className="main">
                        <div className="msp-header costumbrella-msp-header">
                            <input type="hidden" id="filterset" defaultValue="" />
                            <div className="costumbrella-msp-header-container">
                                <h1 id='lato-regular'>Services</h1>
                                <div className="msp-text">
                                    <div className="msp-text-column msp-text1">
                                        <h2 id='lato-regular' style={{ textAlign: 'left' }}>
                                            At Cost Umbrella, we offer an extensive suite of professional services aimed at delivering precision, efficiency, and exceptional value.
                                        </h2>
                                    </div>
                                    <div className="msp-text-column msp-text2">
                                        <p id='lato-regular' style={{ textAlign: 'justify' }}>
                                            Our expertise spans Project Management, Feasibility Services, Quantity Surveying, Procurement, Contract Management, Risk Management, Cost Management, Value Engineering, Lifecycle Costing, and BIM Management, among others. We are dedicated to providing bespoke solutions that are strategically aligned with your objectives, ensuring optimal project performance and cost efficiency at every stage of the process.tailored solutions that not only meet but
                                            exceed expectations.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="container-fluid msp-grid-container" style={{ display: 'block' }}>
                            <div className="resturn-message-container">
                                <span className="return-message" />
                            </div>
                            <div id="msp-grid" className="row g-1">
                                <div
                                    postid={6373}
                                    className="col-lg-3 col-sm-12 col-md-4 msp-grid-item"
                                >
                                    <div className="msp-grid-content">
                                        <Link to="/services-details/program/project-management">
                                            <div
                                                className="msp-image"
                                                style={{
                                                    backgroundImage: `url(${image1})`,
                                                }}
                                            />
                                            <h3 id='lato-bold'>Project Management / Program Management</h3>
                                        </Link>
                                    </div>
                                </div>
                                <div
                                    postid={2567}
                                    className="col-lg-3 col-sm-12 col-md-4 msp-grid-item"
                                >
                                    <div className="msp-grid-content">
                                        <Link to="/services-details/cost-management">
                                            <div
                                                className="msp-image"
                                                style={{
                                                    backgroundImage: `url(${image8})`,
                                                }}
                                            />
                                            <h3 id='lato-bold'>Cost Management</h3>
                                        </Link>
                                    </div>
                                </div>
                                <div
                                    postid={2766}
                                    className="col-lg-3 col-sm-12 col-md-4 msp-grid-item"
                                >
                                    <div className="msp-grid-content">
                                        <Link to="/services-details/contract-management">
                                            <div
                                                className="msp-image"
                                                style={{
                                                    backgroundImage: `url(${image6})`,
                                                }}
                                            />
                                            <h3 id='lato-bold'>Contract Management</h3>
                                        </Link>
                                    </div>
                                </div>
                                <div
                                    postid={2563}
                                    className="col-lg-3 col-sm-12 col-md-4 msp-grid-item"
                                >
                                    <div className="msp-grid-content">
                                        <Link to="/services-details/project-control">
                                            <div
                                                className="msp-image"
                                                style={{
                                                    backgroundImage: `url(${image7})`,
                                                }}
                                            />
                                            <h3 id='lato-bold'>Project Control and Risk Management</h3>
                                        </Link>
                                    </div>
                                </div>
                                <div
                                    postid={2523}
                                    className="col-lg-3 col-sm-12 col-md-4 msp-grid-item"
                                >
                                    <div className="msp-grid-content">
                                        <Link to="/services-details/feasibility">
                                            <div
                                                className="msp-image"
                                                style={{
                                                    backgroundImage: `url(${image2})`,
                                                }}
                                            />
                                            <h3 id='lato-bold'>Feasibility and Financial modelling</h3>
                                        </Link>
                                    </div>
                                </div>
                                <div
                                    postid={32764}
                                    className="col-lg-3 col-sm-12 col-md-4 msp-grid-item"
                                >
                                    <div className="msp-grid-content">
                                        <Link to="/services-details/quantity-surveying">
                                            <div
                                                className="msp-image"
                                                style={{
                                                    backgroundImage: `url(${image3})`,
                                                }}
                                            />
                                            <h3 id='lato-bold'>Quantity Sureveying (BOQ)</h3>
                                        </Link>
                                    </div>
                                </div>
                                <div
                                    postid={2567}
                                    className="col-lg-3 col-sm-12 col-md-4 msp-grid-item"
                                >
                                    <div className="msp-grid-content">
                                        <Link to="/services-details/value-engineering">
                                            <div
                                                className="msp-image"
                                                style={{
                                                    backgroundImage: `url(${image9})`,
                                                }}
                                            />
                                            <h3 id='lato-bold'>Value Engineering
                                            </h3>
                                        </Link>
                                    </div>
                                </div>
                                <div
                                    postid={2567}
                                    className="col-lg-3 col-sm-12 col-md-4 msp-grid-item"
                                >
                                    <div className="msp-grid-content">
                                        <Link to="/services-details/lifecycle-costing">
                                            <div
                                                className="msp-image"
                                                style={{
                                                    backgroundImage: `url(${image10})`,
                                                }}
                                            />
                                            <h3 id='lato-bold'>Lifecycle Costing (LCC)
                                            </h3>
                                        </Link>
                                    </div>
                                </div>
                                <div
                                    postid={2567}
                                    className="col-lg-3 col-sm-12 col-md-4 msp-grid-item"
                                >
                                    <div className="msp-grid-content">
                                        <Link to="/services-details/Integrated-Project-Performance">
                                            <div
                                                className="msp-image"
                                                style={{
                                                    backgroundImage: `url(${image17})`,
                                                }}
                                            />
                                            <h3 id='lato-bold'>Integrated Project Performance Audits
                                            </h3>
                                        </Link>
                                    </div>
                                </div>
                                <div
                                    postid={2567}
                                    className="col-lg-3 col-sm-12 col-md-4 msp-grid-item"
                                >
                                    <div className="msp-grid-content">
                                        <Link to="/services-details/Valuation-Advisory">
                                            <div
                                                className="msp-image"
                                                style={{
                                                    backgroundImage: `url(${image18})`,
                                                }}
                                            />
                                            <h3 id='lato-bold'>Valuation & Advisory
                                            </h3>
                                        </Link>
                                    </div>
                                </div>
                                <div
                                    postid={2567}
                                    className="col-lg-3 col-sm-12 col-md-4 msp-grid-item"
                                >
                                    <div className="msp-grid-content">
                                        <Link to="/services-details/Governance-Consultancy">
                                            <div
                                                className="msp-image"
                                                style={{
                                                    backgroundImage: `url(${image19})`,
                                                }}
                                            />
                                            <h3 id='lato-bold'>Governance & SOP Consultancy
                                            </h3>
                                        </Link>
                                    </div>
                                </div>
                                <div
                                    postid={2567}
                                    className="col-lg-3 col-sm-12 col-md-4 msp-grid-item"
                                >
                                    <div className="msp-grid-content">
                                        <Link to="/services-details/Real-Estate-Optimization">
                                            <div
                                                className="msp-image"
                                                style={{
                                                    backgroundImage: `url(${image20})`,
                                                }}
                                            />
                                            <h3 id='lato-bold'>Real Estate Optimization & Strategy
                                            </h3>
                                        </Link>
                                    </div>
                                </div>
                                <div
                                    postid={2567}
                                    className="col-lg-3 col-sm-12 col-md-4 msp-grid-item"
                                >
                                    <div className="msp-grid-content">
                                        <Link to="/services-details/PPP/P3">
                                            <div
                                                className="msp-image"
                                                style={{
                                                    backgroundImage: `url(${image13})`,
                                                }}
                                            />
                                            <h3 id='lato-bold'>PPP/P3 Advisory</h3>
                                        </Link>
                                    </div>
                                </div>
                                <div
                                    postid={33027}
                                    className="col-lg-3 col-sm-12 col-md-4 msp-grid-item"
                                >
                                    <div className="msp-grid-content">
                                        <Link to="/services-details/procurement">
                                            <div
                                                className="msp-image"
                                                style={{
                                                    backgroundImage: `url(${image4})`,
                                                }}
                                            />
                                            <h3 id='lato-bold'>Procurement</h3>
                                        </Link>
                                    </div>
                                </div>
                                <div
                                    postid={2567}
                                    className="col-lg-3 col-sm-12 col-md-4 msp-grid-item"
                                >
                                    <div className="msp-grid-content">
                                        <Link to="/services-details/construction-management">
                                            <div
                                                className="msp-image"
                                                style={{
                                                    backgroundImage: `url(${image15})`,
                                                }}
                                            />
                                            <h3 id='lato-bold'>Construction Management
                                            </h3>
                                        </Link>
                                    </div>
                                </div>
                                <div
                                    postid={2567}
                                    className="col-lg-3 col-sm-12 col-md-4 msp-grid-item"
                                >
                                    <div className="msp-grid-content">
                                        <Link to="/services-details/architecture&management">
                                            <div
                                                className="msp-image"
                                                style={{
                                                    backgroundImage: `url(${image11})`,
                                                }}
                                            />
                                            <h3 id='lato-bold'>CDM Architecture & Cost Management
                                            </h3>
                                        </Link>
                                    </div>
                                </div>
                                <div
                                    postid={2567}
                                    className="col-lg-3 col-sm-12 col-md-4 msp-grid-item"
                                >
                                    <div className="msp-grid-content">
                                        <Link to="/services-details/building-surveying">
                                            <div
                                                className="msp-image"
                                                style={{
                                                    backgroundImage: `url(${image12})`,
                                                }}
                                            />
                                            <h3 id='lato-bold'>Building Surveying
                                            </h3>
                                        </Link>
                                    </div>
                                </div>
                                <div
                                    postid={2567}
                                    className="col-lg-3 col-sm-12 col-md-4 msp-grid-item"
                                >
                                    <div className="msp-grid-content">
                                        <Link to="/services-details/BIM-management">
                                            <div
                                                className="msp-image"
                                                style={{
                                                    backgroundImage: `url(${image14})`,
                                                }}
                                            />
                                            <h3 id='lato-bold'>BIM Management
                                            </h3>
                                        </Link>
                                    </div>
                                </div>
                                <div
                                    postid={2567}
                                    className="col-lg-3 col-sm-12 col-md-4 msp-grid-item"
                                >
                                    <div className="msp-grid-content">
                                        <Link to="/services-details/carbon-emission">
                                            <div
                                                className="msp-image"
                                                style={{
                                                    backgroundImage: `url(${image16})`,
                                                }}
                                            />
                                            <h3 id='lato-bold'>Carbon Emission
                                            </h3>
                                        </Link>
                                    </div>
                                </div>
                                <div
                                    postid={2545}
                                    className="col-lg-3 col-sm-12 col-md-4 msp-grid-item"
                                >
                                    <div className="msp-grid-content">
                                        <Link to="/services-details/software-training">
                                            <div
                                                className="msp-image"
                                                style={{
                                                    backgroundImage: `url(${image5})`,
                                                }}
                                            />
                                            <h3 id='lato-bold'>Software Training</h3>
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

export default MainService