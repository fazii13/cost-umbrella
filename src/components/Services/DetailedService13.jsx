import React, { useEffect } from 'react'
import $ from 'jquery';
import image from '../../assets/Images/services/BIM.png'
import { Link } from 'react-router-dom';
const DetailedService13 = () => {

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
                                <h1 id='lato-bold'>BIM Management: Driving Cost Efficiency Through Innovation</h1>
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
                                        At Cost Umbrella, we integrate Building Information Modeling (BIM) for the improvement of project performance while consuming less. Information management is not about fancy 3D models but rather system-driven management of design, construction, and operational information to optimize cost management and utilization of resources through the life cycle of a building.
                                    </p>
                                    <h4 id='lato-bold' style={{ marginTop: '2rem', color: '#1975B9' }}>
                                        Cost-Driven BIM Strategy
                                    </h4>
                                    <p id='lato-regular'>
                                        To this end, our strategy for BIM Management is all centered on how best to use data to generate superior, more efficient decisions especially in terms of cost. Through design development to post-construction, cost consultancy occurs in harmony with BIM to produce efficient real-time cost estimate provision and validation for each design decision.
                                    </p>
                                    <p id='lato-regular' style={{ marginTop: '1rem' }}>
                                        <strong style={{ color: '#68B345' }}>• Pre-Contract Cost Integration:</strong> We then integrate integrated cost implication as a part of BIM right from conception stage to ensure that the cost impact of designs are recognized as early as possible. This helps in coming up with better a project financial plan and it also minimizes the risks that are associated with high costs during the implementation of the project.
                                    </p>
                                    <p id='lato-regular' style={{ marginTop: '1rem' }}>
                                        <strong style={{ color: '#68B345' }}>• Accurate Quantity Take-Offs (QTO):</strong> The capability to produce accurate material take offs from the BIM model is a strength that traditional costing techniques cannot offer. The following must do with the essence of ensuring that budgeting involves real data instead of numerous assumptions and loopholes.
                                    </p>
                                    <p id='lato-regular' style={{ marginTop: '1rem' }}>
                                        <strong style={{ color: '#68B345' }}>• Lifecycle Cost Analysis:</strong> Integrated in the construction phase, our BIM Management service includes not only the construction of building but also the Usage phase. When adopting LCC into the BIM model we are able to provide our clients with not only primary cost but commonly forgotten operating and maintenance costs resulting in more sustainable business models.
                                    </p>
                                    <h4 id='lato-bold' style={{ marginTop: '2rem', color: '#1975B9' }}>
                                        Maximizing Value Through Data and Collaboration
                                    </h4>
                                    <p id='lato-regular'>
                                        <strong style={{ color: '#68B345' }}>• Enhanced Collaboration:</strong> BIM also makes possible a fully integrated form of project delivery where all project participants are fully and explicitly committed to design, schedule, and cost. This means that there are lessave of times, costs will be kept affordable, and projects done in the most efficient manner possible.
                                    </p>
                                    <p id='lato-regular' style={{ marginTop: '1rem' }}>
                                        <strong style={{ color: '#68B345' }}>• Data-Driven Decision Making:</strong> Real-time data enables adjustments to be made to cost estimates as changes to designs take places, due to BIM environment’s integration of costs. It also allows for quick decision-making when handling a command operation in a bid to ensure clients do not surpass their financial obligations.
                                    </p>
                                    <p id='lato-regular' style={{ marginTop: '1rem' }}>
                                        <strong style={{ color: '#68B345' }}>• Supply Chain Optimization:</strong> When supply chain information is incorporated into the BIM model, overall benefit can be gained for procurement in terms of cost of materials and supply chain management.
                                    </p>
                                    <h4 id='lato-bold' style={{ marginTop: '2rem', color: '#1975B9' }}>
                                        Compliance and Standards
                                    </h4>
                                    <p id='lato-regular'>
                                        Our BIM Management services adhere to industry-leading standards, including those set by the Royal Institution of Chartered Surveyors (RICS), such as the New Rules of Measurement (NRM) and the Code of Measuring Practice. These standards ensure that all cost data is structured, accurate, and fully compliant with relevant regulations.
                                    </p>
                                    <h4 id='lato-bold' style={{ marginTop: '2rem', color: '#1975B9' }}>
                                        Benefits of BIM Management from a Cost Perspective:
                                    </h4>
                                    <p id='lato-regular'>
                                        <strong style={{ color: '#68B345' }}>• Reduced Risk of Cost Overruns:</strong> Early cost integration helps prevent unforeseen expenses and keeps the project within budget.
                                    </p>
                                    <p id='lato-regular' style={{ marginTop: '1rem' }}>
                                        <strong style={{ color: '#68B345' }}>• Increased Accuracy:</strong> Digital models enable precise cost estimation and quantity take-offs, resulting in more reliable financial forecasts.
                                    </p>
                                    <p id='lato-regular' style={{ marginTop: '1rem' }}>
                                        <strong style={{ color: '#68B345' }}>• Improved Efficiency:</strong> BIM allows for streamlined processes and better coordination, minimizing delays and reducing overall costs.
                                    </p>
                                    <p id='lato-regular' style={{ marginTop: '1rem' }}>
                                        <strong style={{ color: '#68B345' }}>• Long-Term Savings:</strong> Lifecycle costing embedded in BIM helps clients understand the long-term financial impact of their decisions, supporting sustainable cost management.
                                    </p>
                                    <p id='lato-regular' style={{ marginTop: '2rem' }}>
                                        Our BIM Management services at Cost Umbrella are aimed not only at providing our clients with modern facilities but also at indicating ways for their rational and effective expenditure. Integrated cost consultancy into the entire BIM approach enables the client to reap optimum benefits from their venture at a more closely monitored budget.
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

export default DetailedService13