import React, { useEffect } from 'react'
import $ from 'jquery';
import image from '../../assets/Images/services/Building-Surveying.png'
import { Link } from 'react-router-dom';
const DetailedService12 = () => {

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
                                <h1 id='lato-bold'>Building Surveying: Optimizing Costs Through Effective Property Management</h1>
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
                                        At Cost Umbrella, our Building Surveying services are designed to help clients maximize the value of their properties while effectively managing costs throughout the building lifecycle. We provide expert advice on property maintenance, renovations, compliance, and long-term cost planning, ensuring that every decision is informed by accurate financial data.
                                    </p>
                                    <h4 id='lato-bold' style={{ marginTop: '2rem', color: '#1975B9' }}>
                                        Cost-Focused Building Surveying Services
                                    </h4>
                                    <p id='lato-regular'>
                                        Our approach to building surveying is rooted in cost consultancy, offering a range of services that enable clients to understand and control the financial aspects of property ownership and management.
                                    </p>
                                    <p id='lato-regular' style={{ marginTop: '1rem' }}>
                                        <strong style={{ color: '#68B345' }}>• Building Condition Surveys:</strong> We conduct detailed surveys to assess the current state of buildings, identifying defects, maintenance needs, and areas for cost savings. This allows clients to prioritize repairs and maintenance, avoiding costly issues down the line.
                                    </p>
                                    <p id='lato-regular' style={{ marginTop: '1rem' }}>
                                        <strong style={{ color: '#68B345' }}>• Planned Maintenance Programs:</strong> By developing customized maintenance programs, we help clients spread the cost of repairs over time, ensuring that building upkeep aligns with their financial plans.
                                    </p>
                                    <p id='lato-regular' style={{ marginTop: '1rem' }}>
                                        <strong style={{ color: '#68B345' }}>• Cost Management for Refurbishments and Adaptations:</strong> Whether you’re planning a renovation or adapting a building for new use, we provide comprehensive cost planning and management services. This ensures that projects are completed on budget, with no unexpected financial surprises.
                                    </p>
                                    <h4 id='lato-bold' style={{ marginTop: '2rem', color: '#1975B9' }}>
                                        Maximizing Asset Value Through Cost Control
                                    </h4>
                                    <p id='lato-regular'>
                                        Our Building Surveying services not only focus on addressing immediate issues but also look at the long-term financial impact of property decisions. Through proactive cost management, we help clients maintain and even enhance the value of their assets over time.
                                    </p>
                                    <p id='lato-regular' style={{ marginTop: '1rem' }}>
                                        <strong style={{ color: '#68B345' }}>• Lifecycle Costing:</strong> We provide insights into the long-term costs associated with maintaining and operating a property. By assessing lifecycle costs, clients can make informed decisions about investments in building maintenance and renovations, ultimately saving money in the long run.
                                    </p>
                                    <p id='lato-regular' style={{ marginTop: '1rem' }}>
                                        <strong style={{ color: '#68B345' }}>• Regulatory Compliance:</strong> Staying compliant with building regulations can prevent costly fines and delays. We help clients navigate complex regulations while providing cost-effective solutions that meet compliance standards without inflating the budget.
                                    </p>
                                    <h4 id='lato-bold' style={{ marginTop: '2rem', color: '#1975B9' }}>
                                        Sectors We Serve
                                    </h4>
                                    <p id='lato-regular'>
                                        Our Building Surveying services are tailored to a wide range of sectors, including:
                                    </p>
                                    <p id='lato-regular' style={{ marginTop: '1rem' }}>
                                        Our Building Surveying services not only focus on addressing immediate issues but also look at the long-term financial impact of property decisions. Through proactive cost management, we help clients maintain and even enhance the value of their assets over time.
                                    </p>
                                    <p id='lato-regular' style={{ marginTop: '1rem' }}>
                                        <strong style={{ color: '#68B345' }}>• Commercial Properties:</strong> Ensuring buildings remain profitable by optimizing maintenance and operational costs.
                                    </p>
                                    <p id='lato-regular' style={{ marginTop: '1rem' }}>
                                        <strong style={{ color: '#68B345' }}>• Healthcare and Education:</strong> Helping institutions manage the financial complexities of large-scale property portfolios through strategic cost planning.
                                    </p>
                                    <p id='lato-regular' style={{ marginTop: '1rem' }}>
                                        <strong style={{ color: '#68B345' }}>• Housing and Residential:</strong> Providing cost-effective solutions for landlords and investors to maintain and upgrade properties, ensuring long-term profitability.
                                    </p>
                                    <p id='lato-regular' style={{ marginTop: '1rem' }}>
                                        The Benefits of Cost Umbrella’s Building Surveying Services
                                    </p>
                                    <p id='lato-regular' style={{ marginTop: '1rem' }}>
                                        <strong style={{ color: '#68B345' }}>• Accurate Financial Forecasting:</strong> By integrating cost consultancy with building surveying, we provide precise financial forecasts that help clients manage expenses effectively.
                                    </p>
                                    <p id='lato-regular' style={{ marginTop: '1rem' }}>
                                        <strong style={{ color: '#68B345' }}>• Proactive Asset Management:</strong> Our services help clients manage their properties in a way that minimizes long-term costs and maximizes asset value, delivering significant savings over time.
                                    </p>
                                    <p id='lato-regular' style={{ marginTop: '1rem' }}>
                                        <strong style={{ color: '#68B345' }}>• Risk Mitigation:</strong> Our thorough building assessments help identify potential risks and financial liabilities, allowing clients to address issues early and avoid costly repairs or legal complications.
                                    </p>
                                    <p id='lato-regular' style={{ marginTop: '2rem' }}>
                                        At Cost Umbrella, we believe that effective building surveying goes hand-in-hand with cost management. By focusing on the financial aspects of property maintenance, compliance, and refurbishment, we ensure that our clients achieve the best possible return on their investments.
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

export default DetailedService12