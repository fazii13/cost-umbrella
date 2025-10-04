import React, { useEffect } from 'react'
import $ from 'jquery';
import image from '../../assets/Images/services/Procurement.png'
import { Link } from 'react-router-dom';
const DetailedService4 = () => {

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
                <h1>Procurement</h1>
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
                    At <strong style={{ color: '#0175A6' }}>Cost Umbrella,</strong> we recognize that establishing the most effective procurement and contract strategy is crucial before embarking on any development project. Our seasoned team is well-versed in various procurement options, from traditional models to fast-track solutions where design and construction overlap seamlessly.
                  </p>
                  <h4 id='lato-bold' style={{ marginTop: '2rem', color: '#1975B9' }}>
                    Our Comprehensive Procurement Services Include:
                  </h4>
                  <p id='lato-regular' style={{ marginBottom: '2rem' }}>
                    <p id='lato-bold' style={{ color: '#68B345' }}>
                      1. Strategic Procurement Planning:
                    </p>
                    We collaborate with stakeholders to identify and implement the most appropriate procurement strategy tailored to your project's unique requirements. Our approach ensures that procurement aligns with the overall project budget and objectives, facilitating a smooth execution.
                  </p>
                  <p id='lato-regular' style={{ marginBottom: '2rem' }}>
                    <p id='lato-bold' style={{ color: '#68B345' }}>
                      2. Diverse Procurement Methods:
                    </p>
                    <p id='lato-regular' style={{ marginBottom: '1rem' }}>
                      Utilizing industry-recognized techniques, we offer a range of procurement methods, including:
                    </p>
                    <p id='lato-regular' style={{ color: '#0175A6' }}>
                      i) <strong>Open Tendering</strong>
                    </p>
                    <p id='lato-regular' style={{ color: '#0175A6' }}>
                      ii) <strong>Selective Tendering </strong>
                    </p>
                    <p id='lato-regular' style={{ color: '#0175A6' }}>
                      iii) <strong>Request for Proposal (RFP)</strong>
                    </p>
                    <p id='lato-regular' style={{ color: '#0175A6' }}>
                      iv) <strong>Two-Stage Tendering</strong>
                    </p>
                    <p id='lato-regular' style={{ color: '#0175A6' }}>
                      v) <strong>Request for Quotations (RFQ)</strong>
                    </p>
                    <p id='lato-regular' style={{ color: '#0175A6' }}>
                      vi) <strong>Single-Sourcing</strong>
                    </p>
                    <p id='lato-regular' style={{ marginTop: '1rem' }}>
                      We maintain a transparent procurement process, ensuring all activities are well-documented to uphold integrity and accountability.
                    </p>
                  </p>
                  <p id='lato-regular' style={{ marginBottom: '2rem' }}>
                    <p id='lato-bold' style={{ color: '#68B345' }}>
                      3. Supplier Identification and Evaluation:
                    </p>
                    Our systematic approach to supplier identification and evaluation enables us to compile a comprehensive database of commercially and technically qualified suppliers and contractors. This ensures competitive pricing and compliance with RFP requirements, facilitating informed decision-making.
                  </p>
                  <p id='lato-regular' style={{ marginBottom: '2rem' }}>
                    <p id='lato-bold' style={{ color: '#68B345' }}>
                      4. Comprehensive Bid Management:
                    </p>
                    We offer end-to-end bid management services, overseeing the entire process from bid package creation to contract award. Our experts ensure meticulous documentation to mitigate potential conflicts or disputes between contractors and clients. We maintain thorough records of all correspondence throughout pre-and post-contract activities.
                  </p>
                  <p id='lato-regular' style={{ marginBottom: '2rem' }}>
                    <p id='lato-bold' style={{ color: '#68B345' }}>
                      5. RFQ Packages and Purchase Order Creation:
                    </p>
                    Cost Umbrella provides clear and presentable templates for purchase orders, purchase requests, and vendor analyses. Our attention to detail ensures that all relevant information is captured before releasing work elements, streamlining the procurement workflow.
                  </p>
                  <p id='lato-regular' style={{ marginBottom: '2rem' }}>
                    <p id='lato-bold' style={{ color: '#68B345' }}>
                      6. Vendor Analysis:
                    </p>
                    Effective vendor management is critical for successful procurement. Our team conducts in-depth vendor analyses, producing correlation studies that highlight the strengths and weaknesses of various contractors. This enables stakeholders to make well-informed decisions when awarding contracts, ensuring quality and reliability.
                  </p>
                  <h4 id='lato-bold' style={{ marginTop: '2rem', color: '#1975B9' }}>
                    Why Choose Cost Umbrella for Procurement?
                  </h4>
                  <p id='lato-regular'>
                    At <strong style={{ color: '#0175A6' }}>Cost Umbrella,</strong> we stand out for our expertise and experience, with a team of industry professionals possessing extensive knowledge in cost management, tendering, and scheduling, which ensures high-quality service delivery. We recognize that every project is unique; therefore, we tailor our solutions to address the specific needs and challenges of our clients. Our proactive approach to cost management focuses on anticipating and mitigating risks while enhancing overall project success. Moreover, our commitment to excellence, characterized by our dedication to quality, transparency, and collaboration, drives us to achieve the best possible outcomes for our clients.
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

export default DetailedService4