
import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../../index.css'
import Imgbanner from '../../assets/Images/markets.png';
import Img1 from '../../assets/Images/CPD/Img-1.png'
import Img2 from '../../assets/Images/CPD/Img-2.jpg'
import Img3 from '../../assets/Images/Markets.jpg';
import Img from '../../assets/Images/Markets1.png';
import Img4 from '../../assets/Images/CPD/Img-4.jpg'

function Markets() {

    useEffect(() => {
        // Scroll to top when the component mounts
        window.scrollTo(0, 0);
    }, []);

    return (
        <>
            <div className="wrap" role="document" style={{ fontFamily: 'sans-serif' }}>
                <div className="content">
                    <main className="main">
                        <div className="page-header costumbrella-page-header"
                            style={{
                                backgroundImage: `url(${Imgbanner})`,
                                backgroundColor: 'rgba(0, 0, 0, 0.5)', // Semi-transparent dark overlay
                                zIndex: 1, // Places the overlay behind the text
                            }}>
                            <div className="costumbrella-page-header-container"
                            >
                                <h1 id='lato-bold' style={{ textAlign: 'center' }}>Markets</h1>
                                <nav aria-label="breadcrumb" style={{ display: 'flex', justifyContent: 'center' }}>
                                    <ol className="breadcrumb" style={{ color: 'white' }}>
                                        <li className="breadcrumb-item">
                                            <Link to="/" style={{ color: 'white' }}>Home</Link>
                                        </li>
                                        <span style={{ color: 'white', margin: '0 8px' }}>/</span> {/* Slash styled inline */}
                                        <li className="breadcrumb-item active" aria-current="page" style={{ color: 'white' }}>Market</li>
                                    </ol>
                                </nav>
                            </div>
                        </div>

                        <div className="costumbrella-page-content">
                            <div className="costumbrella-content-container costumbrella-content-container-narrow">
                                <div className="costumbrella-main-content">
                                    <div className="costumbrella-custom-block block-intro-text">
                                    </div>
                                    <h2 id='lato-bold' style={{ color: '#1975B9' }}>COMMODITY PRICES</h2>
                                    <p id='lato-regular' style={{ textAlign: 'justify', marginBottom: '20px' }}>In 2024, the World Bank expects a 4% decline in the commodity price index, following a sharp 24% drop in 2023. Projections suggest almost a 5% decrease in energy prices for 2024, with anticipated stability in 2025. Agriculture prices are expected to decrease continuously, while metal prices are predicted to fall in 2024 but rise by 6% in 2025.</p>
                                    <p id='lato-regular' style={{ textAlign: 'justify', marginBottom: '20px' }}>
                                        The latest conflict in the Middle East has raised geopolitical risks for commodity markets. So far, its impact on prices has been small. However, previous military conflicts in the region often resulted in higher prices and volatility in commodity markets. This suggests that an escalation of the conflict could trigger sharp oil supply disruptions, depending on the duration and scale of the escalation.
                                    </p>
                                    <p id='lato-regular' style={{ textAlign: 'justify', marginBottom: '20px' }}>
                                        In the third quarter, before the latest conflict, the World Bank commodity price index rose 5 percent over the previous quarter, driven mainly by an 11 percent surge in oil prices. Because oil accounts for 52 percent of the index, this more than offset price declines in 24 of the 43 commodities in the index. Non-energy prices fell by 2 percent amid plentiful supplies, particularly of grains and base metals.
                                    </p>
                                    <p id='lato-regular' style={{ textAlign: 'justify', marginBottom: '20px' }}>
                                        Metal prices have edged down 1 percent since the onset of the conflict. However, gold prices which usually move in tandem with geopolitical concerns have increased 8 percent. An escalation of the conflict would push metal prices up, mainly through indirect channels. Prolonged disruptions to energy markets can raise production costs of energy-intensive metals such as aluminum and zinc. Before the conflict in the Middle East, metal prices fell 2 percent in the third quarter. Agricultural prices are forecast to fall by 7 percent in 2023 and a further 2 percent in 2024 and 2025 owing to ample supplies. Food and beverage prices will decline slightly more, while agricultural raw materials will rise by over 1 percent.
                                    </p>
                                    <div className="wp-block-columns westkpwloon-images" style={{ marginTop: '2rem' }}>
                                        <div className="wp-block-column">
                                            <figure className="wp-block-image size-large">
                                                <img
                                                    src={Img3}
                                                    alt=""
                                                    className="wp-image-110425"
                                                />
                                            </figure>
                                        </div>
                                    </div>

                                    <h4 id='lato-bold' style={{ marginTop: '2rem', color: '#1975B9' }}>GLOBAL CONSTRUCTION REVIEW</h4>

                                    <p id='lato-regular' style={{ textAlign: 'justify', marginBottom: '20px' }}>Forecasting the Global Construction Industry in 2024 is not an easy undertaking. However, a number of experts/economists are hopeful about 2024 prospects for a number of Oil & Gas, EV battery manufacturing, call centers, infrastructure, fulfillment centers and onshore & offshore wind energy sectors.</p>
                                    <p id='lato-regular' style={{ textAlign: 'justify', marginBottom: '20px' }}>
                                        CConstruction costs in the USA have increased by 27% since 2020, averaging a 9% increase in this 3-year period, inflation has fallen rather dramatically in the last 6 months, however the Global Construction market remains susceptible in 2024 to future labor and construction material price increases.
                                    </p>
                                    <p id='lato-regular' style={{ textAlign: 'justify', marginBottom: '20px' }}>
                                        The purchase price of structural steel, rebar, plywood, framing timber, roofing products, copper, and process piping has fallen by 10% to 15% since mid-2023, however they remain significantly higher than pre-COVID pricing levels.
                                    </p>

                                    <p id='lato-regular' style={{ marginTop: '2rem' }}>
                                        <strong style={{ color: '#68B345' }}>• China's</strong> growth rate is slowing down, major concerns are increasing about China’s continuing threats and incursions against its neighbors Taiwan and the Philippines as the  <strong style={{ color: '#68B345' }}>USA</strong> continues to limit China’s access to advanced technology.
                                    </p>
                                    <p id='lato-regular' style={{ marginTop: '2rem' }}>
                                        <strong style={{ color: '#68B345' }}>• Escalating tensions in the Middle East</strong> and the ongoing Russia and Ukraine conflict are potential roadblocks to future growth in <strong style={{ color: '#68B345' }}>2024.</strong>
                                    </p>
                                    <p id='lato-regular' style={{ marginTop: '2rem' }}>
                                        <strong style={{ color: '#68B345' }}>• The Global Construction Industry</strong> is resilient and forecast to reach <strong style={{ color: '#68B345' }}>$17</strong> trillion by the year’s end in 2024 and may possibly hit <strong style={{ color: '#68B345' }}>$19 trillion by 2026.</strong> However, difficult conditions remain in place, the Global Construction industry will continue to face challenges in 2024. The Global Construction industry is expected to grow between <strong style={{ color: '#68B345' }}>2.8% and 3.5%</strong> in the same period.
                                    </p> <p id='lato-regular' style={{ marginTop: '2rem' }}>
                                        <strong style={{ color: '#68B345' }}>• Asia-Pacific</strong>
                                        dominates the construction world, boasting a <strong style={{ color: '#68B345' }}>$7.9 trillion market in 2024.</strong> Fueled by urbanization, economic booms, and infrastructure spending, this region is a builder’s paradise.
                                    </p> <p id='lato-regular' style={{ marginTop: '2rem' }}>
                                        <strong style={{ color: '#68B345' }}>• China's</strong> growth rate is slowing down, major concerns are increasing about China’s continuing threats and incursions against its neighbors Taiwan and the Philippines as the  <strong style={{ color: '#68B345' }}>USA</strong> continues to limit China’s access to advanced technology.
                                    </p> <p id='lato-regular' style={{ marginTop: '2rem' }}>
                                        <strong style={{ color: '#68B345' }}>• North America</strong> with a <strong style={{ color: '#68B345' }}>$2.7 trillion market,</strong> steadily growing. Europe, a mature market at $3.5 trillion, shows modest expansion.
                                    </p> <p id='lato-regular' style={{ marginTop: '2rem' }}>
                                        <strong style={{ color: '#68B345' }}>• Middle East and Africa,</strong>  rich with oil wealth and ambitious projects, claim the fourth spot with a  <strong style={{ color: '#68B345' }}>$2.2 trillion market,</strong> experiencing rapid growth.
                                    </p> <p id='lato-regular' style={{ marginTop: '2rem' }}>
                                        <strong style={{ color: '#68B345' }}>• South and Central America,</strong>  the smallest player at $618 billion, navigates slower growth due to political and economic hurdles, but the residential sector thrives.
                                    </p> <p id='lato-regular' style={{ marginTop: '2rem' }}>
                                        <strong style={{ color: '#68B345' }}>•</strong> While challenges persist, it's expected to rise <strong style={{ color: '#68B345' }}>by 2.8-3.5% annually</strong> in the same period, driven by urbanization, economic prosperity, and infrastructure investments. Asia-Pacific and the Middle East & Africa.
                                    </p>
                                    <div className="wp-block-columns westkpwloon-images" style={{ marginTop: '2rem' }}>
                                        <div className="wp-block-column">
                                            <figure className="wp-block-image size-large">
                                                <img
                                                    src={Img}
                                                    alt=""
                                                    className="wp-image-110425"
                                                />
                                            </figure>
                                        </div>
                                    </div>
                                    <h4 id='lato-bold' style={{ marginTop: '2rem', color: '#1975B9' }}>KSA Key Developments Budget vs. Contract Award (Figures in M$)</h4>

                                    <p id='lato-regular' style={{ textAlign: 'justify', marginBottom: '20px' }}>The table below offers a snapshot of the financial commitments associated with Saudi Arabia's giga projects, comparing the budgeted values against the awarded contracts for each initiative. This analysis highlights the Kingdom's strategic approach to executing large-scale developments, with projects like NEOM and Jeddah Central leading the charge in reshaping the urban and economic landscape as part of the Vision 2030 transformation agenda.</p>

                                </div>
                                <div className="costumbrella-sidebar">
                                    <div className='sidebar-item'><ul className="sidebar-cta-links">
                                        <li className="sidebar-cta-link">
                                            <a className="cta-title-text">
                                                <h4 id='lato-bold'>Our Portfolio</h4>
                                                <p></p>
                                            </a>
                                            <a id='lato-regular' href="/" className="cta-circle-button" style={{ color: '#1975B9' }}>
                                                Download PDF
                                            </a>
                                        </li>
                                    </ul>
                                        <div className="sidebar-item" style={{ marginTop: '2rem' }}>
                                            <div className="sidebar-item side-project-services">
                                                <h2
                                                    id="lato-bold"
                                                    style={{
                                                        margin: '0',
                                                        color: '#0175A6',
                                                        borderBottom: 'solid 1px',
                                                        marginBottom: '20px',
                                                        padding: '5px 2px',
                                                    }}
                                                >
                                                    Services
                                                </h2>

                                                <ul className="side-project-services-list">
                                                    <li className="side-project-services-item">
                                                        <Link to="/services-details/program/project-management" style={{ color: '#68B345' }}>
                                                            Program / Project Management{" "}
                                                        </Link>
                                                    </li>
                                                    <li className="side-project-services-item">
                                                        <Link to="/services-details/capital-budgeting" style={{ color: '#68B345' }}>
                                                            Capital Budgeting{" "}
                                                        </Link>
                                                    </li>
                                                    <li className="side-project-services-item">
                                                        <Link to="/services-details/quantity-surveying" style={{ color: '#68B345' }}>
                                                            Quantity Surveying (BOQ){" "}
                                                        </Link>
                                                    </li>
                                                    <li className="side-project-services-item">
                                                        <Link to="/services-details/procurement" style={{ color: '#68B345' }}>
                                                            Procurement{" "}
                                                        </Link>
                                                    </li>
                                                    <li className="side-project-services-item">
                                                        <Link to="/services-details/software-training" style={{ color: '#68B345' }}>
                                                            Software Training & Database{" "}
                                                        </Link>
                                                    </li>
                                                    <li className="side-project-services-item">
                                                        <Link to="/services-details/contract-management" style={{ color: '#68B345' }}>
                                                            Contract Management{" "}
                                                        </Link>
                                                    </li>
                                                    <li className="side-project-services-item">
                                                        <Link to="/services-details/project-control" style={{ color: '#68B345' }}>
                                                            Project Control / Procurement{" "}
                                                        </Link>
                                                    </li>
                                                    <li className="side-project-services-item">
                                                        <Link to="/services-details/cost-management" style={{ color: '#68B345' }}>
                                                            Cost Management (Tendering & Scheduling){" "}
                                                        </Link>
                                                    </li>
                                                    <li className="side-project-services-item">
                                                        <Link to="/services-details/value-engineering" style={{ color: '#68B345' }}>
                                                            Value Engineering
                                                        </Link>
                                                    </li>
                                                    <li className="side-project-services-item">
                                                        <Link to="/services-details/lifecycle-costing" style={{ color: '#68B345' }}>
                                                            Lifecycle Costing (LCC)
                                                        </Link>
                                                    </li>
                                                    <li className="side-project-services-item">
                                                        <Link to="/services-details/architecture&management" style={{ color: '#68B345' }}>
                                                            CDM Architecture & Cost Management
                                                        </Link>
                                                    </li>
                                                    <li className="side-project-services-item">
                                                        <Link to="/services-details/building-surveying" style={{ color: '#68B345' }}>
                                                            Building Surveying
                                                        </Link>
                                                    </li>
                                                    <li className="side-project-services-item">
                                                        <Link to="/services-details/PPP/P3" style={{ color: '#68B345' }}>
                                                            PPP/P3 Advisory
                                                        </Link>
                                                    </li>
                                                    <li className="side-project-services-item">
                                                        <Link to="/services-details/BIM-management" style={{ color: '#68B345' }}>
                                                            BIM Management
                                                        </Link>
                                                    </li>
                                                    <li className="side-project-services-item">
                                                        <Link to="/services-details/construction-management" style={{ color: '#68B345' }}>
                                                            Construction Management
                                                        </Link>
                                                    </li>
                                                    <li className="side-project-services-item">
                                                        <Link to="/services-details/carbon-emission" style={{ color: '#68B345' }}>
                                                            Carbon Emission
                                                        </Link>
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </main>
                </div >
            </div >
        </>
    )
}

export default Markets