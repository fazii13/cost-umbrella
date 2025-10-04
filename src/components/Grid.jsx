import React from 'react';
import Linkedin from '../assets/Images/Linkedin-CU.jpeg';
import Instagram from '../assets/Images/Insta-CU.jpeg';
import Projects from '../assets/Images/projects/Neom Road.webp';
import Services from '../assets/Images/Services/Service-grid.jpg';
import RFP from '../assets/Images/rfp04.jpg';
import { Link, useNavigate } from 'react-router-dom';

const Grid = () => {

    const Navigate = useNavigate();

    return (
        <div style={{ marginTop: '-2rem' }}>
            <div id="home-container" style={{ textAlign: 'justify' }}>
                <section className="costumbrella-home-feed-section">
                    <div className="home-feed-section-container glb-container">
                        <div className="boilerplate-column">
                            <h3 className='lato-regular'
                                style={{
                                    fontSize: "1.65rem",
                                    lineHeight: "1.2",
                                }}
                            >
                                At the heart of our approach lies a commitment to thinking differently, surpassing industry standards in Contract and Commercial Management. We are dedicated to maximizing value for every investment, ensuring the greatest possible return.
                            </h3>
                            <p style={{ color: '#CC9F53 ' }}>
                                <Link
                                    className="costumbrella-global-cta costumbrella-global-cta-bold costumbrella-global-cta-sml costumbrella-global-cta-e-green-transparent costumbrella-global-cta"
                                    to="/about-us"
                                    style={{ color: '#68B345' }}
                                >
                                    About us
                                </Link>
                            </p>
                        </div>
                        <div className="feed-column">
                            <h4 className="glb-box-title" id='lato-bold'>Blogs</h4>
                            <div className="simple-feed">
                                {/* <p className="feed-date">August 7, 2024</p> */}
                                <Link to="/blogs" id='lato-regular'>
                                    Unbalanced Bidding in Gulf Construction Industry
                                </Link>
                            </div>
                            <div className="simple-feed">
                                <h4 className="glb-box-title" id='lato-bold'>Events</h4>
                                {/* <p className="feed-date">August 5, 2024</p> */}
                                <div className="field field--name-field-nir-news-title field--type-string field--label-hidden">
                                    <div className="field__item">
                                        <Link to="/events" id='lato-regular'>
                                            Cost Umbrella’s Annual Lunch: A Celebration of Team Spirit
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                <div className="costumbrella-grid-row  h-500">
                    <div
                        className="content-container lg-100 md-100 md-h-300"
                        style={{ width: "50%" }}
                    >
                        <div className="content-box content-box-image-banner">
                            <Link
                                to="/services"
                            >
                                <div
                                    className="img-bg-container"
                                    style={{
                                        backgroundImage: `url(${Services})`,
                                    }}
                                ></div>
                                <div className="box-wrapper">
                                    <div className="box-title">
                                        <p className="box-title-name" id='lato-regular' style={{ background: '#0175A6 ', color: 'white' }}>
                                            Services
                                        </p>
                                        <p className="box-title-title" id='lato-regular'>
                                            Efficient solutions for optimized cost management and savings.
                                        </p>
                                    </div>
                                </div>
                            </Link>
                        </div>
                    </div>
                    <div
                        className="content-container lg-100 md-100 md-h-300"
                        style={{ width: "50%" }}
                    >
                        <div className="content-box content-box-image-banner">
                            <Link
                                to="/projects"
                            >
                                <div
                                    className="img-bg-container"
                                    style={{
                                        backgroundImage: `url(${Projects})`,
                                    }}
                                ></div>
                                <div className="box-wrapper">
                                    <div className="box-title">
                                        <p className="box-title-name" id='lato-regular' style={{ background: '#0175A6  ', color: 'white' }}>
                                            Projects
                                        </p>
                                        <p className="box-title-title" >
                                            Delivering successful projects with cost-effective, innovative solutions.
                                        </p>
                                    </div>
                                </div>
                            </Link>
                        </div>
                    </div>
                </div>
                <section className="costumbrella-home-careers-section">
                    <div className="home-careers-section-container glb-container-full">
                        <div className="img-column">
                            <img
                                src={RFP}  // Use 'src' instead of 'data-src' to directly load the image
                                alt="costumbrella Careers"
                                style={{
                                    width: '100%',
                                    height: '100%',
                                    objectFit: 'cover',  // Ensures the image covers the container
                                    display: 'block'     // Removes any default inline image space
                                }}
                            />
                        </div>

                        <div className="form-column">
                            <p className="text-light" id='lato-regular'>Partner with Us for Unmatched Project Expertise</p>
                            <h2 id='lato-regular' style={{ textAlign: 'left' }}>
                                Collaborate with experts:
                            </h2>
                            <p id='lato-regular' className="text-light" style={{ paddingBottom: '20px', fontWeight: 'normal' }}>
                                Our team is driven by innovation and dedication, ensuring your project is a success from start to finish.
                            </p>
                            <p id='lato-regular' className="text-light" style={{ paddingBottom: '20px', fontWeight: 'normal' }}>
                                We prioritize delivering exceptional value for every project. Use our simple and efficient process to submit your Request for Proposal (RFP) and let us help bring your vision to life.
                            </p>

                            <button
                                id='lato-regular'
                                className="form-submit-btn costumbrella-global-cta costumbrella-global-cta-bold costumbrella-global-cta-sml costumbrella-global-cta-l-green-transparent costumbrella-global-cta"
                                type="submit"
                                onClick={() => Navigate("/contact-us")}
                                style={{ fontWeight: 'normal' }}
                            >
                                Submit your RFP online
                            </button>
                        </div>
                    </div>
                </section>
                <div className="costumbrella-main-content">
                    <div
                        className="costumbrella-custom-block social-media-feeds"
                        style={{ marginTop: 40, marginBottom: 40 }}
                    >
                        <div className="grid-container container">
                            <div className="grid-items row g-1">
                                {/* LINKEDIN */}
                                <div className="col-container col-lg-6 col-sm-12 col-md-6">
                                    <div
                                        className="grid-item linkedin-feed"
                                        style={{ backgroundColor: "#000", minHeight: 450 }}
                                    >
                                        <div
                                            className="bg-image"
                                            style={{
                                                backgroundImage: `url(${Linkedin})`,
                                                opacity: "50%"
                                            }}
                                        ></div>
                                        <div className="feed-content-wrapper">
                                            <p className="feed-type" id='lato-bold-italic'>
                                                LinkedIn <i className="fab fa-linkedin-in" />
                                            </p>
                                            <h3 className="feed-title" id='lato-regular'>
                                                Connect with Us on LinkedIn
                                            </h3>
                                            <div className="feed-content">
                                                <p id='lato-regular'>
                                                    Follow us on LinkedIn for the latest insights, project updates, and industry news. Stay informed and engaged with our growing professional network.
                                                </p>
                                            </div>
                                        </div>
                                        <a
                                            href="https://www.linkedin.com/company/costumbrella/"
                                            target="_blank"
                                            className="feed-link"
                                        >
                                            Follow us{" "}
                                            <span className="link-arrow">
                                                {/*?xml version="1.0" encoding="utf-8"?*/}
                                                {/* Generator: Adobe Illustrator 25.4.1, SVG Export Plug-In . SVG Version: 6.00 Build 0)  */}
                                                <svg
                                                    version="1.1"
                                                    id="Layer_1"
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    xmlnsXlink="http://www.w3.org/1999/xlink"
                                                    x="0px"
                                                    y="0px"
                                                    viewBox="0 0 336.9 336.9"
                                                    style={{ enableBackground: "new 0 0 336.9 336.9" }}
                                                    xmlSpace="preserve"
                                                >
                                                    <style
                                                        type="text/css"
                                                        dangerouslySetInnerHTML={{
                                                            __html:
                                                                "\n                                                            .st0 {\n                                                                clip-path: url(#SVGID_00000134235381480389088490000010625546606467057833_);\n                                                            }\n\n                                                            .st1 {\n                                                                clip-path: url(#SVGID_00000165937572223005774680000007590003555639553664_);\n                                                            }\n\n                                                            .st2 {\n                                                                fill: #FFFFFF;\n                                                            }\n                                                        "
                                                        }}
                                                    />
                                                    <g id="CTA_Ident">
                                                        <g>
                                                            <defs>
                                                                <rect
                                                                    id="SVGID_1_"
                                                                    x={0}
                                                                    width="336.9"
                                                                    height="336.9"
                                                                />
                                                            </defs>
                                                            <clipPath id="SVGID_00000144335761437312993680000004914649718840893089_">
                                                                <use
                                                                    xlinkHref="#SVGID_1_"
                                                                    style={{ overflow: "visible" }}
                                                                />
                                                            </clipPath>
                                                            <g
                                                                style={{
                                                                    clipPath:
                                                                        "url(#SVGID_00000144335761437312993680000004914649718840893089_)"
                                                                }}
                                                            >
                                                                <g>
                                                                    <defs>
                                                                        <rect
                                                                            id="SVGID_00000023274066593057752240000018003365255890684821_"
                                                                            x={0}
                                                                            y={0}
                                                                            width="336.9"
                                                                            height="336.9"
                                                                        />
                                                                    </defs>
                                                                    <clipPath id="SVGID_00000108989569264886567570000017975173817752618894_">
                                                                        <use
                                                                            xlinkHref="#SVGID_00000023274066593057752240000018003365255890684821_"
                                                                            style={{ overflow: "visible" }}
                                                                        />
                                                                    </clipPath>
                                                                    <g
                                                                        style={{
                                                                            clipPath:
                                                                                "url(#SVGID_00000108989569264886567570000017975173817752618894_)"
                                                                        }}
                                                                    >
                                                                        <path
                                                                            className="st2"
                                                                            d="M168.5,0C75.6,0,0,75.6,0,168.5s75.6,168.5,168.5,168.5v-33.7c-68.6,0-125.3-51.6-133.6-117.9h160.3
						l-48.4,48.4l23.8,23.8l89-89L170,78.8l-23.8,23.9l49,49H34.9c8.3-66.4,65-118,133.6-118c74.3,0,134.8,60.5,134.8,134.8h33.7
						C336.9,75.6,261.4,0,168.5,0"
                                                                        />
                                                                    </g>
                                                                </g>
                                                            </g>
                                                        </g>
                                                    </g>
                                                </svg>
                                            </span>
                                        </a>
                                    </div>
                                </div>
                                {/* costumbrella VOICES */}
                                <div className="col-container col-lg-6 col-sm-12 col-md-6">
                                    <div
                                        className="grid-item costumbrellavoices-feed"
                                        style={{ backgroundColor: "#000", minHeight: 450 }}
                                    >
                                        <div
                                            className="bg-image"
                                            style={{
                                                backgroundImage: `url(${Instagram})`,
                                                opacity: "50%"
                                            }}
                                        ></div>
                                        <div className="feed-content-wrapper">
                                            <p className="feed-type" id='lato-bold-italic'>
                                                INSTAGRAM <i className="fab fa-instagram" />
                                            </p>
                                            <h3 className="feed-title" id='lato-regular'>
                                                Explore Our Journey on Instagram
                                            </h3>
                                            <div className="feed-content">
                                                <p id='lato-regular'>
                                                    Join us on Instagram to see behind-the-scenes moments, key project milestones, and the people driving our success.
                                                </p>
                                            </div>
                                        </div>
                                        <a
                                            href="https://www.instagram.com/invites/contact/?igsh=zve4hn8mlv7d&utm_content=v9z0hah"
                                            target="_blank"
                                            className="feed-link"
                                        >
                                            Follow us{" "}
                                            <span className="link-arrow">
                                                {/*?xml version="1.0" encoding="utf-8"?*/}
                                                {/* Generator: Adobe Illustrator 25.4.1, SVG Export Plug-In . SVG Version: 6.00 Build 0)  */}
                                                <svg
                                                    version="1.1"
                                                    id="Layer_1"
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    xmlnsXlink="http://www.w3.org/1999/xlink"
                                                    x="0px"
                                                    y="0px"
                                                    viewBox="0 0 336.9 336.9"
                                                    style={{ enableBackground: "new 0 0 336.9 336.9" }}
                                                    xmlSpace="preserve"
                                                >
                                                    <style
                                                        type="text/css"
                                                        dangerouslySetInnerHTML={{
                                                            __html:
                                                                "\n                                                            .st0 {\n                                                                clip-path: url(#SVGID_00000134235381480389088490000010625546606467057833_);\n                                                            }\n\n                                                            .st1 {\n                                                                clip-path: url(#SVGID_00000165937572223005774680000007590003555639553664_);\n                                                            }\n\n                                                            .st2 {\n                                                                fill: #FFFFFF;\n                                                            }\n                                                        "
                                                        }}
                                                    />
                                                    <g id="CTA_Ident">
                                                        <g>
                                                            <defs>
                                                                <rect
                                                                    id="SVGID_1_"
                                                                    x={0}
                                                                    width="336.9"
                                                                    height="336.9"
                                                                />
                                                            </defs>
                                                            <clipPath id="SVGID_00000144335761437312993680000004914649718840893089_">
                                                                <use
                                                                    xlinkHref="#SVGID_1_"
                                                                    style={{ overflow: "visible" }}
                                                                />
                                                            </clipPath>
                                                            <g
                                                                style={{
                                                                    clipPath:
                                                                        "url(#SVGID_00000144335761437312993680000004914649718840893089_)"
                                                                }}
                                                            >
                                                                <g>
                                                                    <defs>
                                                                        <rect
                                                                            id="SVGID_00000023274066593057752240000018003365255890684821_"
                                                                            x={0}
                                                                            y={0}
                                                                            width="336.9"
                                                                            height="336.9"
                                                                        />
                                                                    </defs>
                                                                    <clipPath id="SVGID_00000108989569264886567570000017975173817752618894_">
                                                                        <use
                                                                            xlinkHref="#SVGID_00000023274066593057752240000018003365255890684821_"
                                                                            style={{ overflow: "visible" }}
                                                                        />
                                                                    </clipPath>
                                                                    <g
                                                                        style={{
                                                                            clipPath:
                                                                                "url(#SVGID_00000108989569264886567570000017975173817752618894_)"
                                                                        }}
                                                                    >
                                                                        <path
                                                                            className="st2"
                                                                            d="M168.5,0C75.6,0,0,75.6,0,168.5s75.6,168.5,168.5,168.5v-33.7c-68.6,0-125.3-51.6-133.6-117.9h160.3
						l-48.4,48.4l23.8,23.8l89-89L170,78.8l-23.8,23.9l49,49H34.9c8.3-66.4,65-118,133.6-118c74.3,0,134.8,60.5,134.8,134.8h33.7
						C336.9,75.6,261.4,0,168.5,0"
                                                                        />
                                                                    </g>
                                                                </g>
                                                            </g>
                                                        </g>
                                                    </g>
                                                </svg>
                                            </span>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="costumbrella-sidebar"></div>
            </div>

        </div>
    )
}

export default Grid