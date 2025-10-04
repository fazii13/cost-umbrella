import React, { useEffect } from 'react'
import $ from 'jquery';
import image from '../../assets/Images/services/Integrated Project Performance Audits.png'
import { Link } from 'react-router-dom';
const DetailedService17 = () => {

    useEffect(() => {
        // Add jQuery logic after component mounts
        $('.msp-filters .filter, .press-releases-filter-set .filter').each(function () {
            $(this).on('click', function () {
                if ($(this).hasClass('expand-filter')) {
                    $(this).removeClass('expand-filter');
                } else {
                    $('.filter').removeClass('expand-filter');
                    $(this).addClass('expand-filter');
                }
            });
        });

        // Document click listener to close filters
        $(document).on('click', function (e) {
            if (!$(e.target).is('.filter-title')) {
                $('.filter').removeClass('expand-filter');
            }
        });

        // Cleanup function to remove event listeners on component unmount
        return () => {
            $('.msp-filters .filter, .press-releases-filter-set .filter').off('click');
            $(document).off('click');
        };
    }, []);

    useEffect(() => {
        // Scroll to top when the component mounts
        window.scrollTo(0, 0);
    }, []);

    return (
        <>
            <div className="wrap" role="document">
                <div className="content">
                    <main className="main">
                        <div className="msp-header costumbrella-msp-header msp-single-header">
                            <div className="costumbrella-msp-header-container">
                                <h1 id='lato-bold'>Integrated Project Performance Audits</h1>
                                <div className="msp-filters">
                                    <h3 className="filter-label" id='lato-regular'>Select by services:</h3>
                                    <div className="filter">
                                        <div className="filter-dropdown">
                                            <h3 className="filter-title serviceswqq" id='lato-bold'>Service</h3>
                                            <div className="filter-wrapper">
                                                <div className="filter-list-container">
                                                    <ul className="filter-list">
                                                        <li className="filter-item">
                                                            <Link to="/services-details/program/project-management">
                                                                {" "}
                                                                <h3
                                                                    id={6373}
                                                                    className=" filter-parent"
                                                                    type="serviceswqq"
                                                                    posttype=""
                                                                >
                                                                    Program / Project Management
                                                                </h3>
                                                            </Link>{" "}
                                                        </li>
                                                        <li className="filter-item">
                                                            <Link to="/services-details/cost-management">
                                                                {" "}
                                                                <h3
                                                                    id={6377}
                                                                    className=" filter-parent"
                                                                    type="serviceswqq"
                                                                    posttype=""
                                                                >
                                                                    Cost Management
                                                                </h3>
                                                            </Link>{" "}
                                                        </li>
                                                        <li className="filter-item">
                                                            <Link to="/services-details/contract-management">
                                                                {" "}
                                                                <h3
                                                                    id={33027}
                                                                    className=" filter-parent"
                                                                    type="serviceswqq"
                                                                    posttype=""
                                                                >
                                                                    Contract Management
                                                                </h3>
                                                            </Link>{" "}

                                                        </li>
                                                        <li className="filter-item">
                                                            <Link to="/services-details/project-control">
                                                                {" "}
                                                                <h3
                                                                    id={6373}
                                                                    className=" filter-parent"
                                                                    type="serviceswqq"
                                                                    posttype=""
                                                                >
                                                                    Control and Risk Management
                                                                </h3>
                                                            </Link>{" "}
                                                        </li>
                                                        <li className="filter-item">
                                                            <Link to="/services-details/feasibility">
                                                                {" "}
                                                                <h3
                                                                    id={6377}
                                                                    className=" filter-parent"
                                                                    type="serviceswqq"
                                                                    posttype=""
                                                                >
                                                                    Feasibility Services
                                                                </h3>
                                                            </Link>{" "}
                                                        </li>
                                                        <li className="filter-item">
                                                            <Link to="/services-details/quantity-surveying">
                                                                {" "}
                                                                <h3
                                                                    id={34730}
                                                                    className=" filter-parent"
                                                                    type="serviceswqq"
                                                                    posttype=""
                                                                >
                                                                    Quantity Surveying (BOQ)
                                                                </h3>
                                                            </Link>{" "}
                                                        </li>
                                                        <li className="filter-item">
                                                            <Link to="/services-details/value-engineering">
                                                                {" "}
                                                                <h3
                                                                    id={6373}
                                                                    className=" filter-parent"
                                                                    type="serviceswqq"
                                                                    posttype=""
                                                                >
                                                                    Value Engineering (VE)

                                                                </h3>
                                                            </Link>{" "}
                                                        </li>
                                                        <li className="filter-item">
                                                            <Link to="/services-details/lifecycle-costing">
                                                                {" "}
                                                                <h3
                                                                    id={6377}
                                                                    className=" filter-parent"
                                                                    type="serviceswqq"
                                                                    posttype=""
                                                                >
                                                                    Lifecycle Costing (LCC)

                                                                </h3>
                                                            </Link>{" "}
                                                        </li>
                                                        <li className="filter-item">
                                                            <Link to="/services-details/Integrated-Project-Performance">
                                                                {" "}
                                                                <h3
                                                                    id={6377}
                                                                    className=" filter-parent"
                                                                    type="serviceswqq"
                                                                    posttype=""
                                                                >
                                                                    Project Performance Audits

                                                                </h3>
                                                            </Link>{" "}
                                                        </li>
                                                        <li className="filter-item">
                                                            <Link to="/services-details/Valuation-Advisory">
                                                                {" "}
                                                                <h3
                                                                    id={6377}
                                                                    className=" filter-parent"
                                                                    type="serviceswqq"
                                                                    posttype=""
                                                                >
                                                                    Valuation & Advisory

                                                                </h3>
                                                            </Link>{" "}
                                                        </li>
                                                        <li className="filter-item">
                                                            <Link to="/services-details/Governance-Consultancy">
                                                                {" "}
                                                                <h3
                                                                    id={6377}
                                                                    className=" filter-parent"
                                                                    type="serviceswqq"
                                                                    posttype=""
                                                                >
                                                                    Governance & SOP Consultancy

                                                                </h3>
                                                            </Link>{" "}
                                                        </li>
                                                        <li className="filter-item">
                                                            <Link to="/services-details/Real-Estate-Optimization">
                                                                {" "}
                                                                <h3
                                                                    id={6377}
                                                                    className=" filter-parent"
                                                                    type="serviceswqq"
                                                                    posttype=""
                                                                >
                                                                    Real Estate Optimization & Strategy

                                                                </h3>
                                                            </Link>{" "}
                                                        </li>
                                                        <li className="filter-item">
                                                            <Link to="/services-details/PPP/P3">
                                                                {" "}
                                                                <h3
                                                                    id={6377}
                                                                    className=" filter-parent"
                                                                    type="serviceswqq"
                                                                    posttype=""
                                                                >
                                                                    PPP/P3 Advisory Services
                                                                </h3>
                                                            </Link>{" "}
                                                        </li>
                                                        <li className="filter-item">
                                                            <Link to="/services-details/procurement">
                                                                {" "}
                                                                <h3
                                                                    id={3253}
                                                                    className=" filter-parent"
                                                                    type="serviceswqq"
                                                                    posttype=""
                                                                >
                                                                    Procurement
                                                                </h3>
                                                            </Link>{" "}
                                                            <div
                                                                className="child-list"
                                                                style={{ display: "block" }}
                                                            ></div>
                                                        </li>
                                                        <li className="filter-item">
                                                            <Link to="/services-details/construction-management">
                                                                {" "}
                                                                <h3
                                                                    id={33027}
                                                                    className=" filter-parent"
                                                                    type="serviceswqq"
                                                                    posttype=""
                                                                >
                                                                    Construction Management
                                                                </h3>
                                                            </Link>{" "}

                                                        </li>
                                                        <li className="filter-item">
                                                            <Link to="/services-details/architecture&management">
                                                                {" "}
                                                                <h3
                                                                    id={34730}
                                                                    className=" filter-parent"
                                                                    type="serviceswqq"
                                                                    posttype=""
                                                                >
                                                                    CDM Architecture & Cost Management

                                                                </h3>
                                                            </Link>{" "}
                                                        </li>
                                                        <li className="filter-item">
                                                            <Link to="/services-details/building-surveying">
                                                                {" "}
                                                                <h3
                                                                    id={3253}
                                                                    className=" filter-parent"
                                                                    type="serviceswqq"
                                                                    posttype=""
                                                                >
                                                                    Building Surveying
                                                                </h3>
                                                            </Link>{" "}
                                                            <div
                                                                className="child-list"
                                                                style={{ display: "block" }}
                                                            ></div>
                                                        </li>
                                                        <li className="filter-item">
                                                            <Link to="/services-details/BIM-management">
                                                                {" "}
                                                                <h3
                                                                    id={33516}
                                                                    className=" filter-parent"
                                                                    type="serviceswqq"
                                                                    posttype=""

                                                                >
                                                                    BIM Management
                                                                </h3>
                                                            </Link>{" "}
                                                            <div
                                                                className="child-list"
                                                                style={{ display: "block" }}
                                                            ></div>
                                                        </li>
                                                        <li className="filter-item">
                                                            <Link to="/services-details/carbon-emission">
                                                                {" "}
                                                                <h3
                                                                    id={6373}
                                                                    className=" filter-parent"
                                                                    type="serviceswqq"
                                                                    posttype=""
                                                                >
                                                                    Carbon Emission Management

                                                                </h3>
                                                            </Link>{" "}
                                                        </li>
                                                        <li className="filter-item">
                                                            <Link to="/services-details/software-training">
                                                                {" "}
                                                                <h3
                                                                    id={33516}
                                                                    className=" filter-parent"
                                                                    type="serviceswqq"
                                                                    posttype=""

                                                                >
                                                                    Software Training
                                                                </h3>
                                                            </Link>{" "}
                                                            <div
                                                                className="child-list"
                                                                style={{ display: "block" }}
                                                            ></div>
                                                        </li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div
                            className="msp-featured-image"
                            style={{
                                backgroundImage: `url(${image})`,
                            }}
                        />
                        <div className="costumbrella-page-content">
                            <div className="costumbrella-content-container costumbrella-content-container-narrow">
                                <div className="costumbrella-main-content" style={{ textAlign: 'justify' }}>
                                    <p id='lato-regular'>
                                        At Cost Umbrella, our Integrated Project Performance Audits offer a comprehensive evaluation of project health across key performance areas, ensuring alignment with cost, schedule, and quality objectives. Our audits are designed to identify risks early, enabling corrective actions and maintaining project trajectory.
                                    </p>
                                    <h4 id='lato-bold' style={{ marginTop: '2rem', color: '#1975B9' }}>
                                        Key Components:
                                    </h4>
                                    <p id='lato-regular' style={{ marginBottom: '2rem' }}>
                                        <p id='lato-regular'>
                                            <strong style={{ color: '#68B345' }}>Project Performance Analysis:</strong> We perform detailed assessments of project progress using Earned Value Management (EVM) techniques, focusing on key metrics like Cost Performance Index (CPI) and Schedule Performance Index (SPI). This provides a clear understanding of how projects are adhering to time and cost baselines.
                                        </p>
                                        <p id='lato-regular'>
                                            <strong style={{ color: '#68B345' }}>Quality Control Audits:</strong> Our experts review project deliverables to ensure they meet quality standards and industry benchmarks (ISO, RICS). We identify potential issues and offer recommendations to bridge gaps, ensuring alignment with client expectations and contractual obligations.
                                        </p>
                                        <p id='lato-regular'>
                                            <strong style={{ color: '#68B345' }}>Quality Control Audits:</strong> Our experts review project deliverables to ensure they meet quality standards and industry benchmarks (ISO, RICS). We identify potential issues and offer recommendations to bridge gaps, ensuring alignment with client expectations and contractual obligations.
                                        </p>
                                        <p id='lato-regular'>
                                            <strong style={{ color: '#68B345' }}>Safety Audits:</strong> We work closely with Health, Safety, and Environmental (HSE) teams to audit site safety protocols and compliance with safety regulations, including OSHA, HSE standards, and GCC-specific safety guidelines. These audits help reduce risks and ensure a safe working environment.
                                        </p>
                                        <p id='lato-regular'>
                                            <strong style={{ color: '#68B345' }}>Procurement Audits:</strong> We evaluate procurement workflows to ensure compliance with procurement policies, transparency, and cost control. Our audits help mitigate financial risks and optimize supplier selection processes.
                                        </p>
                                        <p id='lato-regular'>
                                            <strong style={{ color: '#68B345' }}>Planning & Scheduling:</strong> Through Primavera P6 and MS Project, we assess project scheduling, resource allocation, and critical path analysis. Our audit identifies bottlenecks and delays, enabling clients to make informed decisions that keep the project on track.
                                        </p>
                                    </p>
                                    <h4 id='lato-bold' style={{ marginTop: '2rem', color: '#1975B9' }}>
                                        Why Choose Us?
                                    </h4>
                                    <p id='lato-regular'>
                                        Our holistic approach integrates performance, quality, safety, and scheduling, delivering actionable insights that drive successful project outcomes. We help clients stay ahead of potential issues by providing proactive, data-driven solutions that ensure project efficiency and compliance.
                                    </p>
                                    <div className="fast-facts">
                                        <h2>
                                            <strong
                                                style={{
                                                    color: "#000000",
                                                    fontSize: "0.888rem",
                                                    lineHeight: "1.9"
                                                }}
                                            >
                                                &nbsp;
                                            </strong>
                                        </h2>
                                    </div>
                                </div>
                                <div className="costumbrella-sidebar">
                                    <div className="sidebar-item">
                                        <div className="sidebar-item side-project-services">
                                            <h2
                                                id="lato-bold"
                                                style={{
                                                    margin: '0',
                                                    color: '#1975B9',
                                                    borderBottom: 'solid 1px',
                                                    marginBottom: '20px',
                                                    padding: '5px 2px',
                                                }}
                                            >
                                                Services
                                            </h2>

                                            <ul className="side-project-services-list">
                                                <li className="side-project-services-item" id='lato-regular'>
                                                    <Link to="/services-details/program/project-management" style={{ color: '#68B345' }}>
                                                        Program / Project Management{" "}
                                                    </Link>
                                                </li>
                                                <li className="side-project-services-item" id='lato-regular'>
                                                    <Link to="/services-details/cost-management" style={{ color: '#68B345' }}>
                                                        Cost Management (Tendering & Scheduling){" "}
                                                    </Link>
                                                </li>
                                                <li className="side-project-services-item" id='lato-regular'>
                                                    <Link to="/services-details/contract-management" style={{ color: '#68B345' }}>
                                                        Contract Management & Change Control {" "}
                                                    </Link>
                                                </li>
                                                <li className="side-project-services-item" id='lato-regular'>
                                                    <Link to="/services-details/project-control" style={{ color: '#68B345' }}>
                                                        Project Control and Risk Management
                                                        {" "}
                                                    </Link>
                                                </li>
                                                <li className="side-project-services-item" id='lato-regular'>
                                                    <Link to="/services-details/feasibility" style={{ color: '#68B345' }}>
                                                        Feasibility Services

                                                        {" "}
                                                    </Link>
                                                </li>
                                                <li className="side-project-services-item" id='lato-regular'>
                                                    <Link to="/services-details/quantity-surveying" style={{ color: '#68B345' }}>
                                                        Quantity Surveying (BOQ){" "}
                                                    </Link>
                                                </li>
                                                <li className="side-project-services-item" id='lato-regular'>
                                                    <Link to="/services-details/value-engineering" style={{ color: '#68B345' }}>
                                                        Value Engineering
                                                    </Link>
                                                </li>
                                                <li className="side-project-services-item" id='lato-regular'>
                                                    <Link to="/services-details/lifecycle-costing" style={{ color: '#68B345' }}>
                                                        Lifecycle Costing (LCC)
                                                    </Link>
                                                </li>
                                                <li className="side-project-services-item" id='lato-regular'>
                                                    <Link to="/services-details/Integrated-Project-Performance" style={{ color: '#68B345' }}>
                                                        Integrated Project Performance Audits
                                                    </Link>
                                                </li>
                                                <li className="side-project-services-item" id='lato-regular'>
                                                    <Link to="/services-details/Valuation-Advisory" style={{ color: '#68B345' }}>
                                                        Valuation & Advisory
                                                    </Link>
                                                </li>
                                                <li className="side-project-services-item" id='lato-regular'>
                                                    <Link to="/services-details/Governance-Consultancy" style={{ color: '#68B345' }}>
                                                        Governance & SOP Consultancy
                                                    </Link>
                                                </li>
                                                <li className="side-project-services-item" id='lato-regular'>
                                                    <Link to="/services-details/Real-Estate-Optimization" style={{ color: '#68B345' }}>
                                                        Real Estate Optimization & Strategy
                                                    </Link>
                                                </li>
                                                <li className="side-project-services-item" id='lato-regular'>
                                                    <Link to="/services-details/PPP/P3" style={{ color: '#68B345' }}>
                                                        PPP/P3 Advisory Services
                                                    </Link>
                                                </li>
                                                <li className="side-project-services-item" id='lato-regular'>
                                                    <Link to="/services-details/procurement" style={{ color: '#68B345' }}>
                                                        Procurement Services
                                                        {" "}
                                                    </Link>
                                                </li>
                                                <li className="side-project-services-item" id='lato-regular'>
                                                    <Link to="/services-details/construction-management" style={{ color: '#68B345' }}>
                                                        Construction Management (Project Supervision)

                                                    </Link>
                                                </li>
                                                <li className="side-project-services-item" id='lato-regular'>
                          <Link to="/services-details/ESG-cost-Optimization" style={{ color: '#68B345' }}>
                            ESG Cost Optimization & Compliance Advisory
                          </Link>
                        </li>
                                                <li className="side-project-services-item" id='lato-regular'>
                                                    <Link to="/services-details/building-surveying" style={{ color: '#68B345' }}>
                                                        Building Surveying
                                                    </Link>
                                                </li>
                                                <li className="side-project-services-item" id='lato-regular'>
                                                    <Link to="/services-details/BIM-management" style={{ color: '#68B345' }}>
                                                        BIM Management
                                                    </Link>
                                                </li>
                                                <li className="side-project-services-item" id='lato-regular'>
                                                    <Link to="/services-details/carbon-emission" style={{ color: '#68B345' }}>
                                                        Carbon Emission Management
                                                    </Link>
                                                </li>
                                                <li className="side-project-services-item" id='lato-regular'>
                                                    <Link to="/services-details/software-training" style={{ color: '#68B345' }}>
                                                        Software Training & Database / PMO Services{" "}
                                                    </Link>
                                                </li>


                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>{" "}
                    </main>
                </div>
            </div>


        </>

    )
}

export default DetailedService17