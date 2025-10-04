import React from 'react';
import { Link } from 'react-router-dom';

const Error = () => {

    return (
        <div class="error404 mega-menu-mega-menu app-data index-data 404-data">
            <div className="wrap" role="document">
                <div className="content">
                    <main className="main">
                        <div id="header-404">
                            <div className="header-404-bg" />

                            <div className="header-404-content">
                                <h1>Oops! You’ve taken a wrong turn.</h1>
                                <p>
                                    It seems this page is unavailable. You can return to the homepage to continue.
                                </p>
                                <div className="search-button-wrapper">

                                    <div className="button-404">
                                        <Link to="/">
                                            Back to home page <i className="fas fa-arrow-right" />
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div id="content-404">
                            <div className="content-404-container">

                                <div className="list-content-grid msp-404">
                                    <h3>Services</h3>
                                    <ul>
                                        <li>
                                            <Link to="/services-details/program/project-management">
                                                Program / Project Managemen
                                            </Link>
                                        </li>
                                        <li>
                                            <Link to="/services-details/capital-budgeting">
                                                Capital Budgeting
                                            </Link>
                                        </li>
                                        <li>
                                            <Link to="/services-details/quantity-surveying">Quantity Surveying (BOQ)</Link>
                                        </li>
                                        <li>
                                            <Link to="services-details/procurement">
                                                Procurement
                                            </Link>
                                        </li>
                                        <li>
                                            <Link to="services-details/software-training">Software Training & Database / PMO</Link>
                                        </li>
                                    </ul>
                                    <Link to="/services" className="button-404">
                                        View all services <i className="fas fa-arrow-right" />
                                    </Link>
                                </div>
                                <div className="list-content-grid msp-404">
                                    <h3>Projects</h3>
                                    <ul>
                                        <li>
                                            <Link to="/project1">
                                                South Al Mutla Kuwait
                                            </Link>
                                        </li>
                                        <li>
                                            <Link to="/project2">
                                                Alinma Bank Head Office Riyadh
                                            </Link>
                                        </li>
                                        <li>
                                            <Link to="/project3">
                                                Football Stadium
                                            </Link>
                                        </li>
                                        <li>
                                            <Link to="project4">Haradh & Wudhyi Housing Compound</Link>
                                        </li>
                                        <li>
                                            <Link to="/project5">
                                                Psychiatric Hospital Taif
                                            </Link>
                                        </li>
                                    </ul>
                                    <Link to="/projects" className="button-404">
                                        View all projects <i className="fas fa-arrow-right" />
                                    </Link>
                                </div>
                                <div className="list-content-grid msp-404">
                                    <h3>Blogs</h3>
                                    <ul>
                                        <li>
                                            <p className="feed-date">September 27, 2024</p>
                                            <Link to="/blog1">
                                                Unbalanced Bidding in Gulf Construction Industry
                                            </Link>
                                        </li>
                                        <li>
                                            <p className="feed-date">September 28, 2024</p>
                                            <Link to="/blog2">
                                                Construction Estimating Software - CCS-Candy
                                            </Link>
                                        </li>


                                    </ul>
                                    <Link to="/blogs" className="button-404">
                                        View all blogs <i className="fas fa-arrow-right" />
                                    </Link>
                                </div>

                            </div>

                        </div>
                    </main>
                </div>
            </div>
        </div>
    )
}

export default Error