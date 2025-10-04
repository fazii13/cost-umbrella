import React, { useEffect } from 'react'
import project54 from '../../assets/Images/projects/Lifestyle living project jeddah.png';
import { Link } from 'react-router-dom';
import '../Leadership/Leaders.css'
import '../Leadership/Leaders2.scss'
import Team2 from '../../assets/Images/Team/Team2.png'
import Board1 from '../../assets/Images/Team/Board1.png'
import Team1 from '../../assets/Images/Team/Team3.png'
const Project54 = () => {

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
        <div className="content" style={{ textAlign: 'justify' }}>
          <main className="main">
            <div className="msp-header costumbrella-msp-header msp-single-header single-project-header">
              <div className="costumbrella-msp-header-container">
                <h1 id="lato-bold">
                  LifeStyle Living Project Jeddah
                </h1>
                <h3 id="lato-regular" className="project-location">Saudi Arabia</h3>
              </div>
            </div>
            <div
              className="msp-featured-image"
              style={{
                backgroundImage: `url(${project54})`,
              }}
            />
            <div className="costumbrella-page-content">
              <div className="costumbrella-content-container costumbrella-content-container-narrow">
                <div className="costumbrella-main-content">
                  <p id="lato-regular">
                    The project is located in corniche road, City of Jeddah, Kingdom of Saudi Arabia.
                    The Proposed serviced apartments tower has G+11 floors, 1 levels of basement parking.
                    The design has to embrace the hotel character, quirks and eccentricities! Travelers want adventure, newness and uniqueness. They want their vacation to be different to everyone else’s, and that means creating something really unique and compelling in our design to create memories that last a lifetime.
                  </p>
                  <p id="lato-regular">
                    The lobby has to be more innovative and functional in new and more useful ways. Lobbies need to be designed into multi-use spaces for casual and formal meetings, for guests to catch up on work or catch a quick meal while they wait for friends or an appointment. We need to have creative segmentation, creating formal and informal spaces that are zoned for different uses and separated by living walls, art or even multimedia stations.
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
                  <p className="editor-emphasized" style={{ marginTop: '4rem' }}>
                    <h4 id="lato-bold" style={{ color: '#1975B9' }}>
                      Pre Contract
                    </h4>
                    <p id="lato-regular">
                      Cost Plan 1 (Concept Stage)
                    </p>
                    <p id="lato-regular">
                      Cost Plan 2 (Schematic Stage)
                    </p>
                    <p id="lato-regular">
                      Cost Plan 3 (Detailed Design)
                    </p>
                    <p id="lato-regular">
                      Value Engineering
                    </p>
                    <p id="lato-regular">
                      RFQ and Quotation
                    </p>
                    <p id='lato-bold' className="editor-emphasized" style={{ marginTop: '4rem', color: '#1975B9' }}>
                      Contact Us
                    </p>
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
                                src={Team2}
                                alt="Team Member"
                                className="img-fluid"
                                maxHeight='125px'
                              />
                            </div>
                            <div className="col-7 bg-white">
                              <div className="pd-4">
                                <h6 style={{ color: '#0175A6' }} className="mb-3 fw-bold" id="lato-bold">
                                  Khuraam Sehzad
                                </h6>
                                <p id='lato-regular' style={{ color: '#6c757d' }}>Manager Quantity</p>
                                <p id='lato-regular' style={{ color: '#6c757d' }}>info@costumbrella.com</p>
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
                                src={Board1}
                                alt="Team Member"
                                className="img-fluid"
                                maxHeight='125px'
                              />
                            </div>
                            <div className="col-7 bg-white">
                              <div className="pd-4">
                                <h6 style={{ color: '#0175A6' }} className="mb-3 fw-bold" id="lato-bold">
                                  Abu Bakar
                                </h6>
                                <p id='lato-regular' style={{ color: '#6c757d' }}>Regional Director
                                </p>
                                <p id='lato-regular' style={{ color: '#6c757d' }}>info@costumbrella.com</p>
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
                          margin: '0',
                          color: '#1975B9',
                          borderBottom: 'solid 1px',
                          marginBottom: '20px',
                          padding: '5px 2px',
                        }}
                      >
                        Project Overview
                      </h4>
                      <ul className="side-project-services-list">
                        <li className="side-project-services-item">
                          <a id="lato-bold"
                            style={{ color: '#68B345 ', fontSize: '1rem' }}
                          >
                            SECTOR
                          </a>
                          <p id="lato-regular">
                            Hospitality
                          </p>
                        </li>
                        <li className="side-project-services-item">
                          <a id="lato-bold"
                            style={{ color: '#68B345 ', fontSize: '1rem' }}
                          >
                            BUA (m²)
                          </a>
                          <p id="lato-regular">
                            7,278
                          </p>
                        </li>
                        <li className="side-project-services-item">
                          <a id="lato-bold"
                            style={{ color: '#68B345 ', fontSize: '1rem' }}
                          >
                            Contract Value
                          </a>
                          <p id="lato-regular">
                            $75 Million
                          </p>
                        </li>
                        <li className="side-project-services-item">
                          <a id="lato-bold"
                            style={{ color: '#68B345 ', fontSize: '1rem' }}
                          >
                            Region
                          </a>
                          <p id="lato-regular">
                            Saudi Arabia
                          </p>
                        </li>
                      </ul>
                    </div>
                  </div>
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
                  {" "}
                </div>
              </div>
            </div>{" "}
          </main>
        </div>
      </div>


    </>
  )
}

export default Project54;