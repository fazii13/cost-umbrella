import React, { useEffect } from 'react';
import $ from 'jquery';
import project1 from '../../assets/Images/projects/South Al Mutla Kuwait.png';
import project2 from '../../assets/Images/projects/Alinma Bank Head.png';
import project3 from '../../assets/Images/projects/Football Stadium.png';
import project4 from '../../assets/Images/projects/Haradh & Wudhyi Housing Compound.png';
import project5 from '../../assets/Images/projects/Psychiatric Hospital Taif.png';
import project6 from '../../assets/Images/projects/Beach Club Yanbu.png';
import project7 from '../../assets/Images/projects/Wellness Resort Yanbu.png';
import project8 from '../../assets/Images/projects/Life Style Hotel Yanbu.png';
import project9 from '../../assets/Images/projects/Visitor Center Yanbu.png';
import project10 from '../../assets/Images/projects/Sedra Roshan-Riyadh.png';
import project11 from '../../assets/Images/projects/Super Basement-Riyadh.png';
import project12 from '../../assets/Images/projects/Riyadh-Hotel.png';
import project13 from '../../assets/Images/projects/Project-Grow-Hail.png';
import project14 from '../../assets/Images/projects/MASAR-PK-A-Makkah.png';
import project15 from '../../assets/Images/projects/3-Star-Hotel-NEOM.png';
import project16 from '../../assets/Images/projects/Al-Fasiliah.png';
import project17 from '../../assets/Images/projects/Sabic-Museum.png';
import project18 from '../../assets/Images/projects/Riyadh-Township.png';
import project19 from '../../assets/Images/projects/Marriott-Hotel.png';
import project20 from '../../assets/Images/projects/60-Schools.png';
import project21 from '../../assets/Images/projects/Holiday-Inn-Hotel Al-Ahsa.png';
import project22 from '../../assets/Images/projects/Zayed-National-Museum-Abu-Dhabi.png';
import project23 from '../../assets/Images/projects/Modon-Housing-Abu-Dhabi.png';
import project24 from '../../assets/Images/projects/Midtown-Dubai.png';
import project25 from '../../assets/Images/projects/Home-Town.png';
import project26 from '../../assets/Images/projects/Sabb-HQ.png';
import project27 from '../../assets/Images/projects/yasref-yanhu.png';
import project28 from '../../assets/Images/projects/Housing-Compound-for-King-Faisal-Specialist.png';
import project29 from '../../assets/Images/projects/Al-Mutrafiah-jubail.png';
import project30 from '../../assets/Images/projects/Madinah-Hajj-City.png';
import project31 from '../../assets/Images/projects/RIC-Housing-Complex-Jeddah.png';
import project32 from '../../assets/Images/projects/Centro-Hotel-Jeddah.png';
import project33 from '../../assets/Images/projects/Al-Rajhi-Bank-Riyadh.png';
import project34 from '../../assets/Images/projects/Kempinski-Hotel-Residence-Jeddah.png';
import project35 from '../../assets/Images/projects/Jabal-Omar-Development.png';
import project36 from '../../assets/Images/projects/National-Specialized-Hospitals.png';
import project37 from '../../assets/Images/projects/Embassy-of-Oman-Riyadh.png';
import project38 from '../../assets/Images/projects/Sport-Activities-Building-Jeddah.png';
import project39 from '../../assets/Images/projects/GCCIA-HQ.png';
import project40 from '../../assets/Images/projects/Housing-Units-Al-Khums.png';
import project41 from '../../assets/Images/projects/Post-Graduate-College-Muzaffarabad.png';
import project42 from '../../assets/Images/projects/Attok-Oil-Head-Office-Rawalpindi.png';
import project43 from '../../assets/Images/projects/NUST-University-Islamabad.png';
import project44 from '../../assets/Images/projects/Roads.png';
import project45 from '../../assets/Images/projects/Complex.png';
import project46 from '../../assets/Images/projects/Aramco.png';
import project47 from '../../assets/Images/projects/Pipe.png';
import project48 from '../../assets/Images/projects/Neom Road.webp';
import project49 from '../../assets/Images/projects/Qiddiyah.jpg';
import project50 from '../../assets/Images/projects/Ocean Golf Course Project.jpeg';
import project51 from '../../assets/Images/projects/Ali Abu Road.jpeg';
import project52 from '../../assets/Images/projects/Pettis Bakery.jpg';
import project53 from '../../assets/Images/projects/B-Hotel-Jeddah-2.png';
import project54 from '../../assets/Images/projects/Lifestyle living project jeddah.png';
import project55 from '../../assets/Images/projects/Saudi-German-Hosptal.png';
import project56 from '../../assets/Images/projects/Standard-Residential-Tower.png';
import project57 from '../../assets/Images/projects/BMC-Dubai-RFP.png';
import project58 from '../../assets/Images/projects/PIF-HQ-1.png';
import project59 from '../../assets/Images/projects/Stadium-King-Fahad-Project-Riyadh-2.png';

import { Link } from 'react-router-dom';
import { initJQueryFunctions } from '../../scripts/main.js';

const ProjectMain = () => {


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

    const showMoreMSP = (post_type, site_id = null) => {
        $('#msp-loading').show();

        const all_posts = [];
        $('.msp-grid-item').each(function () {
            all_posts.push($(this).attr('postid'));
        });



        if (site_id === null) {
            // Show all items (if no specific filter is selected)
            $('.msp-grid-item').show();
        } else {
            // Show filtered items
            const filteredPosts = $('.msp-grid-item').filter(function () {
                return $(this).attr('postid') === String(site_id);
            });
            $('.msp-grid-item').hide(); // Hide all items initially
            filteredPosts.show(); // Show only the filtered item
        }
    };

    const showMoreMSP2 = (post_type, sector_id = null) => {
        $('#msp-loading').show();

        const all_posts = [];
        $('.msp-grid-item').each(function () {
            all_posts.push($(this).attr('sectorid'));
        });



        if (sector_id === null) {
            // Show all items (if no specific filter is selected)
            $('.msp-grid-item').show();
        } else {
            // Show filtered items
            const filteredPosts = $('.msp-grid-item').filter(function () {
                return $(this).attr('sectorid') === String(sector_id);
            });
            $('.msp-grid-item').hide(); // Hide all items initially
            filteredPosts.show(); // Show only the filtered item
        }
    };



    return (
        <div>
            <div className="wrap" role="document">
                <div className="content">
                    <main className="main">
                        <div className="msp-header costumbrella-msp-header">
                            <input type="hidden" id="filterset" defaultValue="" />
                            <div className="costumbrella-msp-header-container">
                                <h1 id='lato-regular'>Projects</h1>
                                <div className="msp-text">
                                    <div className="msp-text-column msp-text1">
                                        <h2 id='lato-regular' style={{ textAlign: 'left' }}>
                                            Our goal is to safeguard and optimize the interests of our clients during
                                            both the planning and execution stages of projects.
                                        </h2>
                                    </div>
                                    <div className="msp-text-column msp-text2">
                                        <p id='lato-regular' style={{ textAlign: 'justify' }}>
                                            Our mission is to protect and enhance our clients' interests throughout
                                            every phase of their projects, from the initial planning to the final
                                            execution. We prioritize strategic foresight and meticulous attention
                                            to detail, ensuring that each project is carried out efficiently and
                                            successfully. By working closely with our clients, we align our efforts
                                            with their goals, delivering solutions that optimize outcomes and
                                            minimize risks.
                                        </p>
                                    </div>
                                </div>
                                <div className="msp-filters">
                                    <h3 className="filter-label">Filter projects by:</h3>

                                    {/* //////////////////////////////////////////////////////////////////////////////////////////////// */}
                                    <div className="filter">
                                        <div className="filter-dropdown">
                                            <h3 className="filter-title locationswqq">Location</h3>
                                            <div className="filter-wrapper">
                                                <div className="filter-list-container">
                                                    <ul className="filter-list filter-list-locations">
                                                        <li className="filter-item">
                                                            <h4
                                                                id={500}
                                                                className="filter-trigger filter-child"
                                                                type="locationswqq"
                                                                posttype=""
                                                                onClick={() => showMoreMSP('your_post_type', 500)}
                                                            >
                                                                UAE
                                                            </h4>
                                                        </li>
                                                        <li className="filter-item" style={{ visibility: 'hidden' }}>
                                                            <h4
                                                                id={400}
                                                                className="filter-trigger filter-child"
                                                                type="locationswqq"
                                                                posttype=""
                                                                onClick={() => showMoreMSP('your_post_type', 400)}
                                                            >
                                                                Saudi Arabia
                                                            </h4>
                                                        </li>
                                                        <li className="filter-item">
                                                            <h4
                                                                id={400}
                                                                className="filter-trigger filter-child"
                                                                type="locationswqq"
                                                                posttype=""
                                                                onClick={() => showMoreMSP('your_post_type', 400)}
                                                            >
                                                                Saudi Arabia
                                                            </h4>
                                                        </li>
                                                        <li className="filter-item" style={{ visibility: 'hidden' }}>
                                                            <h4
                                                                id={211}
                                                                className="filter-trigger filter-child"
                                                                type="locationswqq"
                                                                posttype=""
                                                            >
                                                                Worldwide
                                                            </h4>
                                                        </li>

                                                        <li className="filter-item">
                                                            <h4
                                                                id={700}
                                                                className="filter-trigger filter-child"
                                                                type="locationswqq"
                                                                posttype=""
                                                                onClick={() => showMoreMSP('your_post_type', 700)}
                                                            >
                                                                Pakistan
                                                            </h4>
                                                        </li>
                                                        <li className="filter-item" style={{ visibility: 'hidden' }}>
                                                            <h4
                                                                id={211}
                                                                className="filter-trigger filter-child"
                                                                type="locationswqq"
                                                                posttype=""
                                                            >
                                                                Worldwide
                                                            </h4>
                                                        </li>
                                                        <li className="filter-item">
                                                            <h4
                                                                id={600}
                                                                className="filter-trigger filter-child"
                                                                type="locationswqq"
                                                                posttype=""
                                                                onClick={() => showMoreMSP('your_post_type', 600)}
                                                            >
                                                                Libya
                                                            </h4>
                                                        </li>
                                                        <li className="filter-item" style={{ visibility: 'hidden' }}>
                                                            <h4
                                                                id={211}
                                                                className="filter-trigger filter-child"
                                                                type="locationswqq"
                                                                posttype=""
                                                            >
                                                                Worldwide
                                                            </h4>
                                                        </li>
                                                        <li className="filter-item">
                                                            <h4
                                                                id={300}
                                                                className="filter-trigger filter-child"
                                                                type="locationswqq"
                                                                posttype=""
                                                                onClick={() => showMoreMSP('your_post_type', 300)}
                                                            >
                                                                Kuwait
                                                            </h4>
                                                        </li>

                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    {/* //////////////////////////////////////////////////////////////////////////////////////////////// */}
                                    <div className="filter">
                                        <div className="filter-dropdown">
                                            <h3 className="filter-title locationswqq">Sector</h3>
                                            <div className="filter-wrapper">
                                                <div className="filter-list-container">
                                                    <ul className="filter-list filter-list-locations">

                                                        <li className="filter-item">
                                                            <h4
                                                                className="filter-trigger filter-child"
                                                                onClick={() => showMoreMSP2('your_post_type', 1111)}
                                                            >
                                                                Residential
                                                            </h4>
                                                        </li>
                                                        <li className="filter-item">
                                                            <h4
                                                                className="filter-trigger filter-child"
                                                                onClick={() => showMoreMSP2('your_post_type', 1112)}
                                                            >
                                                                Sposts
                                                            </h4>
                                                        </li>
                                                        <li className="filter-item">
                                                            <h4
                                                                className="filter-trigger filter-child"
                                                                onClick={() => showMoreMSP2('your_post_type', 1113)}
                                                            >
                                                                Healthcare
                                                            </h4>
                                                        </li>
                                                        <li className="filter-item">
                                                            <h4
                                                                className="filter-trigger filter-child"
                                                                onClick={() => showMoreMSP2('your_post_type', 1114)}
                                                            >
                                                                Waterfront
                                                            </h4>
                                                        </li>
                                                        <li className="filter-item">
                                                            <h4
                                                                className="filter-trigger filter-child"
                                                                onClick={() => showMoreMSP2('your_post_type', 1115)}
                                                            >
                                                                Carpark
                                                            </h4>
                                                        </li>
                                                        <li className="filter-item">
                                                            <h4
                                                                className="filter-trigger filter-child"
                                                                onClick={() => showMoreMSP2('your_post_type', 1116)}
                                                            >
                                                                Hospitality
                                                            </h4>
                                                        </li>
                                                        <li className="filter-item">
                                                            <h4
                                                                className="filter-trigger filter-child"
                                                                onClick={() => showMoreMSP2('your_post_type', 1117)}
                                                            >
                                                                Industrial
                                                            </h4>
                                                        </li>
                                                        <li className="filter-item">
                                                            <h4
                                                                className="filter-trigger filter-child"
                                                                onClick={() => showMoreMSP2('your_post_type', 1118)}
                                                            >
                                                                HQ (Office)
                                                            </h4>
                                                        </li>
                                                        <li className="filter-item">
                                                            <h4
                                                                className="filter-trigger filter-child"
                                                                onClick={() => showMoreMSP2('your_post_type', 1119)}
                                                            >
                                                                Museum
                                                            </h4>
                                                        </li>
                                                        <li className="filter-item">
                                                            <h4
                                                                className="filter-trigger filter-child"
                                                                onClick={() => showMoreMSP2('your_post_type', 11110)}
                                                            >
                                                                Education
                                                            </h4>
                                                        </li>
                                                        <li className="filter-item">
                                                            <h4
                                                                className="filter-trigger filter-child"
                                                                onClick={() => showMoreMSP2('your_post_type', 11111)}
                                                            >
                                                                Infrastructure
                                                            </h4>
                                                        </li>
                                                        <li className="filter-item">
                                                            <h4
                                                                className="filter-trigger filter-child"
                                                                onClick={() => showMoreMSP2('your_post_type', 11112)}
                                                            >
                                                                Sports Building
                                                            </h4>
                                                        </li>

                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    {/* //////////////////////////////////////////////////////////////////////////////////////////////// */}
                                    <div className="filter">
                                        <div className="filter-dropdown">
                                            <h3
                                                onClick={() => showMoreMSP('your_post_type', null)} // Reset the filters

                                                style={{ padding: '10px 40px 10px 0', margin: '0px', position: 'relative', cursor: 'pointer', color: '#68b345', fontFamily: 'Arial, Helvetica, sans-serif' }}
                                            >
                                                Show All
                                            </h3>

                                        </div>
                                    </div>

                                </div>
                            </div>
                        </div>
                        <div className="container-fluid msp-grid-container" style={{ display: 'block' }}>
                            <div className="resturn-message-container">
                                <span className="return-message" />
                            </div>
                            <div id="msp-grid" className="row g-1">
                                <div
                                    postid={300}
                                    sectorid={1111}
                                    className="col-lg-3 col-sm-12 col-md-4 msp-grid-item"
                                >
                                    <div className="msp-grid-content">
                                        <Link to="/project1">
                                            <div
                                                className="msp-image"
                                                style={{
                                                    backgroundImage: `url(${project1})`,
                                                }}
                                            />
                                            <h3 id='lato-bold'>South Al Mutla Kuwait</h3>
                                        </Link>
                                    </div>
                                </div>

                                <div
                                    postid={400}
                                    sectorid={1112}
                                    className="col-lg-3 col-sm-12 col-md-4 msp-grid-item"
                                >
                                    <div className="msp-grid-content">
                                        <Link to="/project3">
                                            <div
                                                className="msp-image"
                                                style={{
                                                    backgroundImage: `url(${project3})`,
                                                }}
                                            />
                                            <h3 id='lato-bold'>Football Stadium</h3>
                                        </Link>
                                    </div>
                                </div>
                                <div
                                    postid={400}
                                    sectorid={1111}
                                    className="col-lg-3 col-sm-12 col-md-4 msp-grid-item"
                                >
                                    <div className="msp-grid-content">
                                        <Link to="/project4">
                                            <div
                                                className="msp-image"
                                                style={{
                                                    backgroundImage: `url(${project4})`,
                                                }}
                                            />
                                            <h3 id='lato-bold'>Haradh & Wudhyi Housing Compound</h3>
                                        </Link>
                                    </div>
                                </div>
                                <div
                                    postid={400}
                                    sectorid={1113}
                                    className="col-lg-3 col-sm-12 col-md-4 msp-grid-item"
                                >
                                    <div className="msp-grid-content">
                                        <Link to="/project5">
                                            <div
                                                className="msp-image"
                                                style={{
                                                    backgroundImage: `url(${project5})`,
                                                }}
                                            />
                                            <h3 id='lato-bold'>Psychiatric Hospital – Taif</h3>
                                        </Link>
                                    </div>
                                </div>
                                <div
                                    postid={400}
                                    sectorid={1114}
                                    className="col-lg-3 col-sm-12 col-md-4 msp-grid-item"
                                >
                                    <div className="msp-grid-content">
                                        <Link to="/project6">
                                            <div
                                                className="msp-image"
                                                style={{
                                                    backgroundImage: `url(${project6})`,
                                                }}
                                            />
                                            <h3 id='lato-bold'>Beach Club – Yanbu</h3>
                                        </Link>
                                    </div>
                                </div>

                                <div
                                    postid={400}
                                    sectorid={1114}
                                    className="col-lg-3 col-sm-12 col-md-4 msp-grid-item"
                                >
                                    <div className="msp-grid-content">
                                        <Link to="/project8">
                                            <div
                                                className="msp-image"
                                                style={{
                                                    backgroundImage: `url(${project8})`,
                                                }}
                                            />
                                            <h3 id='lato-bold'>Life Style Hotel – Yanbu</h3>
                                        </Link>
                                    </div>
                                </div>
                                <div
                                    postid={400}
                                    sectorid={1114}
                                    className="col-lg-3 col-sm-12 col-md-4 msp-grid-item"
                                >
                                    <div className="msp-grid-content">
                                        <Link to="/project9">
                                            <div
                                                className="msp-image"
                                                style={{
                                                    backgroundImage: `url(${project9})`,
                                                }}
                                            />
                                            <h3 id='lato-bold'>Visitor Center – Yanbu</h3>
                                        </Link>
                                    </div>
                                </div>
                                <div
                                    postid={400}
                                    sectorid={1111}
                                    className="col-lg-3 col-sm-12 col-md-4 msp-grid-item"
                                >
                                    <div className="msp-grid-content">
                                        <Link to="/project10">
                                            <div
                                                className="msp-image"
                                                style={{
                                                    backgroundImage: `url(${project10})`,
                                                }}
                                            />
                                            <h3 id='lato-bold'>Sedra Roshan – Riyadh</h3>
                                        </Link>
                                    </div>
                                </div>
                                <div
                                    postid={400}
                                    sectorid={1115}
                                    className="col-lg-3 col-sm-12 col-md-4 msp-grid-item"
                                >
                                    <div className="msp-grid-content">
                                        <Link to="/project11">
                                            <div
                                                className="msp-image"
                                                style={{
                                                    backgroundImage: `url(${project11})`,
                                                }}
                                            />
                                            <h3 id='lato-bold'>Super Basement – Riyadh</h3>
                                        </Link>
                                    </div>
                                </div>
                                <div
                                    postid={400}
                                    sectorid={1116}
                                    className="col-lg-3 col-sm-12 col-md-4 msp-grid-item"
                                >
                                    <div className="msp-grid-content">
                                        <Link to="/project12">
                                            <div
                                                className="msp-image"
                                                style={{
                                                    backgroundImage: `url(${project12})`,
                                                }}
                                            />
                                            <h3 id='lato-bold'>Riyadh Hotel – Riyadh</h3>
                                        </Link>
                                    </div>
                                </div>
                                <div
                                    postid={400}
                                    sectorid={1117}
                                    className="col-lg-3 col-sm-12 col-md-4 msp-grid-item"
                                >
                                    <div className="msp-grid-content">
                                        <Link to="/project13">
                                            <div
                                                className="msp-image"
                                                style={{
                                                    backgroundImage: `url(${project13})`,
                                                }}
                                            />
                                            <h3 id='lato-bold'>Project Grow – Hail</h3>
                                        </Link>
                                    </div>
                                </div>
                                <div
                                    postid={400}
                                    sectorid={1116}

                                    className="col-lg-3 col-sm-12 col-md-4 msp-grid-item"
                                >
                                    <div className="msp-grid-content">
                                        <Link to="/project14">
                                            <div
                                                className="msp-image"
                                                style={{
                                                    backgroundImage: `url(${project14})`,
                                                }}
                                            />
                                            <h3 id='lato-bold'>MASAR PK A – Makkah</h3>
                                        </Link>
                                    </div>
                                </div>
                                <div
                                    postid={400}
                                    sectorid={1116}
                                    className="col-lg-3 col-sm-12 col-md-4 msp-grid-item"
                                >
                                    <div className="msp-grid-content">
                                        <Link to="/project15">
                                            <div
                                                className="msp-image"
                                                style={{
                                                    backgroundImage: `url(${project15})`,
                                                }}
                                            />
                                            <h3 id='lato-bold'>3-Star Hotel – NEOM</h3>
                                        </Link>
                                    </div>
                                </div>
                                <div
                                    postid={400}
                                    sectorid={1118}
                                    className="col-lg-3 col-sm-12 col-md-4 msp-grid-item"
                                >
                                    <div className="msp-grid-content">
                                        <Link to="/project16">
                                            <div
                                                className="msp-image"
                                                style={{
                                                    backgroundImage: `url(${project16})`,
                                                }}
                                            />
                                            <h3 id='lato-bold'>Al Fasiliah re-development project – Riyadh</h3>
                                        </Link>
                                    </div>
                                </div>
                                <div
                                    postid={400}
                                    sectorid={1119}
                                    className="col-lg-3 col-sm-12 col-md-4 msp-grid-item"
                                >
                                    <div className="msp-grid-content">
                                        <Link to="/project17">
                                            <div
                                                className="msp-image"
                                                style={{
                                                    backgroundImage: `url(${project17})`,
                                                }}
                                            />
                                            <h3 id='lato-bold'>Sabic Museum – Riyadh</h3>
                                        </Link>
                                    </div>
                                </div>

                                <div
                                    postid={400}
                                    sectorid={1116}
                                    className="col-lg-3 col-sm-12 col-md-4 msp-grid-item"
                                >
                                    <div className="msp-grid-content">
                                        <Link to="/project19">
                                            <div
                                                className="msp-image"
                                                style={{
                                                    backgroundImage: `url(${project19})`,
                                                }}
                                            />
                                            <h3 id='lato-bold'>Marriott Hotel – Jubail</h3>
                                        </Link>
                                    </div>
                                </div>
                                <div
                                    postid={400}
                                    sectorid={11110}
                                    className="col-lg-3 col-sm-12 col-md-4 msp-grid-item"
                                >
                                    <div className="msp-grid-content">
                                        <Link to="/project20">
                                            <div
                                                className="msp-image"
                                                style={{
                                                    backgroundImage: `url(${project20})`,
                                                }}
                                            />
                                            <h3 id='lato-bold'>60 Schools – Jeddah and Makkah</h3>
                                        </Link>
                                    </div>
                                </div>
                                <div
                                    postid={400}
                                    sectorid={1116}
                                    className="col-lg-3 col-sm-12 col-md-4 msp-grid-item"
                                >
                                    <div className="msp-grid-content">
                                        <Link to="/project21">
                                            <div
                                                className="msp-image"
                                                style={{
                                                    backgroundImage: `url(${project21})`,
                                                }}
                                            />
                                            <h3 id='lato-bold'>Holiday Inn Hotel – Al Ahsa</h3>
                                        </Link>
                                    </div>
                                </div>
                                <div
                                    postid={500}
                                    sectorid={1119}
                                    className="col-lg-3 col-sm-12 col-md-4 msp-grid-item"
                                >
                                    <div className="msp-grid-content">
                                        <Link to="/project22">
                                            <div
                                                className="msp-image"
                                                style={{
                                                    backgroundImage: `url(${project22})`,
                                                }}
                                            />
                                            <h3 id='lato-bold'>Zayed National Museum – Abu Dhabi</h3>
                                        </Link>
                                    </div>
                                </div>
                                <div
                                    postid={500}
                                    sectorid={1111}
                                    className="col-lg-3 col-sm-12 col-md-4 msp-grid-item"
                                >
                                    <div className="msp-grid-content">
                                        <Link to="/project23">
                                            <div
                                                className="msp-image"
                                                style={{
                                                    backgroundImage: `url(${project23})`,
                                                }}
                                            />
                                            <h3 id='lato-bold'>Modon Housing – Abu Dhabi</h3>
                                        </Link>
                                    </div>
                                </div>
                                <div
                                    postid={500}
                                    sectorid={1111}
                                    className="col-lg-3 col-sm-12 col-md-4 msp-grid-item"
                                >
                                    <div className="msp-grid-content">
                                        <Link to="/project24">
                                            <div
                                                className="msp-image"
                                                style={{
                                                    backgroundImage: `url(${project24})`,
                                                }}
                                            />
                                            <h3 id='lato-bold'>Midtown – Dubai</h3>
                                        </Link>
                                    </div>
                                </div>
                                <div
                                    postid={500}
                                    sectorid={1111}
                                    className="col-lg-3 col-sm-12 col-md-4 msp-grid-item"
                                >
                                    <div className="msp-grid-content">
                                        <Link to="/project25">
                                            <div
                                                className="msp-image"
                                                style={{
                                                    backgroundImage: `url(${project25})`,
                                                }}
                                            />
                                            <h3 id='lato-bold'>Home Town – Abu Dhabi</h3>
                                        </Link>
                                    </div>
                                </div>
                                <div
                                    postid={400}
                                    sectorid={1118}
                                    className="col-lg-3 col-sm-12 col-md-4 msp-grid-item"
                                >
                                    <div className="msp-grid-content">
                                        <Link to="/project26">
                                            <div
                                                className="msp-image"
                                                style={{
                                                    backgroundImage: `url(${project26})`,
                                                }}
                                            />
                                            <h3 id='lato-bold'>Sabb HQ – Riyadh</h3>
                                        </Link>
                                    </div>
                                </div>
                                <div
                                    postid={400}
                                    sectorid={1111}
                                    className="col-lg-3 col-sm-12 col-md-4 msp-grid-item"
                                >
                                    <div className="msp-grid-content">
                                        <Link to="/project27">
                                            <div
                                                className="msp-image"
                                                style={{
                                                    backgroundImage: `url(${project27})`,
                                                }}
                                            />
                                            <h3 id='lato-bold'>Yasref – Yanbu</h3>
                                        </Link>
                                    </div>
                                </div>
                                <div
                                    postid={400}
                                    sectorid={1111}
                                    className="col-lg-3 col-sm-12 col-md-4 msp-grid-item"
                                >
                                    <div className="msp-grid-content">
                                        <Link to="/project28">
                                            <div
                                                className="msp-image"
                                                style={{
                                                    backgroundImage: `url(${project28})`,
                                                }}
                                            />
                                            <h3 id='lato-bold'>Housing Compound for King Faisal Specialist – Jeddah</h3>
                                        </Link>
                                    </div>
                                </div>
                                <div
                                    postid={400}
                                    sectorid={1111}
                                    className="col-lg-3 col-sm-12 col-md-4 msp-grid-item"
                                >
                                    <div className="msp-grid-content">
                                        <Link to="/project29">
                                            <div
                                                className="msp-image"
                                                style={{
                                                    backgroundImage: `url(${project29})`,
                                                }}
                                            />
                                            <h3 id='lato-bold'>Al Mutrafiah – Jubail</h3>
                                        </Link>
                                    </div>
                                </div>
                                <div
                                    postid={400}
                                    sectorid={1116}
                                    className="col-lg-3 col-sm-12 col-md-4 msp-grid-item"
                                >
                                    <div className="msp-grid-content">
                                        <Link to="/project30">
                                            <div
                                                className="msp-image"
                                                style={{
                                                    backgroundImage: `url(${project30})`,
                                                }}
                                            />
                                            <h3 id='lato-bold'>Madinah Hajj City – Madinah</h3>
                                        </Link>
                                    </div>
                                </div>
                                <div
                                    postid={400}
                                    sectorid={1111}
                                    className="col-lg-3 col-sm-12 col-md-4 msp-grid-item"
                                >
                                    <div className="msp-grid-content">
                                        <Link to="/project31">
                                            <div
                                                className="msp-image"
                                                style={{
                                                    backgroundImage: `url(${project31})`,
                                                }}
                                            />
                                            <h3 id='lato-bold'>RIC Housing Complex – Jeddah</h3>
                                        </Link>
                                    </div>
                                </div>
                                <div
                                    postid={400}
                                    sectorid={1116}
                                    className="col-lg-3 col-sm-12 col-md-4 msp-grid-item"
                                >
                                    <div className="msp-grid-content">
                                        <Link to="/project32">
                                            <div
                                                className="msp-image"
                                                style={{
                                                    backgroundImage: `url(${project32})`,
                                                }}
                                            />
                                            <h3 id='lato-bold'>Centro Hotel – Jeddah</h3>
                                        </Link>
                                    </div>
                                </div>
                                <div
                                    postid={400}
                                    sectorid={1118}
                                    className="col-lg-3 col-sm-12 col-md-4 msp-grid-item"
                                >
                                    <div className="msp-grid-content">
                                        <Link to="/project33">
                                            <div
                                                className="msp-image"
                                                style={{
                                                    backgroundImage: `url(${project33})`,
                                                }}
                                            />
                                            <h3 id='lato-bold'>Al Rajhi Bank – Riyadh</h3>
                                        </Link>
                                    </div>
                                </div>
                                <div
                                    postid={400}
                                    sectorid={1116}
                                    className="col-lg-3 col-sm-12 col-md-4 msp-grid-item"
                                >
                                    <div className="msp-grid-content">
                                        <Link to="/project34">
                                            <div
                                                className="msp-image"
                                                style={{
                                                    backgroundImage: `url(${project34})`,
                                                }}
                                            />
                                            <h3 id='lato-bold'>Kempinski Hotel & Residence – Jeddah</h3>
                                        </Link>
                                    </div>
                                </div>
                                <div
                                    postid={400}
                                    sectorid={1116}
                                    className="col-lg-3 col-sm-12 col-md-4 msp-grid-item"
                                >
                                    <div className="msp-grid-content">
                                        <Link to="/project35">
                                            <div
                                                className="msp-image"
                                                style={{
                                                    backgroundImage: `url(${project35})`,
                                                }}
                                            />
                                            <h3 id='lato-bold'>Jabal Omar Development Phase III – Makkah</h3>
                                        </Link>
                                    </div>
                                </div>
                                <div
                                    postid={400}
                                    sectorid={1113}
                                    className="col-lg-3 col-sm-12 col-md-4 msp-grid-item"
                                >
                                    <div className="msp-grid-content">
                                        <Link to="/project36">
                                            <div
                                                className="msp-image"
                                                style={{
                                                    backgroundImage: `url(${project36})`,
                                                }}
                                            />
                                            <h3 id='lato-bold'>National Specialized Hospitals – Riyadh, Jeddah</h3>
                                        </Link>
                                    </div>
                                </div>
                                <div
                                    postid={400}
                                    sectorid={1118}
                                    className="col-lg-3 col-sm-12 col-md-4 msp-grid-item"
                                >
                                    <div className="msp-grid-content">
                                        <Link to="/project37">
                                            <div
                                                className="msp-image"
                                                style={{
                                                    backgroundImage: `url(${project37})`,
                                                }}
                                            />
                                            <h3 id='lato-bold'>Embassy of Sultanate of Oman – Riyadh</h3>
                                        </Link>
                                    </div>
                                </div>
                                <div
                                    postid={400}
                                    sectorid={1112}
                                    className="col-lg-3 col-sm-12 col-md-4 msp-grid-item"
                                >
                                    <div className="msp-grid-content">
                                        <Link to="/project38">
                                            <div
                                                className="msp-image"
                                                style={{
                                                    backgroundImage: `url(${project38})`,
                                                }}
                                            />
                                            <h3 id='lato-bold'>Sports Activities Building – Jeddah</h3>
                                        </Link>
                                    </div>
                                </div>
                                <div
                                    postid={400}
                                    sectorid={1118}
                                    className="col-lg-3 col-sm-12 col-md-4 msp-grid-item"
                                >
                                    <div className="msp-grid-content">
                                        <Link to="/project39">
                                            <div
                                                className="msp-image"
                                                style={{
                                                    backgroundImage: `url(${project39})`,
                                                }}
                                            />
                                            <h3 id='lato-bold'>GCCIA HQ – Dammam</h3>
                                        </Link>
                                    </div>
                                </div>
                                <div
                                    postid={600}
                                    sectorid={1111}
                                    className="col-lg-3 col-sm-12 col-md-4 msp-grid-item"
                                >
                                    <div className="msp-grid-content">
                                        <Link to="/project40">
                                            <div
                                                className="msp-image"
                                                style={{
                                                    backgroundImage: `url(${project40})`,
                                                }}
                                            />
                                            <h3 id='lato-bold'>Design and Construction of 3408 Housing Units-Al Khums</h3>
                                        </Link>
                                    </div>
                                </div>
                                <div
                                    postid={700}
                                    sectorid={11110}
                                    className="col-lg-3 col-sm-12 col-md-4 msp-grid-item"
                                >
                                    <div className="msp-grid-content">
                                        <Link to="/project41">
                                            <div
                                                className="msp-image"
                                                style={{
                                                    backgroundImage: `url(${project41})`,
                                                }}
                                            />
                                            <h3 id='lato-bold'>Post Graduate College Muzaffarabad</h3>
                                        </Link>
                                    </div>
                                </div>
                                <div
                                    postid={700}
                                    sectorid={1118}
                                    className="col-lg-3 col-sm-12 col-md-4 msp-grid-item"
                                >
                                    <div className="msp-grid-content">
                                        <Link to="/project42">
                                            <div
                                                className="msp-image"
                                                style={{
                                                    backgroundImage: `url(${project42})`,
                                                }}
                                            />
                                            <h3 id='lato-bold'>Attok Oil Head Office Rawalpindi</h3>
                                        </Link>
                                    </div>
                                </div>
                                <div
                                    postid={700}
                                    sectorid={11110}
                                    className="col-lg-3 col-sm-12 col-md-4 msp-grid-item"
                                >
                                    <div className="msp-grid-content">
                                        <Link to="/project43">
                                            <div
                                                className="msp-image"
                                                style={{
                                                    backgroundImage: `url(${project43})`,
                                                }}
                                            />
                                            <h3 id='lato-bold'>NUST University</h3>
                                        </Link>
                                    </div>
                                </div>
                                <div
                                    postid={400}
                                    sectorid={11111}
                                    className="col-lg-3 col-sm-12 col-md-4 msp-grid-item"
                                >
                                    <div className="msp-grid-content">
                                        <Link to="/project44">
                                            <div
                                                className="msp-image"
                                                style={{
                                                    backgroundImage: `url(${project44})`,
                                                }}
                                            />
                                            <h3 id='lato-bold'>Road & Bridges (Alula)</h3>
                                        </Link>
                                    </div>
                                </div>
                                <div
                                    postid={400}
                                    sectorid={11111}
                                    className="col-lg-3 col-sm-12 col-md-4 msp-grid-item"
                                >
                                    <div className="msp-grid-content">
                                        <Link to="/project45">
                                            <div
                                                className="msp-image"
                                                style={{
                                                    backgroundImage: `url(${project45})`,
                                                }}
                                            />
                                            <h3 id='lato-bold'>STC Complexx</h3>
                                        </Link>
                                    </div>
                                </div>
                                <div
                                    postid={400}
                                    sectorid={11111}
                                    className="col-lg-3 col-sm-12 col-md-4 msp-grid-item"
                                >
                                    <div className="msp-grid-content">
                                        <Link to="/project46">
                                            <div
                                                className="msp-image"
                                                style={{
                                                    backgroundImage: `url(${project46})`,
                                                }}
                                            />
                                            <h3 id='lato-bold'>Aramco DWS & ESN</h3>
                                        </Link>
                                    </div>
                                </div>
                                <div
                                    postid={400}
                                    sectorid={11111}
                                    className="col-lg-3 col-sm-12 col-md-4 msp-grid-item"
                                >
                                    <div className="msp-grid-content">
                                        <Link to="/project47">
                                            <div
                                                className="msp-image"
                                                style={{
                                                    backgroundImage: `url(${project47})`,
                                                }}
                                            />
                                            <h3 id='lato-bold'>NEOM Main Pipeline</h3>
                                        </Link>
                                    </div>
                                </div>
                                <div
                                    postid={400}
                                    sectorid={11111}
                                    className="col-lg-3 col-sm-12 col-md-4 msp-grid-item"
                                >
                                    <div className="msp-grid-content">
                                        <Link to="/project48">
                                            <div
                                                className="msp-image"
                                                style={{
                                                    backgroundImage: `url(${project48})`,
                                                }}
                                            />
                                            <h3 id='lato-bold'>NEOM Road</h3>
                                        </Link>
                                    </div>
                                </div>
                                <div
                                    postid={400}
                                    sectorid={11110}
                                    className="col-lg-3 col-sm-12 col-md-4 msp-grid-item"
                                >
                                    <div className="msp-grid-content">
                                        <Link to="/project49">
                                            <div
                                                className="msp-image"
                                                style={{
                                                    backgroundImage: `url(${project49})`,
                                                }}
                                            />
                                            <h3 id='lato-bold'>Qiddiyah (Janadriah) Road & Bridges</h3>
                                        </Link>
                                    </div>
                                </div>
                                <div
                                    postid={400}
                                    sectorid={11111}
                                    className="col-lg-3 col-sm-12 col-md-4 msp-grid-item"
                                >
                                    <div className="msp-grid-content">
                                        <Link to="/project50">
                                            <div
                                                className="msp-image"
                                                style={{
                                                    backgroundImage: `url(${project50})`,
                                                }}
                                            />
                                            <h3 id='lato-bold'>Ocean Golf Course Project</h3>
                                        </Link>
                                    </div>
                                </div>
                                <div
                                    postid={400}
                                    sectorid={11111}
                                    className="col-lg-3 col-sm-12 col-md-4 msp-grid-item"
                                >
                                    <div className="msp-grid-content">
                                        <Link to="/project51">
                                            <div
                                                className="msp-image"
                                                style={{
                                                    backgroundImage: `url(${project51})`,
                                                }}
                                            />
                                            <h3 id='lato-bold'>Ali Abu Road</h3>
                                        </Link>
                                    </div>
                                </div>
                                <div
                                    postid={400}
                                    sectorid={1116}
                                    className="col-lg-3 col-sm-12 col-md-4 msp-grid-item"
                                >
                                    <div className="msp-grid-content">
                                        <Link to="/project52">
                                            <div
                                                className="msp-image"
                                                style={{
                                                    backgroundImage: `url(${project52})`,
                                                }}
                                            />
                                            <h3 id='lato-bold'>Pettis Bakery – khobar</h3>
                                        </Link>
                                    </div>
                                </div>
                                <div
                                    postid={400}
                                    sectorid={1116}
                                    className="col-lg-3 col-sm-12 col-md-4 msp-grid-item"
                                >
                                    <div className="msp-grid-content">
                                        <Link to="/project53">
                                            <div
                                                className="msp-image"
                                                style={{
                                                    backgroundImage: `url(${project53})`,
                                                }}
                                            />
                                            <h3 id='lato-bold'>B Hotel Jeddah</h3>
                                        </Link>
                                    </div>
                                </div>
                                <div
                                    postid={400}
                                    sectorid={1116}
                                    className="col-lg-3 col-sm-12 col-md-4 msp-grid-item"
                                >
                                    <div className="msp-grid-content">
                                        <Link to="/project54">
                                            <div
                                                className="msp-image"
                                                style={{
                                                    backgroundImage: `url(${project54})`,
                                                }}
                                            />
                                            <h3 id='lato-bold'>LifeStyle Living Project Jeddah</h3>
                                        </Link>
                                    </div>
                                </div>
                                <div
                                    postid={400}
                                    sectorid={1113}
                                    className="col-lg-3 col-sm-12 col-md-4 msp-grid-item"
                                >
                                    <div className="msp-grid-content">
                                        <Link to="/project55">
                                            <div
                                                className="msp-image"
                                                style={{
                                                    backgroundImage: `url(${project55})`,
                                                }}
                                            />
                                            <h3 id='lato-bold'>Saudi German Hospital Jeddah</h3>
                                        </Link>
                                    </div>
                                </div>
                                <div
                                    postid={400}
                                    sectorid={1116}
                                    className="col-lg-3 col-sm-12 col-md-4 msp-grid-item"
                                >
                                    <div className="msp-grid-content">
                                        <Link to="/project56">
                                            <div
                                                className="msp-image"
                                                style={{
                                                    backgroundImage: `url(${project56})`,
                                                }}
                                            />
                                            <h3 id='lato-bold'>Standard Residential Tower Jeddah</h3>
                                        </Link>
                                    </div>
                                </div>
                                <div
                                    postid={500}
                                    sectorid={11110}
                                    className="col-lg-3 col-sm-12 col-md-4 msp-grid-item"
                                >
                                    <div className="msp-grid-content">
                                        <Link to="/project57">
                                            <div
                                                className="msp-image"
                                                style={{
                                                    backgroundImage: `url(${project57})`,
                                                }}
                                            />
                                            <h3 id='lato-bold'>BMC Dubai</h3>
                                        </Link>
                                    </div>
                                </div>
                                <div
                                    postid={400}
                                    sectorid={1116}
                                    className="col-lg-3 col-sm-12 col-md-4 msp-grid-item"
                                >
                                    <div className="msp-grid-content">
                                        <Link to="/project58">
                                            <div
                                                className="msp-image"
                                                style={{
                                                    backgroundImage: `url(${project58})`,
                                                }}
                                            />
                                            <h3 id='lato-bold'>PIF HQ</h3>
                                        </Link>
                                    </div>
                                </div>
                                <div
                                    postid={400}
                                    sectorid={11112}
                                    className="col-lg-3 col-sm-12 col-md-4 msp-grid-item"
                                >
                                    <div className="msp-grid-content">
                                        <Link to="/project59">
                                            <div
                                                className="msp-image"
                                                style={{
                                                    backgroundImage: `url(${project59})`,
                                                }}
                                            />
                                            <h3 id='lato-bold'>Stadium King Fahad Project Riyadh</h3>
                                        </Link>
                                    </div>
                                </div>


                            </div>
                        </div>

                    </main>
                </div>
            </div>

        </div>
    )
}

export default ProjectMain;