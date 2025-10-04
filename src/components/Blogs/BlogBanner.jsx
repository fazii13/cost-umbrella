import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import BannerImg from '../../assets/Images/Blogs/blog-banner.png';
import BannerImg1 from '../../assets/Images/Blogs/0101.png';
import BannerImg2 from '../../assets/Images/Blogs/0202.png';
import BannerImg3 from '../../assets/Images/Blogs/0303.png';
import BannerImg4 from '../../assets/Images/Blogs/0404.png';
import BannerImg5 from '../../assets/Images/Blogs/0505.png';
import BannerImg6 from '../../assets/Images/Blogs/0606.png';
import BannerImg7 from '../../assets/Images/clients-bg2.png';
import BannerImg8 from '../../assets/Images/events.jpg';
import BannerImg9 from '../../assets/Images/Office-Banner.png';

const BlogBanner = () => {
    const location = useLocation();  // Get current route

    // Map URL paths to headings and images
    const bannerData = {
        '/blogs': { heading: 'Blogs', image: BannerImg },
        '/blog1': { heading: 'Unbalanced Bidding in Gulf Construction Industry', image: BannerImg1 },
        '/blog2': { heading: 'Construction Estimating Software - CCS-Candy', image: BannerImg2 },
        '/blog3': { heading: 'Ten (10) Qualities of a Professional Estimator', image: BannerImg3 },
        '/blog4': { heading: 'Global Construction Market', image: BannerImg4 },
        '/blog5': { heading: 'Cost Comparison of Different Types of AC Systems', image: BannerImg5 },
        '/blog6': { heading: 'Cost Planning of Concrete Structure (Case-study for 45 Story Hotel)', image: BannerImg6 },
        '/clients': { heading: 'Our Clients', image: BannerImg7 },
        '/events': { heading: 'Our Events', image: BannerImg8 },
        '/offices': { heading: 'Our Offices', image: BannerImg9 },
    };

    // Get the data based on the current path or use defaults
    const { heading, image: bannerImage } = bannerData[location.pathname] || { heading: 'Not Found!', image: BannerImg1 };

    // Determine if the breadcrumb should be rendered based on the current path
    const showBreadcrumb = location.pathname !== '/';  // Hide breadcrumb on the home page

    // Breadcrumb path mapping for the special cases
    const breadcrumbLinks = {
        '/clients': 'Clients',
        '/events': 'Events',
        '/offices': 'Offices',
    };

    const breadcrumbTitle = breadcrumbLinks[location.pathname] || 'Blogs';

    return (
        <div key={location.pathname} style={{ overflowX: 'hidden', marginTop: '75px' }}>
            <div className="page-header costumbrella-page-header"
                style={{
                    backgroundImage: `url(${bannerImage})`,
                    backgroundColor: 'rgba(0, 0, 0, 0.5)', // Semi-transparent dark overlay
                    zIndex: 1, // Places the overlay behind the text
                }}>

                <div className="costumbrella-page-header-container">
                    <h1 style={{ alignItems: 'center', textAlign: 'center' }} id='lato-bold'>{heading}</h1>

                    {/* Conditional rendering for the breadcrumb */}
                    {showBreadcrumb && (
                        <nav aria-label="breadcrumb" style={{ display: 'flex', justifyContent: 'center' }}>
                            <ol className="breadcrumb" style={{ color: 'white', paddingRight: '20px' }}>
                                <li className="breadcrumb-item">
                                    <Link to="/" style={{ color: 'white' }}>Home</Link>
                                </li>
                                <span style={{ color: 'white', margin: '0 8px' }}>/</span>

                                {/* Conditional breadcrumb link rendering based on the path */}
                                <li className="breadcrumb-item active" aria-current="page" style={{ color: 'white' }}>
                                    {breadcrumbTitle === 'Blogs' ? (
                                        <Link to="/blogs" style={{ color: 'white' }}>Blogs</Link>
                                    ) : (
                                        breadcrumbTitle
                                    )}
                                </li>
                            </ol>
                        </nav>
                    )}
                </div>
            </div>
        </div>
    );
}

export default BlogBanner;