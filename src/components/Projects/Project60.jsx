import React, { useEffect } from "react";
import image from "../../assets/Images/projects/NUST-University-Islamabad.png";
import { Link } from "react-router-dom";
import "../Leadership/Leaders.css";
import "../Leadership/Leaders2.scss";
import Team2 from "../../assets/Images/Team/Team2.png";
import Board1 from "../../assets/Images/Team/Board1.png";
import Board4 from "../../assets/Images/Team/Board4.png";
const Project60 = () => {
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
                <h1>NUST University Islamabad</h1>
                <h3 className="project-location">Pakistan</h3>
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
                <div className="costumbrella-main-content">
                  <p>
                    The National University of Sciences & Technology is a
                    multi-campus public research university having its main
                    campus in Islamabad, Pakistan. The campus in Sector H-12
                    Islamabad was initiated in 2008. Besides NUST Headquarters,
                    the schools and institutes that were relocated to this
                    campus. The campus is spread over 707 acres (2.86 km2) of
                    land. Sports facilities such as cricket, volleyball courts,
                    basketball, soccer and squash courts are present while
                    hockey stadium and tennis courts are under construction.Team
                    Cost Umbrella worked for pre and post contract activities
                    for hostels, IME & DOR, printing press and medical center
                    building.
                  </p>
                  <div className="wp-block-columns westkpwloon-images">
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
                  </div>
                  <p className="editor-emphasized">
                    Pre Contract
                    <p>
                      Main Contractor Invoicing, Sub Contractor Invoicing, Cost
                      Control, Procurement.
                    </p>
                  </p>
                  <p className="editor-emphasized">
                    Post Contract
                    <p>
                      Bottoms-up estimation (Class 1 - AACE) (tendering),
                      Detailed BOQ Preparation.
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
                                src={Board4}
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
                                  Zille Huma
                                </h6>
                                <p
                                  id="lato-regular"
                                  style={{ color: "#6c757d" }}
                                >
                                  Senior Coordinator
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
                  </p>
                </div>
                <div className="costumbrella-sidebar">
                  <div className="sidebar-item">
                    <div className="sidebar-item side-project-services">
                      <h5>Project Overview</h5>
                      <ul className="side-project-services-list">
                        <li className="side-project-services-item">
                          <a style={{ fontWeight: "bold", fontSize: "1rem" }}>
                            SECTOR
                          </a>
                          <p>Education</p>
                        </li>
                        <li className="side-project-services-item">
                          <a style={{ fontWeight: "bold", fontSize: "1rem" }}>
                            BUA (m²)
                          </a>
                          <p>26,000</p>
                        </li>
                        <li className="side-project-services-item">
                          <a style={{ fontWeight: "bold", fontSize: "1rem" }}>
                            Contract Value
                          </a>
                          <p>$5 Million</p>
                        </li>
                        <li className="side-project-services-item">
                          <a style={{ fontWeight: "bold", fontSize: "1rem" }}>
                            Region
                          </a>
                          <p>Pakistan</p>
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

export default Project60;
