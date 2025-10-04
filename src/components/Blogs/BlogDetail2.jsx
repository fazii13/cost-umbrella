import React, { useEffect } from 'react'
import { Link } from 'react-router-dom';
import '../../styles/blog-css/csss/style4dc99.css'
import '../../styles/blog-css/settingsdd22.css'
import '../../styles/blog-css/style4dc9.css'
import '../../styles/blog-css/main-style4dc9.css'
import '../../styles/blog-css/blog-text.css'
import Article1 from '../../assets/Images/Blogs/SugArticle1.png';
import Article2 from '../../assets/Images/Blogs/SugArticle2.png';
import Article3 from '../../assets/Images/Blogs/SugArticle3.png';
import Article4 from '../../assets/Images/Blogs/SugArticle4.png';
import Article5 from '../../assets/Images/Blogs/SugArticle5.png';
import Article6 from '../../assets/Images/Blogs/SugArticle6.png';

const BlogDetail2 = () => {

    useEffect(() => {
        // Scroll to top when the component mounts
        window.scrollTo(0, 0);
    }, []);

    return (
        <>
            <main id="main" className="site-main" role="main">
                <div className="costumbrella-single-blog-post-wrapper ">
                    <div className="costumbrella-single-blog-post-container">
                        <div className="costumbrella-single-post-left-sidebar costumbrella-single-blog-column ">
                            <div className="costumbrella-single-post-left-slide costumbrella-single-post-side-slide">
                                <div className="costumbrella-single-post-share-wrapper">
                                    <div className="costumbrella-single-post-share-container">
                                        <label id='lato-bold'>SHARE</label>
                                        <a
                                            target="_blank"
                                            href="https://www.facebook.com/costumbrella"
                                            title="Facebook"
                                        >
                                            <i className="fab fa-facebook-f"></i>
                                        </a>
                                        <a
                                            target="_blank"
                                            href="https://twitter.com/costumbrella"
                                            title="Twitter"
                                        >
                                            <i className="fab fa-x-twitter"></i>
                                        </a>
                                        <a
                                            target="_blank"
                                            href="https://www.linkedin.com/company/costumbrella/"
                                            title="Linkedin"
                                        >
                                            <i className="fab fa-linkedin-in"></i>
                                        </a>
                                        <a target="_self" href="#" title="Email">
                                            <i className="email"></i>
                                        </a>
                                    </div>
                                </div>
                                {/* <div className="costumbrella-single-post-related-tag-wrapper">
                                    <div className="costumbrella-single-post-related-tag-container">
                                        <label id='lato-bold'>RELATED TAGS</label>
                                        <p>
                                            <a href="/" id='lato-regular'>Coastal Management</a>,{' '}
                                            <a href="/" id='lato-regular'>Coastal Resilience</a>,{' '}
                                            <a href="/" id='lato-regular'>Environment</a>,{' '}
                                            <a href="/" id='lato-regular'>People Spotlight</a>,{' '}
                                            <a href="/" id='lato-regular'>Sustainability</a>,{' '}
                                            <a href="/" id='lato-regular'>Water</a>
                                        </p>
                                    </div>
                                </div> */}
                                <div className="costumbrella-single-post-related-tag-wrapper">
                                    <div className="costumbrella-single-post-related-tag-container">
                                        <label>RELATED Blogs</label>
                                        <p>
                                            <Link to="/blog2" id='lato-regular'>Construction Estimating Software CCS Candy</Link>,{' '}
                                            <Link to="/blog3" id='lato-regular'>Ten 10 Qualities of a Professional Estimator</Link>,{' '}
                                            <Link to="/blog4" id='lato-regular'>Global Construction Market</Link>,{' '}
                                            <Link to="/blog5" id='lato-regular'>Cost Comparison of Different Types of AC Systems</Link>,{' '}
                                            <Link to="/blog6" id='lato-regular'>Cost Planning of Concrete Structure</Link>
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="costumbrella-single-post-main-content costumbrella-single-blog-column costumbrella-single-post-main-content ">
                            <p id='lato-regular'>
                                With more than 14 years of experience in the estimation field, I have used a variety of estimating software but Candy is the best choice between currently available competitors in the market. It gives all the unique features that are required to produce an accurate and competitive bid. Anyone who has a good command of MS Excel can learn it within a couple of days and can use it efficiently.&nbsp;
                            </p>
                            <p id='lato-regular'>
                                Here I am listing down the features that distinguish Candy from other available options in the market (features related to estimation only). The purpose of this Article is to share the experience from the user's perspective for those who are considering buying an estimating software. My network is requested to share their thoughts, experience and more features I could not list down.&nbsp;

                                <ul id='lato-regular'>
                                    &nbsp; <li><strong style={{ color: '#1975B9'}} id='lato-bold'>Bill Importing:</strong>
                                        <p id='lato-regular'>
                                            CCS allows importing a variety of data from excel spreadsheets which is not limited to standard BOQ columns i.e., item, description, unit and quantity. We can assign Price codes, task codes and pricing remarks in MS Excel for complex and lengthy BOQs and all this data can be imported to CCS very efficiently. In addition, a priced BOQ can be imported to CCS with plugged rates (labor, material, sub-con).
                                        </p>&nbsp;</li>
                                    <li><strong style={{ color: '#1975B9'}} id='lato-bold'>Production Coding:</strong><p id='lato-regular'>
                                        CCS enables us to develop crew compositions with appropriate productivity rates, we can calculate the corresponding man-hours for each activity by assigning production codes. Crew composition criteria is limited to 7 skilled workers which I believe is not enough, developers should increase this limit to at least 20 workers.
                                    </p>&nbsp;</li>
                                    <li><strong style={{ color: '#1975B9'}} id='lato-bold'>Packaging of Different trade:</strong><p id='lato-regular'>
                                        Task coding in CCS is a unique feature that is not available in many other estimating software. It allows the packaging of similar components to present in the management report. Standard factorization can be assigned to compare the rates with previously submitted tenders.
                                    </p>&nbsp;</li>

                                    <li><strong style={{ color: '#1975B9'}} id='lato-bold'>Resourcing Libraries:</strong>
                                        <p id='lato-regular'>In CCS, estimators develop and organize resources depending on their level of expertise. Estimators can develop complex resources up to 9 levels.</p>
                                        &nbsp; </li>
                                    <li><strong style={{ color: '#1975B9'}} id='lato-bold'>QTO:</strong>
                                        <p id='lato-regular'>CCS introduced the QTO feature in 2018, allowing 2D and 3D on-screen calculations with the same license. PDF and JPG drawings can be imported into the software, and users can link the take-off with appropriate BOQ items in the pricing section.</p>
                                        &nbsp;</li>
                                    <li><strong style={{ color: '#1975B9'}} id='lato-bold'>Macros:</strong>
                                        <p id='lato-regular'>A very rich feature, it works like Visual Basic in MS Excel. Estimators can record complex activities that they repeat most often with appropriate shortcuts, and later it works with a single key.</p>
                                        &nbsp;</li>
                                    <li><strong style={{ color: '#1975B9'}} id='lato-bold'>Incorporating Addendum:</strong>
                                        <p id='lato-regular'>Most often, we receive the addendum where the client changes the BOQ. CCS works like Excel for the incorporation of any change in the file.</p>
                                        &nbsp;</li>
                                    <li><strong style={{ color: '#1975B9'}} id='lato-bold'>Alternative Tendering:</strong>
                                        <p id='lato-regular'>CCS allows for carrying out all the pricing in one estimate while maintaining up to eight different estimates. We can develop alternate estimates by using the same file, making it a very useful feature of CCS to produce VE estimates.</p>
                                        &nbsp;</li>
                                    <li><strong style={{ color: '#1975B9'}} id='lato-bold'>Tender Finalization:</strong>
                                        <p id='lato-regular'>We do the factorization in MS Excel, but CCS allows for tender finalization by considering the premium (profit margin) or rebate factor with an in-built feature called “Mark-up.” Estimators can produce the selling price directly through the software and add it to the client BOQ.</p>
                                        &nbsp;</li>
                                    <li><strong style={{ color: '#1975B9'}} id='lato-bold'>Worksheet Complex Level:</strong>
                                        <p id='lato-regular'>CCS enables worksheets up to 9 levels, allowing us to break a unit rate into 9 sub-categories. For instance, a masonry boundary wall is composed of earthwork, footing, columns, beam, masonry, rendering, and painting. We can price these elements by assigning a single macro price code.</p>
                                        &nbsp;</li>
                                    <li><strong style={{ color: '#1975B9'}} id='lato-bold'>Global Variable:</strong>
                                        <p id='lato-regular'>Variables like productivity rates, factor of wastage, commodities, etc., are very important for each tender. Estimators keep changing them depending on the nature of the project, region, and type of contract. The global variable feature in CCS allows estimators to change these variables directly in the specified list while changing all the worksheets and rate build-up accordingly.</p>
                                        &nbsp;</li>
                                    <li><strong style={{ color: '#1975B9'}} id='lato-bold'>Sub-con Adjudicator:</strong>
                                        <p id='lato-regular'>We do the vendor analysis in MS Excel, but this feature enables users to draw comparisons in the software and link them with the relevant price codes. Later, we can select or switch to any of the vendors from the Adjudicator while changing all the appropriate price codes in the estimating section.</p>
                                        &nbsp;</li>
                                    <li><strong style={{ color: '#1975B9'}} id='lato-bold'>Interface:</strong>
                                        <p id='lato-regular'>A variety of interface customization options are available in CCS. Users can add or remove columns depending on the requirement.</p>
                                        &nbsp;</li>
                                    <li><strong style={{ color: '#1975B9'}} id='lato-bold'>Variety of Reports:</strong>
                                        <p id='lato-regular'>Dozens of in-built reports are developed to meet user requirements. Estimators can further optimize the reports by using customizing features.</p>
                                        &nbsp;</li>
                                    <li><strong style={{ color: '#1975B9'}} id='lato-bold'>Filtering:</strong>
                                        <p id='lato-regular'>CCS allows many types of filters, enabling users to reach any particular item of a complex BOQ by searching basic information.</p>
                                        &nbsp;</li>
                                    <li><strong style={{ color: '#1975B9'}} id='lato-bold'>If, And & Product Function:</strong>
                                        <p id='lato-regular'>Very interesting and productive functions that work like Excel.</p>
                                        &nbsp;</li>
                                    <li><strong style={{ color: '#1975B9'}} id='lato-bold'>User Friendly:</strong>
                                        <p id='lato-regular'>CCS is designed for estimators by estimators, which is why they find it very user-friendly. Anyone with basic computer knowledge can learn and adopt it. I have used other estimating software, but CCS is more user-friendly. I did not take any specific training or demo; the user manual is enough to learn the basic features. Furthermore, I have trained many of my colleagues within a couple of days, and now they are operating it in a professional way.</p>
                                        &nbsp;</li>
                                    <li><strong style={{ color: '#1975B9'}} id='lato-bold'>Customer Support:</strong>
                                        <p id='lato-regular'>CCS representatives are always at the disposal of their clients. I witnessed their response during the lockdown of Covid-19. CCS provided temporary licenses to each user and kept updating until we resumed our offices. Each time, they ensure that the temporary license is working fine by calling directly on a mobile provided by the user.</p>
                                        &nbsp;</li>
                                    <li><strong style={{ color: '#1975B9'}} id='lato-bold'>Product Update:</strong>
                                        <p id='lato-regular'>As technology reaches new heights, developers are keen to upgrade their products by introducing new features. CCS has added many convincing and productive features in the past couple of years and demonstrated the relevant benefits by giving online webinars. CCS arranges webinars on a monthly basis to train users on newly added features.</p>
                                        &nbsp;</li>
                                    <li><strong style={{ color: '#1975B9'}} id='lato-bold'>Global Reputation:</strong>
                                        <p id='lato-regular'>CCS occupies the majority of the Gulf market, and most prestigious organizations like Bechtel, ACC, CCC, NESMA, AL Mabani, Kabbani, Alec, El Seif, etc., have been using it for decades.</p>
                                        &nbsp;</li>
                                    <li><strong style={{ color: '#1975B9'}} id='lato-bold'>Conceptual Estimating (Class-5):</strong>
                                        <p id='lato-regular'>There is no in-built feature for conceptual estimating in CCS. Users can develop the worksheet depending on their expertise, but developers should introduce an in-built feature for conceptual estimating, enabling users to create preliminary or conceptual estimates for similar nature.</p>
                                        &nbsp;</li>
                                    <li><strong style={{ color: '#1975B9'}} id='lato-bold'>Capterra Reviews:</strong>
                                        <p id='lato-regular'>Please read Capterra reviews for CCS.</p>
                                        &nbsp;</li>

                                </ul>


                            </p>


                            {/* <div className="costumbrella-custom-block client-quote-block" style={{ marginTop: '30px', marginBottom: '' }}>
                                <p className="client-quote-text">
                                    My academic background and passion for coastal environments motivated me to apply my knowledge in a practical way, leading to a career in consultancy. I was driven by the desire to address significant issues such as climate change and sea level rise and apply my learnings to solve complex problems in what is an ever changing and dynamic environment.
                                </p>
                            </div> */}

                        </div>
                        <div className="costumbrella-single-post-right-sidebar costumbrella-single-blog-column">
                            <style>
                                {`
                @media only screen and (max-width: 768px) {
                    .costumbrella-single-post-right-sidebar {
                        display: none;
                    }
                }
                `}
                            </style>
                            <div
                                style={{
                                    height: '1200px',
                                    position: 'absolute',
                                    width: '255px',
                                    bottom: '0px',
                                    top: '0',


                                }}
                                className="multiple-blogs-navigation-link costumbrella-single-post-side-slide-right"
                            >
                                <label style={{ color: '#1975B9'}} id='lato-bold'>Related blogs</label>

                                <div
                                    className="blog-suggestion"
                                    style={{ backgroundImage: `url(${Article1})` }}
                                >
                                    <div className="blog-suggestion-container">
                                        <div className="blog-suggestion-description-container">
                                            <Link to="/blog1" className="tag-link"><span id='lato-regular'>Unbalanced Bidding</span></Link>

                                        </div>
                                    </div>
                                </div>
                                <div
                                    className="blog-suggestion"
                                    style={{ backgroundImage: `url(${Article3})` }}
                                >
                                    <div className="blog-suggestion-container">
                                        <div className="blog-suggestion-description-container">
                                            <Link to="/blog3" className="tag-link"><span id='lato-regular'>Professional Estimator</span></Link>

                                        </div>
                                    </div>
                                </div>
                                <div
                                    className="blog-suggestion"
                                    style={{ backgroundImage: `url(${Article4})` }}
                                >
                                    <div className="blog-suggestion-container">
                                        <div className="blog-suggestion-description-container">
                                            <Link to="/blog4" className="tag-link"><span id='lato-regular'>Global Market</span></Link>

                                        </div>
                                    </div>
                                </div>
                                <div
                                    className="blog-suggestion"
                                    style={{ backgroundImage: `url(${Article5})` }}
                                >
                                    <div className="blog-suggestion-container">
                                        <div className="blog-suggestion-description-container">
                                            <Link to="/blog5" className="tag-link"><span id='lato-regular'>AC Systems</span></Link>

                                        </div>
                                    </div>
                                </div>
                                <div
                                    className="blog-suggestion"

                                    style={{ backgroundImage: `url(${Article6})` }}


                                >
                                    <Link to="https://www.cirrolixtech.com/"></Link>
                                    <div className="blog-suggestion-container">
                                        <div className="blog-suggestion-description-container">
                                            <Link to="/blog6" className="tag-link"><span id='lato-regular'>Cost Planning</span></Link>
                                        </div>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </>
    );
};

export default BlogDetail2;