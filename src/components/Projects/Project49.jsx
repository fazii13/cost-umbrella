import React, { useEffect } from "react";
import project49 from "../../assets/Images/projects/Qiddiyah.jpg";
import { Link } from "react-router-dom";
import "../Leadership/Leaders.css";
import "../Leadership/Leaders2.scss";
import Team2 from "../../assets/Images/Team/Team2.png";
import Team1 from "../../assets/Images/Team/Team3.png";
import Board1 from "../../assets/Images/Team/Board1.png";
import Board4 from "../../assets/Images/Team/Board4.png";
const Project49 = () => {
  useEffect(() => {
    // Delay the initialization to ensure the DOM is fully ready
    const timer = setTimeout(() => {
      initJQueryFunctions();
    }, 10); // Adjust the delay as necessary

    return () => clearTimeout(timer); // Cleanup the timer on unmount
  }, []);

  useEffect(() => {
    // Scroll to top when the component mounts
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <div className="wrap" role="document">
        <div className="content" style={{ textAlign: "justify" }}>
          <main className="main">
            <div className="msp-header costumbrella-msp-header msp-single-header single-project-header">
              <div className="costumbrella-msp-header-container">
                <h1 id="lato-bold">Qiddiyah (Janadriah) Road & Bridges</h1>
                <h3 id="lato-regular" className="project-location">
                  Saudi Arabia
                </h3>
              </div>
            </div>
            <div
              className="msp-featured-image"
              style={{
                backgroundImage: `url(${project49})`,
              }}
            />
            <div className="costumbrella-page-content">
              <div className="costumbrella-content-container costumbrella-content-container-narrow">
                <div className="costumbrella-main-content">
                  <p id="lato-regular">
                    The Qiddiya Investment Company (QIC), established in 2018 by
                    Saudi Arabia’s Public Investment Fund, is developing Qiddiya
                    as a premier entertainment destination in line with Vision
                    2030. The Qiddiya (Janadriah) Road & Bridges Project is set
                    to transform entertainment and cultural engagement in Saudi
                    Arabia, focusing on sustainability and innovative design.
                    Located 45 kilometers west of Riyadh, Qiddiya aims to become
                    a central cultural and recreational hub.
                  </p>
                  <p
                    id="lato-bold"
                    style={{ color: "#1975B9" }}
                    className="editor-emphasized"
                  >
                    Resort Core District
                  </p>
                  <p id="lato-regular">
                    The “Theme Park of Theme Parks” will feature:
                  </p>
                  <p id="lato-regular">• Six Flags and Water Theme Parks</p>
                  <p id="lato-regular">• Speed Park with an F1 racetrack</p>
                  <p id="lato-regular">
                    • Retail and dining areas in East and West Villages
                  </p>
                  <p id="lato-regular">
                    • Future theme parks and a ‘sky-train’ for transport
                  </p>
                  <p
                    id="lato-bold"
                    style={{ color: "#1975B9 ", marginTop: "2rem" }}
                    className="editor-emphasized"
                  >
                    Scope of Work
                  </p>
                  <p>Key elements include:</p>
                  <p style={{ fontWeight: "bold", color: "#68B345  " }}>
                    Road Network:
                  </p>
                  <p>Access and service roads</p>
                  <p style={{ fontWeight: "bold", color: "#68B345  " }}>
                    Utilities:
                  </p>
                  <p id="lato-regular">
                    Wet and dry networks for water, sewage, electricity, and
                    communications
                  </p>
                  <p style={{ fontWeight: "bold", color: "#68B345  " }}>
                    Bridges:
                  </p>
                  <p id="lato-regular">
                    One underpass and seven at-grade bridges
                  </p>
                  <p style={{ fontWeight: "bold", color: "#68B345  " }}>
                    Infrastructure:
                  </p>
                  <p id="lato-regular">
                    Retaining walls, tanks, pumping stations, and district
                    cooling systems
                  </p>

                  {/* <div className="wp-block-columns westkpwloon-images">
                                        <div className="wp-block-column">
                                            <figure className="wp-block-image size-large">
                                                <img
                                                    src="https://costumbrella.com/content/wp-content/uploads/2023/10/Autonomous-Vehicle_3_20221014-edited.jpg"
                                                    alt=""
                                                    className="wp-image-110425"
                                                />
                                            </figure>
                                        </div>
                                        <div className="wp-block-column">
                                            <figure className="wp-block-image size-large is-resized">
                                                <img
                                                    loading="lazy"
                                                    src="https://costumbrella.com/content/wp-content/uploads/2023/10/Autonomous-Vehicle_thumbnail_20221014-1-e1696849502310-edited-1.jpg"
                                                    alt="Image source: https://www.westkowloon.hk/en/"
                                                    className="wp-image-110428"
                                                    width={725}
                                                    height="407.8125"
                                                />
                                            </figure>
                                            <p />
                                        </div>
                                    </div> */}
                  <p
                    className="editor-emphasized"
                    style={{ marginTop: "4rem" }}
                  >
                    <h4 id="lato-bold" style={{ color: "#1975B9" }}>
                      Pre Contract
                    </h4>
                    <p id="lato-regular">
                      Bottoms-up estimation (Class 1 - AACE) (tendering),
                      Detailed BOQ Preparation, Technical submittal and
                      commercial submittal.
                    </p>
                    <p id='lato-bold' className="editor-emphasized" style={{ marginTop: '4rem', color: '#1975B9' }}>
                      Contact Us
                    </p>
                    <div className="row mt-4">
                      {/* column */}
                      <div className="col-12 col-lg-10">
                        <div
                          style={{
                            borderRadius: "10px",
                            overflow: "hidden",
                            boxShadow: "0 4px 21px -12px rgba(0, 0, 0, 0.66)",
                          }}
                          className="card card-shadow border-0 mb-4"
                        >
                          {/* Row */}
                          <div className="row no-gutters">
                            <div
                              className="col-5"
                              style={{ maxHeight: "157px" }}
                            >
                              <img
                                src={Team2}
                                alt="Team Member"
                                className="img-fluid"
                                maxHeight="125px"
                              />
                            </div>
                            <div className="col-7 bg-white">
                              <div className="pd-4">
                                <h6
                                  style={{ color: "#0175A6" }}
                                  className="mb-3 fw-bold"
                                  id="lato-bold"
                                >
                                  Khuraam Sehzad
                                </h6>
                                <p
                                  id="lato-regular"
                                  style={{ color: "#6c757d" }}
                                >
                                  Manager Quantity
                                </p>
                                <p
                                  id="lato-regular"
                                  style={{ color: "#6c757d" }}
                                >
                                  info@costumbrella.com
                                </p>
                              </div>
                            </div>
                          </div>
                          {/* Row */}
                        </div>
                      </div>
                    </div>
                    <div className="row mt-4">
                      {/* column */}
                      <div className="col-12 col-lg-10">
                        <div
                          style={{
                            borderRadius: "10px",
                            overflow: "hidden",
                            boxShadow: "0 4px 21px -12px rgba(0, 0, 0, 0.66)",
                          }}
                          className="card card-shadow border-0 mb-4"
                        >
                          {/* Row */}
                          <div className="row no-gutters">
                            <div
                              className="col-5"
                              style={{ maxHeight: "157px" }}
                            >
                              <img
                                src={Board1}
                                alt="Team Member"
                                className="img-fluid"
                                maxHeight="125px"
                              />
                            </div>
                            <div className="col-7 bg-white">
                              <div className="pd-4">
                                <h6
                                  style={{ color: "#0175A6" }}
                                  className="mb-3 fw-bold"
                                  id="lato-bold"
                                >
                                  Abu Bakar
                                </h6>
                                <p
                                  id="lato-regular"
                                  style={{ color: "#6c757d" }}
                                >
                                  Regional Director
                                </p>
                                <p
                                  id="lato-regular"
                                  style={{ color: "#6c757d" }}
                                >
                                  info@costumbrella.com
                                </p>
                              </div>
                            </div>
                          </div>
                          {/* Row */}
                        </div>
                      </div>
                    </div>
                    <div className="row mt-4">
                      {/* column */}
                      <div className="col-12 col-lg-10">
                        <div
                          style={{
                            borderRadius: '10px',
                            overflow: 'hidden',
                            boxShadow: '0 4px 21px -12px rgba(0, 0, 0, 0.66)'
                          }}
                          className="card card-shadow border-0 mb-4"
                        >
                          {/* Row */}
                          <div className="row no-gutters">
                            <div className="col-5" style={{ maxHeight: '157px' }}>
                              <img
                                src={Team1}
                                alt="Team Member"
                                className="img-fluid"
                                maxHeight='125px'
                              />
                            </div>
                            <div className="col-7 bg-white">
                              <div className="pd-4">
                                <h6 style={{ color: '#0175A6' }} className="mb-3 fw-bold" id="lato-bold">
                                  Zille Huma
                                </h6>
                                <p id='lato-regular' style={{ color: '#6c757d' }}>Senior Coordinator</p>
                                <p id='lato-regular' style={{ color: '#6c757d' }}>info@costumbrella.com</p>
                              </div>
                            </div>
                          </div>
                          {/* Row */}
                        </div>
                           <Link
                          className="costumbrella-global-cta costumbrella-global-cta-bold costumbrella-global-cta-sml  costumbrella-global-cta"
                          to="/projects"
                          style={{ color: '#0175A6' }}
                        >
                          All Projects
                        </Link>
                      </div>
                    </div>
                  </p>
                </div>
                <div className="costumbrella-sidebar">
                  <div className="sidebar-item">
                    <div className="sidebar-item side-project-services">
                      <h4
                        id="lato-bold"
                        style={{
                          margin: "0",
                          color: "#1975B9",
                          borderBottom: "solid 1px",
                          marginBottom: "20px",
                          padding: "5px 2px",
                        }}
                      >
                        Project Overview
                      </h4>
                      <ul className="side-project-services-list">
                        <li className="side-project-services-item">
                          <a
                            id="lato-bold"
                            style={{ color: "#68B345 ", fontSize: "1rem" }}
                          >
                            SECTOR
                          </a>
                          <p id="lato-regular">Education</p>
                        </li>
                        <li className="side-project-services-item">
                          <a
                            id="lato-bold"
                            style={{ color: "#68B345 ", fontSize: "1rem" }}
                          >
                            BUA (m²)
                          </a>
                          <p id="lato-regular">400000</p>
                        </li>
                        <li className="side-project-services-item">
                          <a
                            id="lato-bold"
                            style={{ color: "#68B345 ", fontSize: "1rem" }}
                          >
                            Contract Value
                          </a>
                          <p id="lato-regular">$106 Million</p>
                        </li>
                        <li className="side-project-services-item">
                          <a
                            id="lato-bold"
                            style={{ color: "#68B345 ", fontSize: "1rem" }}
                          >
                            Region
                          </a>
                          <p id="lato-regular">Saudi Arbia</p>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="sidebar-item">
                    <div className="sidebar-item side-project-services">
                      <h2
                        id="lato-bold"
                        style={{
                          margin: "0",
                          color: "#1975B9",
                          borderBottom: "solid 1px",
                          marginBottom: "20px",
                          padding: "5px 2px",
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
                  </div>{" "}
                </div>
              </div>
            </div>{" "}
          </main>
        </div>
      </div>
    </>
  );
};

export default Project49;
