import React, { useEffect } from 'react'
import $ from 'jquery';
import image from '../../assets/Images/services/contract-02.png'
import { Link } from 'react-router-dom';
const DetailedService6 = () => {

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
                <h1 id='lato-bold'>Contract Management & Change Control</h1>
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
                    At <strong style={{ color: '#0175A6' }}>Cost Umbrella,</strong> we understand that effective contract management and change control are crucial for the successful delivery of construction projects. Our experienced team is dedicated to ensuring that all contractual obligations are met and that any changes are managed transparently and efficiently. We offer a comprehensive suite of services to address the complexities of contract management and the challenges posed by change requests.
                  </p>
                  <h4 id='lato-bold' style={{ marginTop: '2rem', color: '#1975B9' }}>
                    Comprehensive Contract Management
                  </h4>
                  <p style={{ marginBottom: '2rem' }}>
                    <p id='lato-bold' style={{ color: '#68B345' }}>
                      1. Diverse Contract Expertise:
                    </p>
                    Our team has extensive experience managing various contract types, including:
                    <p id='lato-regular'>
                      <strong style={{ color: '#0175A6' }}>i) Fixed Price Contracts:</strong> Providing a clear understanding of costs and minimizing budget overruns.
                    </p>
                    <p id='lato-regular'>
                      <strong style={{ color: '#0175A6' }}>ii) Design and Build Contracts:</strong> Integrating design and construction phases to streamline project delivery.
                    </p>
                    <p id='lato-regular'>
                      <strong style={{ color: '#0175A6' }}>iii) Lump Sum Turnkey Contracts:</strong> Ensuring projects are delivered on time and within budget with a single point of accountability.
                    </p>
                    <p id='lato-regular'>
                      <strong style={{ color: '#0175A6' }}>iv) Remeasured Contracts:</strong> Flexibly adjusting payments based on actual quantities and work completed.
                    </p>
                    <p id='lato-regular'>
                      <strong style={{ color: '#0175A6' }}>v) Cost-Plus Contracts:</strong> Facilitating transparency in cost recovery while providing incentives for cost control.
                    </p>
                  </p>
                  <p style={{ marginBottom: '2rem' }} id='lato-regular'>
                    <p id='lato-bold' style={{ color: '#68B345' }}>
                      2. EPC Services and Financial Modeling:
                    </p>
                    In our recent projects, we have provided EPC services for PPP projects, assisting clients in establishing financial models that align with project goals and funding requirements. Our understanding of financial dynamics helps clients make informed decisions throughout the project lifecycle.
                  </p>
                  <p style={{ marginBottom: '2rem' }}>
                    <p id='lato-bold' style={{ color: '#68B345' }}>
                      3. Interim Payment Applications (IPA) and Certificates (IPC):
                    </p>
                    <p id='lato-regular'>
                      Our expertise in preparing Interim Payment Applications and Certificates ensures compliance with contractual conditions. We utilize industry-standard templates and customize them to meet specific project requirements.
                    </p>
                    <p id='lato-regular'>
                      We maintain well-organized and updated payment logs, allowing project stakeholders to generate accurate progress reports and ensure timely payments.
                    </p>
                  </p>
                  <h4 id='lato-bold' style={{ marginTop: '2rem', color: '#1975B9' }}>
                    Change Control & Variation Management
                  </h4>
                  <p id='lato-regular' style={{ marginBottom: '2rem' }}>
                    <p id='lato-bold' style={{ color: '#68B345' }}>
                      1. Effective Variation Order Management:
                    </p>
                    Change is a constant in construction projects, and our team is adept at managing variations through a well-defined procedure. Our variation order process includes:
                    <p id='lato-regular'>
                      <strong style={{ color: '#0175A6' }}>i) Change Request Documentation:</strong>Ensuring all changes are formally documented and communicated to all stakeholders.
                    </p>
                    <p id='lato-regular'>
                      <strong style={{ color: '#0175A6' }}>ii) Impact Analysis:</strong> Assessing the implications of changes on project scope, schedule, and costs to inform decision-making.
                    </p>
                    <p id='lato-regular'>
                      <strong style={{ color: '#0175A6' }}>iii) Approval Processes:</strong> Facilitating prompt approvals from relevant stakeholders to minimize delays.
                    </p>
                  </p>
                  <p id='lato-regular' style={{ marginBottom: '2rem' }}>
                    <p id='lato-bold' style={{ color: '#68B345' }}>
                      2. Dispute Resolution Services:
                    </p>
                    The complexities of construction projects often lead to disputes and claims. Our experienced team provides comprehensive dispute resolution services, which include:
                    <p id='lato-regular'>
                      <strong style={{ color: '#0175A6' }}>i) Mediation:</strong> Facilitating discussions between parties to reach a mutually agreeable solution.
                    </p>
                    <p id='lato-regular'>
                      <strong style={{ color: '#0175A6' }}>ii) Adjudication:</strong> Implementing quick resolutions through impartial adjudicators.
                    </p>
                    <p id='lato-regular'>
                      <strong style={{ color: '#0175A6' }}>iii) Arbitration:</strong> Engaging in formal arbitration proceedings when disputes cannot be resolved amicably.
                    </p>
                    <p id='lato-regular'>
                      <strong style={{ color: '#0175A6' }}>iv) Tiered Dispute Resolution:</strong> For larger projects, we establish additional mechanisms such as dispute resolution boards and steering committees to preemptively address conflicts.
                    </p>
                  </p>
                  <p id='lato-regular' style={{ marginBottom: '2rem' }}>
                    <p id='lato-bold' style={{ color: '#68B345' }}>
                      3. Professional Claim Management:
                    </p>
                    We offer expert services for managing claims arising from contract variations, delays, and other unforeseen events. Our approach includes:
                    <p id='lato-regular'>
                      <strong style={{ color: '#0175A6' }}>i) Claim Preparation:</strong> Documenting and substantiating claims with clear evidence and justifications.
                    </p>
                    <p id='lato-regular'>
                      <strong style={{ color: '#0175A6' }}>ii) Negotiation Support:</strong> Assisting clients in negotiations with contractors to resolve claims effectively.
                    </p>
                    <p id='lato-regular'>
                      <strong style={{ color: '#0175A6' }}>iii) Dispute Avoidance:</strong> Providing proactive strategies to mitigate potential claims and disputes.
                    </p>
                  </p>
                  <h4 id='lato-bold' style={{ marginTop: '2rem', color: '#1975B9' }}>
                    Final Account Settlement
                  </h4>
                  <p id='lato-regular' style={{ marginBottom: '2rem' }}>
                    <p id='lato-bold' style={{ color: '#68B345' }}>
                      1. Comprehensive Cost Management:
                    </p>
                    Cost Umbrella provides cost management services throughout all phases of project execution. Our final account settlement process includes:
                    <p id='lato-regular'>
                      <strong style={{ color: '#0175A6' }}>i) Cycle Calculation Review:</strong> Carefully repeating the entire cycle of calculations to ensure accuracy and completeness.
                    </p>
                    <p id='lato-regular'>
                      <strong style={{ color: '#0175A6' }}>ii) Engagement of Stakeholders:</strong> Actively involving project stakeholders in final account meetings to align expectations and confirm agreements.
                    </p>
                    <p id='lato-regular'>
                      <strong style={{ color: '#0175A6' }}>iii) Reporting Standards Compliance:</strong> Preparing final account reports that adhere to RICS-defined standards, ensuring transparency and accountability.
                    </p>
                  </p>
                  <p id='lato-regular' style={{ marginBottom: '2rem' }}>
                    <p id='lato-bold' style={{ color: '#68B345' }}>
                      2. Invoice Management:
                    </p>
                    Our team is proficient in managing interim payment schedules and certificates. Key aspects of our invoice management services include:
                    <p id='lato-regular'>
                      <strong style={{ color: '#0175A6' }}>i) Detailed Record Keeping:</strong> Maintaining comprehensive records of all invoicing activities to facilitate audits and ensure transparency.
                    </p>
                    <p id='lato-regular'>
                      <strong style={{ color: '#0175A6' }}>ii) Sub-Contractor Invoicing:</strong> Providing meticulous management of sub-contractor invoices to ensure all financial transactions are accurately recorded and reported.
                    </p>
                  </p>
                  <h4 id='lato-bold' style={{ marginTop: '2rem', color: '#1975B9' }}>
                    Why Choose Cost Umbrella?
                  </h4>
                  <p id='lato-regular'>
                    With <strong style={{ color: '#0175A6' }}>Cost Umbrella,</strong> clients gain access to a dedicated team of professionals who prioritize effective contract management and change control. Our commitment to excellence, combined with our extensive industry knowledge, enables us to deliver optimal outcomes for every project. We are dedicated to minimizing disputes, maximizing efficiency, and ensuring that all contractual obligations are met.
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

export default DetailedService6