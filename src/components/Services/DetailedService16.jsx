import React, { useEffect } from 'react'
import $ from 'jquery';
import image from '../../assets/Images/services/Public-Private.png'
import { Link } from 'react-router-dom';
const DetailedService16 = () => {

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
                                <h1 id='lato-bold'>PPP/P3 Advisory Services: Cost Efficiency in Public-Private Partnerships</h1>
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
                                        About Cost Umbrella, we realize profound experience in Public-Private Partnership (PPP/P3) with specialization in cost consultancy to guarantee that projects are accomplished in time, cost efficiently and including; best cost value. To this end, our advisory services are designed to address emerging and challenging PPP markets as well as mature market needs across the PPP project development life-cycle.
                                    </p>
                                    <h4 id='lato-bold' style={{ marginTop: '2rem', color: '#1975B9' }}>
                                        Expert Cost Consultancy for PPP/P3 Projects
                                    </h4>
                                    <p id='lato-regular'>
                                        In PPP/P3 advisory, our goal is to help our clients achieve more by executing financial planning and cost control. The cooperation with governments, investors, lenders, and special purpose vehicles (SPVs) helps us to achieve financial stability and to design projects for further effective operations.
                                    </p>
                                    <h4 id='lato-bold' style={{ marginTop: '2rem', color: '#1975B9' }}>
                                        Key Roles in PPP/P3 Transactions:
                                    </h4>
                                    <p id='lato-regular'>
                                        <strong style={{ color: '#68B345' }}>• Client Advisor:</strong> We give cost consulting to both public and private sectors where we aid in PPP transactions whilst making sure the costs are reasonable for the projects undertaken.
                                    </p>
                                    <p id='lato-regular' style={{ marginTop: '1rem' }}>
                                        <strong style={{ color: '#68B345' }}>• Lender Advisor:</strong> Our lender advisory services focus on assessing the financial health and risk profile of PPP projects, ensuring that cost estimates are accurate, and that budgets are realistic and achievable.
                                    </p>
                                    <p id='lato-regular' style={{ marginTop: '1rem' }}>
                                        <strong style={{ color: '#68B345' }}>• SPV Support:</strong> We assist SPVs in managing project costs, controlling expenditure, and maximizing financial performance throughout the project’s lifecycle.
                                    </p>
                                    <p id='lato-regular' style={{ marginTop: '1rem' }}>
                                        <strong style={{ color: '#68B345' }}>• Independent Certifier:</strong> Working as independent certifier, it is our duty to keep an eye on the costs thereby protecting the project financing and decreasing the probability of costly conflicts.
                                    </p>
                                    <h4 id='lato-bold' style={{ marginTop: '2rem', color: '#1975B9' }}>
                                        Cost-Focused PPP/P3 Solutions
                                    </h4>
                                    <p id='lato-regular' >
                                        Let a professional of Cost Umbrella help you, our service does not stop at fundamental financial planning. We offer a suite of bespoke services designed to enhance the financial performance of PPP projects:
                                    </p>
                                    <p id='lato-regular' style={{ marginTop: '1rem' }}>
                                        <strong style={{ color: '#68B345' }}>• Due Diligence:</strong> We conduct comprehensive due diligence on behalf of investors, ensuring that the financial risks and opportunities within PPP portfolios are fully understood and accounted for.
                                    </p>
                                    <p id='lato-regular' style={{ marginTop: '1rem' }}>
                                        <strong style={{ color: '#68B345' }}>• Lifecycle and Asset Management:</strong> Our lifecycle costing expertise helps clients plan for long-term operational costs, ensuring that project budgets include realistic projections for maintenance and asset management.
                                    </p>
                                    <p id='lato-regular' style={{ marginTop: '1rem' }}>
                                        <strong style={{ color: '#68B345' }}>• Payment Mechanism Analysis:</strong> We provide in-depth analysis and negotiation support for concession payment mechanisms, ensuring that payment structures are fair, transparent, and financially viable for all stakeholders.
                                    </p>
                                    <h4 id='lato-bold' style={{ marginTop: '2rem', color: '#1975B9' }}>
                                        Managing Costs Across Sectors
                                    </h4>
                                    <p id='lato-regular'>
                                        Our extensive experience in managing PPP/P3 transactions spans a variety of sectors, including infrastructure, healthcare, education, transportation, and utilities. With a deep understanding of both the public and private sector demands, we tailor our cost consultancy services to ensure that financial objectives are met at every stage.
                                    </p>
                                    <h4 id='lato-bold' style={{ marginTop: '2rem', color: '#1975B9' }}>
                                        Why Choose Cost Umbrella for PPP/P3 Advisory?
                                    </h4>
                                    <p id='lato-regular'>
                                        we collaborates with clients to examine and design possible measures that conform to a client’s sustainability objectives in order to create environmental benefits from all the work we undertake.
                                    </p>
                                    <p id='lato-regular' style={{ marginTop: '1rem' }}>
                                        <strong style={{ color: '#68B345' }}>• Proven Expertise:</strong> Our team has extensive experience in both emerging and mature PPP markets, with a deep understanding of the financial complexities involved.
                                    </p>
                                    <p id='lato-regular' style={{ marginTop: '1rem' }}>
                                        <strong style={{ color: '#68B345' }}>• Comprehensive Services:</strong> We offer a full range of cost consultancy services, from pre-contract cost planning to post-completion financial management, ensuring that your project remains financially viable from start to finish.
                                    </p>
                                    <p id='lato-regular' style={{ marginTop: '1rem' }}>
                                        <strong style={{ color: '#68B345' }}>• Risk Management:</strong> Our proactive approach to cost control helps minimize financial risks and ensures that budgets are adhered to, reducing the likelihood of cost overruns and financial disputes.
                                    </p>
                                    <p id='lato-regular' style={{ marginTop: '1rem' }}>
                                        <strong style={{ color: '#68B345' }}>• Long-Term Value:</strong> By focusing on lifecycle costing and operational efficiency, we ensure that projects deliver long-term value for both public and private stakeholders.
                                    </p>
                                    <p id='lato-regular' style={{ marginTop: '2rem' }}>
                                        At Cost Umbrella, we’re committed to helping our clients achieve their financial goals in every PPP/P3 project. With our cost consultancy expertise, we deliver results that meet the demands of modern infrastructure while supporting sustainable, long-term financial outcomes.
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

export default DetailedService16