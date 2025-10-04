import React, { useEffect } from 'react'
import $ from 'jquery';
import image from '../../assets/Images/services/Cost-Management.png'
import { Link } from 'react-router-dom';
const DetailedService8 = () => {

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
                <h1 id='lato-bold'>Cost Management (Tendering & Scheduling)</h1>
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
                    At <strong style={{ color: '#0175A6' }}>Cost Umbrella,</strong> we recognize that effective cost management is pivotal to the success of construction projects. Our services encompass a comprehensive suite of estimating, budgeting, and scheduling solutions tailored to meet the unique demands of each project. Our approach is grounded in meticulous analysis and industry best practices, ensuring optimal outcomes for our clients.
                  </p>
                  <h4 id='lato-bold' style={{ marginTop: '2rem', color: '#1975B9' }}>
                    Estimating Services
                  </h4>
                  <p style={{ marginTop: '1rem' }}>
                    <p id='lato-bold' style={{ color: '#68B345' }}>
                      1. AACE Classification Expertise:
                    </p>
                    <p id='lato-regular'>
                      We provide estimating services aligned with AACE classifications, covering all levels from <strong style={{ color: '#0175A6' }}>Class 5 to Class 1.</strong> This ensures a comprehensive understanding of project costs at various stages, facilitating accurate budgeting and financial planning.
                    </p>
                    <p id='lato-regular'>
                      Our estimates are developed at a <strong style={{ color: '#0175A6' }}>micro level</strong> through detailed <strong style={{ color: '#0175A6' }}>Work Breakdown Structure (WBS),</strong> enabling precise tracking of costs.
                    </p>
                  </p>
                  <p style={{ marginTop: '1rem' }}>
                    <p id='lato-bold' style={{ color: '#68B345' }}>
                      2. Cost Classification:
                    </p>
                    <p id='lato-regular'>
                      We categorize construction costs into three distinct groups:
                    </p>
                    <p id='lato-regular'>
                      <strong style={{ color: '#0175A6' }}>i) Dry Cost:</strong> Direct costs associated with labor and materials.
                    </p>
                    <p id='lato-regular'>
                      <strong style={{ color: '#0175A6' }}>ii) Indirect Cost:</strong> Overhead expenses not directly tied to the construction work.
                    </p>
                    <p id='lato-regular'>
                      <strong style={{ color: '#0175A6' }}>iii) Overhead/Profit:</strong> Costs incurred for project management and expected profit margins.
                    </p>
                    <p id='lato-regular'>
                      This classification allows for more effective cost control and transparency throughout the project lifecycle.
                    </p>
                  </p>
                  <p style={{ marginTop: '1rem' }}>
                    <p id='lato-bold' style={{ color: '#68B345' }}>
                      3. AACE Classification Expertise:
                    </p>
                    <p id='lato-regular'>
                      Utilizing well-studied and peer-reviewed crew compositions and productivity rates from diverse regions globally, we leverage <strong style={{ color: '#0175A6' }}>RS Means</strong> as our primary source for validating manpower calculations.
                    </p>
                    <p id='lato-regular'>
                      Our team has successfully produced hundreds of estimates for mega projects, maintaining a high win ratio in competitive tendering.
                    </p>
                  </p>
                  <h4 id='lato-bold' style={{ marginTop: '2rem', color: '#1975B9' }}>
                    Cost Plans and Forecasting
                  </h4>
                  <p style={{ marginTop: '1rem' }}>
                    <p id='lato-bold' style={{ color: '#68B345' }}>
                      1. Dynamic Cost Planning:
                    </p>
                    <p id='lato-regular'>
                      Cost plans serve as a crucial tool for managing estimated costs throughout the design and construction phases. We develop:
                    </p>
                    <p id='lato-regular'>
                      <strong style={{ color: '#0175A6' }}>i) Initial Appraisals:</strong> Providing early cost insights to guide project feasibility.
                    </p>
                    <p id='lato-regular'>
                      <strong style={{ color: '#0175A6' }}>ii) Elemental Cost Plans:</strong> Detailed breakdowns to inform budgeting and resource allocation.
                    </p>
                    <p id='lato-regular'>
                      <strong style={{ color: '#0175A6' }}>iii) Pre-tender Estimates:</strong> Comprehensive estimates to prepare for bidding processes.
                    </p>
                    <p id='lato-regular'>
                      Our strong benchmarking database enables us to provide accurate estimates at various design stages for different asset classes.
                    </p>
                  </p>
                  <p style={{ marginTop: '1rem' }}>
                    <p id='lato-bold' style={{ color: '#68B345' }}>
                      2. Inflation and Market Trends:
                    </p>
                    <p id='lato-regular'>
                      We incorporate current <strong style={{ color: '#0175A6' }}>Consumer Price Index (CPI)</strong> and material escalation factors into our estimates to provide realistic financial forecasts. Our insights into market outlooks are based on extensive industry experience.
                    </p>
                  </p>
                  <p style={{ marginTop: '1rem' }}>
                    <p id='lato-bold' style={{ color: '#68B345' }}>
                      3. International Standards Compliance:
                    </p>
                    <p id='lato-regular'>
                      Our cost plans and cash flows adhere to international industry standards such as <strong style={{ color: '#0175A6' }}>AACE, RIBA, and RICS,</strong> ensuring alignment with global best practices.
                    </p>
                  </p>
                  <h4 id='lato-bold' style={{ marginTop: '2rem', color: '#1975B9' }}>
                    Baseline Program and Scheduling
                  </h4>
                  <p style={{ marginTop: '1rem' }}>
                    <p id='lato-bold' style={{ color: '#68B345' }}>
                      1. Baseline Program Development:
                    </p>
                    <p id='lato-regular'>
                      We utilize specialized techniques to capture the complete scope of work, ensuring projects are delivered on time. Our services include:
                    </p>
                    <p id='lato-regular'>
                      i) Establishing a baseline program to serve as a reference for project performance.
                    </p>
                    <p>
                      ii) Measuring progress and reporting any key deviations, allowing for proactive management.
                    </p>
                    <p id='lato-regular'>
                      All resources are loaded as per the <strong style={{ color: '#0175A6' }}>WBS,</strong> enabling effective activity management and scheduling.
                    </p>
                  </p>
                  <p style={{ marginTop: '1rem' }}>
                    <p id='lato-bold' style={{ color: '#68B345' }}>
                      2. Advanced Planning Tools:
                    </p>
                    <p id='lato-regular'>
                      Our team is proficient in utilizing various planning and scheduling tools, including <strong style={{ color: '#0175A6' }}>Primavera</strong> and <strong style={{ color: '#0175A6' }}>MS Project,</strong> to create detailed project schedules that align with overall project objectives.
                    </p>
                    <p id='lato-regular'>
                      Continuous collaboration between our cost and planning teams fosters solid outcomes and timely alerts to management regarding significant cost or schedule deviations.
                    </p>
                  </p>
                  <h4 id='lato-bold' style={{ marginTop: '2rem', color: '#1975B9' }}>
                    Tendering Services
                  </h4>
                  <p style={{ marginTop: '1rem' }}>
                    <p id='lato-bold' style={{ color: '#68B345' }}>
                      1. Direct and Indirect Cost Estimation:
                    </p>
                    <p id='lato-regular'>
                      Cost Umbrella specializes in comprehensive estimating services based on AACE classification, ensuring accurate direct and indirect cost estimates.
                    </p>
                    <p id='lato-regular'>
                      We employ a detailed WBS to assess all project components, leading to effective budgeting and resource allocation.
                    </p>
                  </p>
                  <p style={{ marginTop: '1rem' }}>
                    <p id='lato-bold' style={{ color: '#68B345' }}>
                      2. Bid Evaluation Services:
                    </p>
                    <p id='lato-regular'>
                      Our team provides thorough bid evaluation services for mega projects, assisting in the identification of preferred main contractors for execution.
                    </p>
                    <p id='lato-regular'>
                      We engage during bid openings and thoroughly examine bids against defined criteria established by clients or our own established criteria, ensuring a comprehensive evaluation of both commercial and technical bids.
                    </p>
                  </p>
                  <p style={{ marginTop: '1rem' }}>
                    <p id='lato-bold' style={{ color: '#68B345' }}>
                      3. Ethical Practices in Bid Analysis:
                    </p>
                    <p id='lato-regular'>
                      We believe that bid analysis strategies should reflect the client’s objectives and project-specific criteria, emphasizing full functionality, safety, security, and durability.
                    </p>
                    <p id='lato-regular'>
                      Our team is skilled in validating bid values and identifying unethical estimating practices, such as front-loading, backloading, and quantity manipulation.
                    </p>
                  </p>
                  <h4 id='lato-bold' style={{ marginTop: '2rem', color: '#1975B9' }}>
                    Why Choose Cost Umbrella?
                  </h4>
                  <p id='lato-regular'>
                    <strong style={{ color: '#68B345' }}>Expertise and Experience:</strong> Our team is composed of industry experts with extensive experience in cost management, tendering, and scheduling, ensuring high-quality service delivery.
                  </p>
                  <p id='lato-regular' style={{ marginTop: '1rem' }}>
                    <strong style={{ color: '#68B345' }}>Tailored Solutions:</strong> We understand that every project is unique, and we customize our services to meet the specific needs and challenges of our clients.
                  </p>
                  <p id='lato-regular' style={{ marginTop: '1rem' }}>
                    <strong style={{ color: '#68B345' }}>Proactive Cost Management:</strong> We prioritize proactive management of costs and schedules, aiming to mitigate risks and enhance project success.
                  </p>
                  <p id='lato-regular' style={{ marginTop: '1rem' }}>
                    <strong style={{ color: '#68B345' }}>Commitment to Excellence:</strong> Our dedication to quality, transparency, and collaboration drives us to deliver the best possible outcomes for our clients.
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

export default DetailedService8