import React, { useEffect } from "react";
import project50 from "../../assets/Images/projects/Ocean Golf Course Project.jpeg";
import { Link } from "react-router-dom";
import "../Leadership/Leaders.css";
import "../Leadership/Leaders2.scss";
import Team1 from "../../assets/Images/Team/Team3.png";
import Team2 from "../../assets/Images/Team/Team2.png";
import Board1 from "../../assets/Images/Team/Board1.png";
import Board4 from "../../assets/Images/Team/Board4.png";
const Project50 = () => {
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
                <h1 id="lato-bold">Ocean Golf Course Project</h1>
                <h3 id="lato-regular" className="project-location">
                  Saudi Arabia
                </h3>
              </div>
            </div>
            <div
              className="msp-featured-image"
              style={{
                backgroundImage: `url(${project50})`,
              }}
            />
            <div className="costumbrella-page-content">
              <div className="costumbrella-content-container costumbrella-content-container-narrow">
                <div className="costumbrella-main-content">
                  <p id="lato-regular">
                    AMAALA, mandated by the Crown Prince of Saudi Arabia, aims
                    to create an exclusive 7-Star Ultra-Luxury hospitality
                    experience along the Red Sea, targeting ultra-high-net-worth
                    individuals while prioritizing sustainability and zero
                    environmental impact.
                  </p>
                  <p
                    id="lato-bold"
                    style={{ color: "#1975B9 ", marginTop: "2rem" }}
                    className="editor-emphasized"
                  >
                    Objectives:
                  </p>
                  <p id="lato-regular">
                    • Develop a premier luxury destination.
                  </p>
                  <p id="lato-regular">
                    • Ensure zero environmental impact and enhance biodiversity.
                  </p>
                  <p id="lato-regular">
                    • Attract foreign investment and create jobs.
                  </p>
                  <p id="lato-regular">
                    • Promote education and sustainable practices.
                  </p>
                  <p
                    id="lato-bold"
                    style={{ color: "#1975B9 ", marginTop: "2rem" }}
                    className="editor-emphasized"
                  >
                    Key Features:
                  </p>
                  <p id="lato-regular">
                    • Triple Bay masterplan to stimulate growth.
                  </p>
                  <p id="lato-regular">
                    • Unique natural attractions and proximity to UNESCO sites.
                  </p>
                  <p id="lato-regular">
                    • Ocean Golf Course designed for sustainability.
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
                        <li className="side-project-services-item">
                          <Link
                            to="/services-details/program/project-management"
                            style={{ color: "#68B345" }}
                          >
                            Program / Project Management{" "}
                          </Link>
                        </li>
                        <li className="side-project-services-item">
                          <Link
                            to="/services-details/capital-budgeting"
                            style={{ color: "#68B345" }}
                          >
                            Capital Budgeting{" "}
                          </Link>
                        </li>
                        <li className="side-project-services-item">
                          <Link
                            to="/services-details/quantity-surveying"
                            style={{ color: "#68B345" }}
                          >
                            Quantity Surveying (BOQ){" "}
                          </Link>
                        </li>
                        <li className="side-project-services-item">
                          <Link
                            to="/services-details/procurement"
                            style={{ color: "#68B345" }}
                          >
                            Procurement{" "}
                          </Link>
                        </li>
                        <li className="side-project-services-item">
                          <Link
                            to="/services-details/software-training"
                            style={{ color: "#68B345" }}
                          >
                            Software Training & Database{" "}
                          </Link>
                        </li>
                        <li className="side-project-services-item">
                          <Link
                            to="/services-details/contract-management"
                            style={{ color: "#68B345" }}
                          >
                            Contract Management{" "}
                          </Link>
                        </li>
                        <li className="side-project-services-item">
                          <Link
                            to="/services-details/project-control"
                            style={{ color: "#68B345" }}
                          >
                            Project Control / Procurement{" "}
                          </Link>
                        </li>
                        <li className="side-project-services-item">
                          <Link
                            to="/services-details/cost-management"
                            style={{ color: "#68B345" }}
                          >
                            Cost Management (Tendering & Scheduling){" "}
                          </Link>
                        </li>
                        <li className="side-project-services-item">
                          <Link
                            to="/services-details/value-engineering"
                            style={{ color: "#68B345" }}
                          >
                            Value Engineering
                          </Link>
                        </li>
                        <li className="side-project-services-item">
                          <Link
                            to="/services-details/lifecycle-costing"
                            style={{ color: "#68B345" }}
                          >
                            Lifecycle Costing (LCC)
                          </Link>
                        </li>
                        <li className="side-project-services-item">
                          <Link
                            to="/services-details/architecture&management"
                            style={{ color: "#68B345" }}
                          >
                            CDM Architecture & Cost Management
                          </Link>
                        </li>
                        <li className="side-project-services-item">
                          <Link
                            to="/services-details/building-surveying"
                            style={{ color: "#68B345" }}
                          >
                            Building Surveying
                          </Link>
                        </li>
                        <li className="side-project-services-item">
                          <Link
                            to="/services-details/PPP/P3"
                            style={{ color: "#68B345" }}
                          >
                            PPP/P3 Advisory
                          </Link>
                        </li>
                        <li className="side-project-services-item">
                          <Link
                            to="/services-details/BIM-management"
                            style={{ color: "#68B345" }}
                          >
                            BIM Management
                          </Link>
                        </li>
                        <li className="side-project-services-item">
                          <Link
                            to="/services-details/construction-management"
                            style={{ color: "#68B345" }}
                          >
                            Construction Management
                          </Link>
                        </li>
                        <li className="side-project-services-item">
                          <Link
                            to="/services-details/carbon-emission"
                            style={{ color: "#68B345" }}
                          >
                            Carbon Emission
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

export default Project50;
