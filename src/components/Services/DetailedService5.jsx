import React, { useEffect } from 'react'
import $ from 'jquery';
import image from '../../assets/Images/services/Software-Training.png'
import { Link } from 'react-router-dom';
const DetailedService5 = () => {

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
                <h1 id='lato-bold'>Software Training & Database / PMO</h1>
                <div className="msp-filters">
                  <h3 className="filter-label">Select by services:</h3>
                  <div className="filter">
                    <div className="filter-dropdown">
                      <h3 className="filter-title serviceswqq">Service</h3>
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
                    At <strong style={{ color: '#0175A6' }}>Cost Umbrella,</strong> we understand that a well-structured estimation department is pivotal for successful project management and delivery. Our expertise in software training and database management equips organizations to enhance their estimation capabilities and streamline project operations.
                  </p>
                  <h4 id='lato-bold' style={{ marginTop: '2rem', color: '#1975B9' }}>
                    Setting Up an Estimation Department:
                  </h4>
                  <p style={{ marginBottom: '2rem' }}>
                    <p id='lato-bold' style={{ color: '#68B345' }}>
                      1. Comprehensive Estimation Solutions:
                    </p>
                    <p id='lato-regular'>
                      We specialize in <strong style={{ color: '#0175A6' }}>detailed estimation processes,</strong> employing a meticulously <strong style={{ color: '#0175A6' }}>defined Work Breakdown Structure (WBS).</strong> Our team is adept at establishing accurate man-hour rates tailored to various crew compositions for relevant activities.
                    </p>
                    <p id='lato-regular'>
                      We provide a complete solution for setting up your estimation platform, including the development of guidelines, procedures, flow charts, and templates. Our unique estimate summaries give a clear picture of the project, effectively illustrating labor, materials, subcontract packages, major items, and preliminaries.
                    </p>
                  </p>
                  <p style={{ marginBottom: '2rem' }}>
                    <p id='lato-bold' style={{ color: '#68B345' }}>
                      2. Advanced Estimating Tools:
                    </p>
                    <p id='lato-regular'>
                      Our experience with industry-leading estimating tools such as <strong style={{ color: '#0175A6' }}>Candy (CSS), Timberline, InEight, and CostX</strong> sets us apart. Our team possesses in-depth knowledge of these software platforms, regularly engaging with developers to recommend enhancements that improve functionality.
                    </p>
                    <p id='lato-regular'>
                      We create interconnected worksheets that apply various approaches at sub-levels, ensuring robust estimations. Our training programs help individuals effectively utilize these tools and set up comprehensive estimating master files.
                    </p>
                  </p>
                  <p style={{ marginBottom: '2rem' }}>
                    <p id='lato-bold' style={{ color: '#68B345' }}>
                      3. Productivity and Man-Hour Studies:
                    </p>
                    <p>
                      We maintain a comprehensive productivity database for each construction activity, continually validating it against actual project outcomes. This database incorporates multiple factors to rationalize productivity in diverse regions and environments.
                    </p>
                    <p id='lato-regular'>
                      Our team assists in developing crew compositions and establishing man-hour rates based on accurate wage data and indirect costs.
                    </p>
                  </p>
                  <h4 id='lato-bold' style={{ marginTop: '2rem', color: '#1975B9' }}>
                    Project Management Office (PMO) Establishment:
                  </h4>
                  <p style={{ marginBottom: '2rem' }}>
                    <p id='lato-bold' style={{ color: '#68B345' }}>
                      1. Expert PMO Setup:
                    </p>
                    <p id='lato-regular'>
                      <strong style={{ color: '#0175A6' }}>Cost Umbrella</strong> offers expertise in establishing a PMO department to support seamless program and project delivery. We utilize our comprehensive databases and project control templates to monitor and control project performance effectively.
                    </p>
                    <p id='lato-regular'>
                      Whether you require a standalone PMO setup or an integrated approach involving multiple stakeholders and joint ventures, we tailor our services to fit your organizational needs.
                    </p>
                  </p>
                  <p style={{ marginBottom: '2rem' }}>
                    <p id='lato-bold' style={{ color: '#68B345' }}>
                      2. Guidelines and Procedures:
                    </p>
                    <p id='lato-regular'>
                      We have extensive experience developing guidelines, procedures, and reporting mechanisms in collaboration with project stakeholders. This results in a well-organized framework for project control, ensuring transparency and accountability throughout the project lifecycle.
                    </p>
                  </p>
                  <p style={{ marginBottom: '2rem' }}>
                    <p id='lato-bold' style={{ color: '#68B345' }}>
                      3. Benchmarking and Cost Forecasting:
                    </p>
                    <p id='lato-regular'>
                      Our benchmarking database is essential for accurately forecasting construction-related costs globally. We provide quarterly bulletins detailing construction costs, tender price inflation indices, real estate market outlooks, and material inflation trends.
                    </p>
                    <p id='lato-regular'>
                      Additionally, we produce Capital Expenditure (CapEx) estimates during feasibility studies and business planning, ensuring that projects are financially viable from the outset.
                    </p>
                  </p>
                  <p style={{ marginBottom: '2rem' }}>
                    <p id='lato-bold' style={{ color: '#68B345' }}>
                      4. Take-Off and Validation:
                    </p>
                    <p id='lato-regular'>
                      Our quantity surveyors, with over 20 years of experience in the Middle East, excel in using take-off tools like <strong style={{ color: '#0175A6' }}>Plan Swift and QTO.</strong> We employ parametric techniques to validate and verify Bills of Quantities (BOQs) before finalization, providing PEER reviews on BOQs prepared by other parties to ensure accuracy.
                    </p>
                  </p>
                  <h4 id='lato-bold' style={{ marginTop: '2rem', color: '#1975B9' }}>
                    Why Choose Cost Umbrella?
                  </h4>
                  <p id='lato-regular'>
                    By leveraging our extensive experience and industry knowledge, <strong style={{ color: '#0175A6' }}>Cost Umbrella</strong> empowers organizations to enhance their estimation processes and establish effective project management frameworks. Our commitment to excellence and attention to detail ensure that your projects are executed on time, within budget, and to the highest standards.
                  </p>
                  <h4 id='lato-bold' style={{ marginTop: '2rem', color: '#1975B9' }}>
                    Productivity / Manhour Studies
                  </h4>
                  <p id='lato-regular'>
                    Cost Umbrella secure a comprehensive productivity database for each construction
                    activity and keep validating on actual project outcomes. Our database contains multiple
                    factors to rationalize the productivities in different regions and environment. We help
                    companies to develop crew compositions and man-hour rates based on appropriate wages
                    and indirect costs.
                  </p>
                  <h4 id='lato-bold' style={{ marginTop: '2rem', color: '#1975B9' }}>
                    PMO Establishment / Guidelines:
                  </h4>
                  <p id='lato-regular'>
                    Cost Umbrella provides expertise to establish PMO department to support program and
                    project delivery. We utilize our comprehensive databases and project control templates
                    to monitor and control the project performance and delivery. We offer standalone PMO
                    setup or integrated with multiple stakeholders and joint ventures. We have experienced
                    in developing the guidelines, procedures and reporting mechanism in collaboration with
                    project stakeholders to establish a well-organized framework for project control.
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

export default DetailedService5