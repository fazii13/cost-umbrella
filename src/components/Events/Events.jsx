import React, { useEffect } from 'react'
import { Link } from 'react-router-dom';
const Events = () => {

    useEffect(() => {
        // Scroll to top when the component mounts
        window.scrollTo(0, 0);
    }, []);

    return (
        <>

            <div className="press-releases-landing-wrapper" id='lato-regular'>

                <div className="press-releases-landing-body">
                    <div className="press-releases-landing-body-container">
                        <div className="press-releases-landing-body-content">

                            <div
                                id="press-releases-list-count"
                                className="press-releases-list-container"
                                listcount={1205}
                            >
                                <div className="press-release-item-wrapper">
                                    <div className="press-release-item-container">
                                        <div className="pr-title">
                                            <h2 style={{ color: '#1975B9' }} id='lato-bold'>

                                                Cost Umbrella’s Annual Lunch: <br /> A Celebration of Team Spirit

                                            </h2>
                                        </div>

                                        <div className="pr-excerpt" id='lato-regular'>
                                            <p>
                                                As part of their team-building agenda, Cost Umbrella held its Annual Lunch
                                                where all the employees gathered to appreciate all that has been accomplished.
                                                The program included a sumptuous menu which was accessible to all and helped create a friendly
                                                atmosphere within the gathering.
                                            </p>

                                        </div>
                                        <div className="pr-excerpt" id='lato-regular'>
                                            <p>
                                                On the occasion of the lunch, we awarded some of the employees who stood out with their commitment
                                                and efforts in maintaining our standards of excellence as well as teamwork. In addition to this,
                                                such events created avenues for engagement and even brought the colleagues closer making it a fun day for all.
                                            </p>

                                        </div>
                                    </div>
                                </div>
                                <div className="press-release-item-wrapper">
                                    <div className="press-release-item-container">
                                        <div className="pr-title">
                                            <h2 style={{ color: '#1975B9' }} id='lato-bold'>

                                                Cost Umbrella’s Annual Dinner: <br /> A Night of Elegance and Appreciation

                                            </h2>
                                        </div>

                                        <div className="pr-excerpt" id='lato-regular'>
                                            <p>
                                                The Annual Dinner of the Cost Umbrella was a stunning event full of class and gratitude.
                                                The event included a fine dining experience that wowed the guests with an exquisite range of cuisines.
                                            </p>
                                        </div>
                                        <div className="pr-excerpt" id='lato-regular'>
                                            <p>
                                                The entire night was ritualized to appreciate and acknowledge the earnestly diligent work of the team,
                                                encouraging excellence in every aspect of work. With touching stories and inspiring toasts, the dinner
                                                offered possibilities of mingling and more importantly, celebrating together.
                                                It was a well-deserved one for all, reinforcing the ties among the family members of the Cost Umbrella.
                                            </p>
                                        </div>
                                    </div>
                                </div>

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

                </div>
            </div>
        </>
    )
}

export default Events