import React, { useEffect } from 'react'
import $ from 'jquery';
import image from '../../assets/Images/services/lifecycle.png'
import { Link } from 'react-router-dom';
const DetailedService10 = () => {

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
                                <h1 id='lato-bold'>Lifecycle Costing (LCC)</h1>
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
                                        At Cost Umbrella, we understand that the financial success of a project extends far beyond its initial construction costs. Our Lifecycle Costing (LCC) service provides a comprehensive economic evaluation method that accounts for all relevant costs associated with a project throughout its entire life cycle. This approach enables clients to make informed decisions that maximize value while minimizing overall expenditure.
                                    </p>
                                    <h4 id='lato-bold' style={{ marginTop: '2rem', color: '#1975B9' }}>
                                        What is Lifecycle Costing?
                                    </h4>
                                    <p id='lato-regular' style={{ marginTop: '1rem' }}>
                                        Lifecycle Costing is a systematic method for assessing the total cost of ownership over a defined time horizon, encompassing acquisition, operational, maintenance, and end-of-life costs. By employing LCC, we help clients understand the long-term financial implications of their investment, facilitating a more strategic allocation of resources.
                                    </p>
                                    <h4 id='lato-bold' style={{ marginTop: '2rem', color: '#1975B9' }}>
                                        Key Components of LCC:
                                    </h4>
                                    <p id='lato-regular'>
                                        <strong style={{ color: '#68B345' }}>• Acquisition Costs:</strong> These are the initial costs incurred to acquire the asset, including purchase price, fees, and financing. Understanding these costs is crucial for effective budgeting and financial planning.
                                    </p>
                                    <p id='lato-regular' style={{ marginTop: '1rem' }}>
                                        <strong style={{ color: '#68B345' }}>• Construction Costs:</strong> This includes all expenses associated with the building process, such as materials, labor, and overhead. Our detailed cost analysis ensures that your project remains within budget while meeting quality standards.
                                    </p>
                                    <p id='lato-regular' style={{ marginTop: '1rem' }}>
                                        <strong style={{ color: '#68B345' }}>• Renewal and Maintenance Costs:</strong> Over the asset's lifespan, ongoing maintenance is essential. We forecast these costs, enabling clients to plan for periodic upgrades and repairs, thus avoiding unexpected financial burdens.
                                    </p>
                                    <p id='lato-regular' style={{ marginTop: '1rem' }}>
                                        <strong style={{ color: '#68B345' }}>• Operational Costs:</strong> LCC takes into account all operational expenditures during the asset's life. This includes cleaning, utilities, waste management, security, communication/IT, and taxes. By analyzing these costs, we help clients identify areas for efficiency improvements and cost reductions.
                                    </p>
                                    <p id='lato-regular' style={{ marginTop: '1rem' }}>
                                        <strong style={{ color: '#68B345' }}>• End-of-Life Costs:</strong> At the conclusion of an asset's life, costs associated with decommissioning, disposal, and potential site restoration must be considered. Our LCC analysis ensures these costs are factored into the overall financial assessment.
                                    </p>
                                    <h4 id='lato-bold' style={{ marginTop: '2rem', color: '#1975B9' }}>
                                        Benefits of Lifecycle Costing:
                                    </h4>
                                    <p id='lato-regular'>
                                        <strong style={{ color: '#68B345' }}>• Informed Decision-Making:</strong> By evaluating the total cost of ownership, clients can make more strategic decisions that align with their financial goals.
                                    </p>
                                    <p id='lato-regular' style={{ marginTop: '1rem' }}>
                                        <strong style={{ color: '#68B345' }}>• Enhanced Budgeting:</strong> Our LCC approach allows for more accurate budgeting, helping clients allocate resources efficiently over the project’s lifespan.
                                    </p>
                                    <p id='lato-regular' style={{ marginTop: '1rem' }}>
                                        <strong style={{ color: '#68B345' }}>• Cost Optimization:</strong> Identifying potential cost savings in maintenance, operation, and construction can significantly enhance the financial performance of a project.
                                    </p>
                                    <p id='lato-regular' style={{ marginTop: '1rem' }}>
                                        <strong style={{ color: '#68B345' }}>• Risk Management:</strong> LCC facilitates proactive risk assessment by forecasting future costs and planning for contingencies, thus reducing the likelihood of financial overruns.
                                    </p>
                                    <p id='lato-regular' style={{ marginTop: '2rem' }}>
                                        At Cost Umbrella, we leverage Lifecycle Costing to empower our clients with the knowledge and tools needed for effective financial management throughout their project’s life cycle. Contact us today to learn how our LCC services can help you optimize your investment and achieve long-term success.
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

export default DetailedService10