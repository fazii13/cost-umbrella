import React, { useEffect } from 'react'
import $ from 'jquery';
import image from '../../assets/Images/services/Program-Management-Project-Management.png'
import { Link } from 'react-router-dom';
const DetailedService1 = () => {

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
                <h1 id='lato-bold'>Program / Project Management</h1>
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
                    Capital investments across interconnected or multiple projects demand a strategic, integrated approach to ensure successful delivery. At Cost Umbrella, we specialize in Program Management Services for complex and multi-faceted capital programs. Our expertise lies in offering comprehensive solutions including estimation, cost planning, budgeting, scheduling, and cost control for each individual capital project, ensuring that every aspect is aligned to meet overall program objectives.
                  </p>
                  <p id='lato-regular'>
                    We recognize that project scope, cost, and time are interdependent and must be managed efficiently to ensure a seamless execution. Our team adopts advanced tracking and reporting methodologies, developing robust data collection frameworks and baseline budgets that serve as benchmarks for measuring and monitoring project performance throughout the lifecycle.
                  </p>
                  <h4 id='lato-bold' style={{ marginTop: '2rem', color: '#1975B9' }}>
                    Project Management Services:
                  </h4>
                  <p id='lato-regular'>
                    <strong style={{ color: '#68B345' }}>• Initiation and Planning:</strong> We start by thoroughly understanding your project goals, defining clear deliverables, and developing a comprehensive project plan that includes scope definition, resource allocation, and risk management.
                  </p>
                  <p id='lato-regular'>
                    <strong style={{ color: '#68B345' }}>• Execution and Monitoring:</strong> During project execution, our focus is on managing resources effectively, communicating with stakeholders, and tracking key performance metrics. Our continuous monitoring ensures that any deviations from the plan are swiftly addressed to keep the project on track.
                  </p>
                  <p id='lato-regular'>
                    <strong style={{ color: '#68B345' }}>• Project Closeout and Handover:</strong> Once the project is completed, we manage the handover process, ensuring that all deliverables meet the required quality standards and are transitioned smoothly to the client or operational team.
                  </p>
                  <h4 id='lato-bold' style={{ marginTop: '2rem', color: '#1975B9' }}>
                    Program Management:
                  </h4>
                  <p id='lato-regular'>
                    Program management differs from individual project management in its scale and complexity, often involving the management of multiple interrelated projects. Cost Umbrella provides end-to-end program management services to ensure that all your projects are aligned with broader organizational goals and delivered in a coordinated manner.
                  </p>
                  <h4 id='lato-bold' style={{ marginTop: '2rem', color: '#1975B9' }}>
                    Our Program Management Services Include:
                  </h4>
                  <p id='lato-regular'>
                    <strong style={{ color: '#68B345' }}>• Concept / Initiation:</strong> We help you define the program’s objectives, scope, and overall vision. By conducting a detailed needs assessment and developing a high-level roadmap, we ensure that each project within the program is aligned with your strategic business goals.
                  </p>
                  <p id='lato-regular'>
                    <strong style={{ color: '#68B345' }}>• Budgeting / Cost Plans:</strong> We develop comprehensive cost plans for each project within the program. Our focus on detailed cost estimation and financial planning ensures that the program is financially viable from inception through completion, minimizing cost overruns and maintaining financial control.
                  </p>
                  <p id='lato-regular'>
                    <strong style={{ color: '#68B345' }}>• Tendering / Quantity Take-Off / Scheduling:</strong> Our team handles the tendering process, ensuring that the right contractors and suppliers are selected. We also manage quantity take-off (QTO) to ensure accurate cost assessments and scheduling to ensure that each project component is completed on time.
                  </p>
                  <p id='lato-regular'>
                    <strong style={{ color: '#68B345' }}>• Project Control / Invoicing:</strong> We use advanced project control methodologies to monitor the progress of each project and the overall program. This includes tracking key milestones, managing invoicing, and ensuring that all financial obligations are met promptly and accurately.
                  </p>
                  <p id='lato-regular'>
                    <strong style={{ color: '#68B345' }}>• Project Close-Out / Sustainability (ESG):</strong> We ensure that every project within the program is closed out efficiently and meets both the contractual and sustainability requirements. Our commitment to Environmental, Social, and Governance (ESG) factors means that we incorporate sustainable practices throughout the program lifecycle, ensuring long-term positive impact while minimizing environmental risks.
                  </p>
                  <h4 id='lato-bold' style={{ marginTop: '2rem', color: '#1975B9' }}>
                    Why Choose Us:
                  </h4>
                  <p id='lato-regular'>
                    <strong style={{ color: '#68B345' }}>• Tailored Program Management Solutions:</strong> We customize our program management approach to meet the specific needs of your business, ensuring alignment with your strategic objectives.
                  </p>
                  <p id='lato-regular'>
                    <strong style={{ color: '#68B345' }}>• Holistic Program Oversight:</strong> We manage all aspects of the program, from budgeting and tendering to project control and sustainability, ensuring that every project contributes to the overall success.
                  </p>
                  <p id='lato-regular'>
                    <strong style={{ color: '#68B345' }}>• Proven Methodologies:</strong> Our expertise in managing large-scale, complex programs ensures that your projects are completed on time, within budget, and in line with quality expectations.
                  </p>
                  <p id='lato-regular'>
                    <strong style={{ color: '#68B345' }}>• Sustainability Focus:</strong> We integrate sustainability and ESG principles into every phase of the program, ensuring that your projects are not only successful but also responsible.
                  </p>
                  <p id='lato-regular'>
                    At Cost Umbrella, our integrated approach to Project Management and Program Management guarantees that your projects, whether individual or as part of a larger program, are delivered with precision, transparency, and sustainability at the forefront.
                  </p>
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
        </div >
      </div >


    </>

  )
}

export default DetailedService1