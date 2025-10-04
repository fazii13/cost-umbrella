import React, { useEffect } from 'react'
import $ from 'jquery';
import image from '../../assets/Images/services/Project-Control.png'
import { Link } from 'react-router-dom';
const DetailedService7 = () => {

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
                <h1 id='lato-bold'>Project Control and Risk Management </h1>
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
                    At <strong style={{ color: '#0175A6' }}>Cost Umbrella</strong>, we recognize that effective project control and comprehensive risk management are vital to successful project delivery. Our Project Control and Risk Management services are meticulously designed to empower clients to navigate the complexities of construction projects while ensuring adherence to budgetary and timeline constraints. By employing strategic methodologies and innovative solutions, we help clients achieve their objectives with confidence and precision.
                  </p>
                  <h4 id='lato-bold' style={{ marginTop: '2rem', color: '#1975B9' }}>
                    Key Components of Our Project Control and Risk Management Services:
                  </h4>
                  <p style={{ marginBottom: '2rem' }}>
                    <p id='lato-bold' style={{ color: '#68B345' }}>
                      Baseline Budget Estimation:
                    </p>
                    <p id='lato-regular'>
                      Our baseline budget estimations are foundational to effective project management. By projecting hard and soft costs—including contingencies—we establish a robust reference point for performance analysis throughout the project lifecycle. This structured approach not only helps prevent budget overruns but also equips the project team with the necessary tools to control and monitor financial performance. Upon project award, we deliver well-organized baseline budgets to the execution team, approved by our management committee, ensuring clarity and accountability from the outset.
                    </p>
                  </p>
                  <p style={{ marginBottom: '2rem' }}>
                    <p id='lato-bold' style={{ color: '#68B345' }}>
                      Earned Value Management (EVM):
                    </p>
                    <p id='lato-regular'>
                      EVM is integral to our project control framework. It enables us to systematically track the critical variables of cost and time, allowing us to evaluate two essential project statuses: budget adherence and schedule compliance. Our team excels in conducting <strong style={{ color: '#0175A6' }}>detailed EVM analyses</strong> for each active contract, applying key calculations such as <strong style={{ color: '#0175A6' }}>Cost Variance (CV), Schedule Variance (SV), Cost Performance Index (CPI), Schedule Performance Index (SPI), Estimate at Completion (EAC), and Estimate to Complete (ETC).</strong> This comprehensive approach provides clients with a clear and accurate picture of their project’s current status, enabling timely corrective actions when necessary.
                    </p>
                  </p>
                  <p style={{ marginBottom: '2rem' }}>
                    <p id='lato-bold' style={{ color: '#68B345' }}>
                      Progress Reporting:
                    </p>
                    <p id='lato-regular'>
                      We understand the importance of transparent communication and timely reporting in project execution. Our team develops progress reports tailored to the specific needs of the project, issued at varying frequencies to ensure all stakeholders are informed. By actively engaging with project teams and participating in weekly meetings, we capture actual work completed through approved inspection reports. This method ensures that our monthly progress reports reflect not only the physical status of the project but also any challenges faced, thereby fostering an environment of proactive management.
                    </p>
                  </p>
                  <p style={{ marginBottom: '2rem' }}>
                    <p id='lato-bold' style={{ color: '#68B345' }}>
                      Cost Value Reconciliation (CVR):
                    </p>
                    <p id='lato-regular'>
                      Our Cost Value Reconciliation reports (CVR) serve as essential tools for monitoring financial health throughout the construction process. Based on our EVM analysis, we meticulously track expenditures against the established budget. CVR reports provide contractors with valuable insights into profitability and performance, while also highlighting any known issues that may require immediate attention from stakeholders. We ensure that our reporting is transparent and factual, presenting the realities of the project to management without embellishment, thereby facilitating informed decision-making and risk mitigation.
                    </p>
                  </p>
                  <p style={{ marginBottom: '2rem' }}>
                    <p id='lato-bold' style={{ color: '#68B345' }}>
                      Risk Assessment and Management:
                    </p>
                    <p id='lato-regular'>
                      In an ever-evolving construction landscape, effective risk management is critical. Our program management experts apply a combination of qualitative and quantitative risk assessment techniques to identify potential challenges and opportunities associated with each project. By leveraging our extensive experience with mega projects, we help clients anticipate risks and develop mitigation strategies that ensure successful project delivery. Our proactive approach enables clients to navigate complexities, meet performance requirements, and achieve project goals.
                    </p>
                  </p>
                  <p style={{ marginBottom: '2rem' }}>
                    <p id='lato-bold' style={{ color: '#68B345' }}>
                      Continuous Support and Adaptation:
                    </p>
                    <p id='lato-regular'>
                      Our commitment to our clients extends well beyond the initial phases of project execution. We provide ongoing support and updates throughout the project lifecycle, adapting our strategies and analyses to accommodate any changes in project scope or market conditions. This ensures that our services remain relevant and effective, enabling clients to respond swiftly to any emerging challenges or opportunities.
                    </p>
                  </p>
                  <h4 id='lato-bold' style={{ marginTop: '2rem', color: '#1975B9' }}>
                    Why Choose Cost Umbrella for Project Control and Risk Management?
                  </h4>
                  <p id='lato-regular' style={{ marginBottom: '2rem' }}>
                    <strong style={{ color: '#68B345' }}>• Expertise:</strong> Our seasoned team comprises industry experts with a wealth of knowledge in project control, earned value management, and risk mitigation strategies, ensuring clients receive top-tier service.
                  </p>
                  <p id='lato-regular' style={{ marginBottom: '2rem' }}>
                    <strong style={{ color: '#68B345' }}>• Tailored Solutions:</strong> We pride ourselves on our ability to customize our services to meet the unique needs of each client and project, delivering actionable insights and strategies that drive success.
                  </p>
                  <p id='lato-regular' style={{ marginBottom: '2rem' }}>
                    <strong style={{ color: '#68B345' }}>• Proven Track Record:</strong> With a history of successful project outcomes across various sectors, we have established ourselves as a trusted partner in project execution and risk management, delivering value and reliability.
                  </p>
                  <p id='lato-regular' style={{ marginBottom: '2rem' }}>
                    <strong style={{ color: '#68B345' }}>• Value-Driven Approach:</strong> Our focus on optimizing costs and enhancing project value ensures clients achieve the best possible results. We strive for efficiency without compromising quality, ultimately contributing to overall project success.
                  </p>
                  <p style={{ marginTop: '1rem' }} id='lato-regular'>
                    At <strong style={{ color: '#0175A6' }}>Cost Umbrella,</strong> we are dedicated to helping our clients master the complexities of project control and risk management. Our services not only facilitate the effective delivery of projects but also enhance financial performance and operational efficiency, positioning our clients for long-term success in their ventures.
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

export default DetailedService7