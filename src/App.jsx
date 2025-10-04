import { useState } from 'react';
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import NavBar from './components/NavBar'
import Footer from './components/Footer'
import About from './components/AboutUs/About'
import Careers from './components/Careers/Careers'
import Banner from './components/Banner'
import ServiceMain from './components/Services/ServiceMain'
import DetailedService3 from './components/Services/DetailedService3'
import Grid from './components/Grid'
import ContactUs from './components/Contact/ContactUs'
import Clients from './components/Clients/Clients'
import Error from './components/Error'
import DetailedService2 from './components/Services/DetailedService2';
import DetailedService1 from './components/Services/DetailedService1';
import DetailedService4 from './components/Services/DetailedService4';
import DetailedService5 from './components/Services/DetailedService5';
import DetailedService6 from './components/Services/DetailedService6';
import DetailedService7 from './components/Services/DetailedService7';
import DetailedService8 from './components/Services/DetailedService8';
import ProjectMain from './components/Projects/ProjectMain';
import Project1 from './components/Projects/Project1';
import Project2 from './components/Projects/Project2';
import Project3 from './components/Projects/Project3';
import Project4 from './components/Projects/Project4';
import Project5 from './components/Projects/Project5';
import Project6 from './components/Projects/Project6';
import Project7 from './components/Projects/Project7';
import Project8 from './components/Projects/Project8';
import Project9 from './components/Projects/Project9';
import Project10 from './components/Projects/Project10';
import Project11 from './components/Projects/Project11';
import Project12 from './components/Projects/Project12';
import Project13 from './components/Projects/Project13';
import Project14 from './components/Projects/Project14';
import Project15 from './components/Projects/Project15';
import Project16 from './components/Projects/Project16';
import Project17 from './components/Projects/Project17';
import Project18 from './components/Projects/Project18';
import Project19 from './components/Projects/Project19';
import Project20 from './components/Projects/Project20';
import Project21 from './components/Projects/Project21';
import Project22 from './components/Projects/Project22';
import Project23 from './components/Projects/Project23';
import Project24 from './components/Projects/Project24';
import Project25 from './components/Projects/Project25';
import Project26 from './components/Projects/Project26';
import Project27 from './components/Projects/Project27';
import Project28 from './components/Projects/Project28';
import Project29 from './components/Projects/Project29';
import Project30 from './components/Projects/Project30';
import Project31 from './components/Projects/Project31';
import Project32 from './components/Projects/Project32';
import Project33 from './components/Projects/Project33';
import Project34 from './components/Projects/Project34';
import Project35 from './components/Projects/Project35';
import Project36 from './components/Projects/Project36';
import Project37 from './components/Projects/Project37';
import Project38 from './components/Projects/Project38';
import Project39 from './components/Projects/Project39';
import Project40 from './components/Projects/Project40';
import Project41 from './components/Projects/Project41';
import Project42 from './components/Projects/Project42';
import Project43 from './components/Projects/Project43';
import Project44 from './components/Projects/Project44';
import Project45 from './components/Projects/Project45';
import Project46 from './components/Projects/Project46';
import Project47 from './components/Projects/Project47';
import Project48 from './components/Projects/Project48';
import Project49 from './components/Projects/Project49';
import Project50 from './components/Projects/Project50';
import Project51 from './components/Projects/Project51';
import Project52 from './components/Projects/Project52';
import Project53 from './components/Projects/Project53';
import Project54 from './components/Projects/Project54';
import Project55 from './components/Projects/Project55';
import Project56 from './components/Projects/Project56';
import Project57 from './components/Projects/Project57';
import Project58 from './components/Projects/Project58';
import Project59 from './components/Projects/Project59';
import Offices from './components/Offices/Offices';
import Leaders from './components/Leadership/Leaders';
import Purpose from './components/purpose/Purpose';
import BlogMain from './components/Blogs/BlogMain';
import BlogBanner from './components/Blogs/BlogBanner';
import BlogDetail1 from './components/Blogs/BlogDetail1';
import BlogDetail2 from './components/Blogs/BlogDetail2';
import BlogDetail3 from './components/Blogs/BlogDetail3';
import BlogDetail4 from './components/Blogs/BlogDetail4';
import BlogDetail5 from './components/Blogs/BlogDetail5';
import BlogDetail6 from './components/Blogs/BlogDetail6';
import Vision from './components/Vision&Mission/Vision';
import DetailedService9 from './components/Services/DetailedService9';
import DetailedService10 from './components/Services/DetailedService10';
import DetailedService11 from './components/Services/DetailedService11';
import DetailedService12 from './components/Services/DetailedService12';
import DetailedService13 from './components/Services/DetailedService13';
import DetailedService14 from './components/Services/DetailedService14';
import DetailedService15 from './components/Services/DetailedService15';
import DetailedService16 from './components/Services/DetailedService16';
import CPD from './components/CPD/CPD';
import Events from './components/Events/Events';
import Pakistani from './components/CPD/Pakistani';
import Saudi from './components/CPD/Saudi';
import DetailedService17 from './components/Services/DetailedService17';
import DetailedService18 from './components/Services/DetailedService18';
import DetailedService19 from './components/Services/DetailedService19';
import DetailedService20 from './components/Services/DetailedService20';
import Markets from './components/Markets/Markets';
import ClientSlider from './components/ClientsSlider/ClientSlider';

function App() {

  const router = createBrowserRouter([
    {
      path: "/",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <Banner />
          <Grid />
          <ClientSlider/>
          <Footer />
        </>
      )
    },
    {
      path: "/clients",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <BlogBanner />
          <Clients />
          <Footer />
        </>
      )
    },
    {
      path: "/about-us",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <About />
          <Footer />
        </>
      )
    },
    {
      path: "/contact-us",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <ContactUs />
          <Footer />
        </>
      )
    },
    {
      path: "/careers",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <Careers />
          <Footer />
        </>
      )
    },
    {
      path: "/CPD",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <CPD />
          <Footer />
        </>
      )
    },
    {
      path: "/CPD/Saudi-Arabia",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <Saudi />
          <Footer />
        </>
      )
    },
    {
      path: "/CPD/Pakistan",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <Pakistani />
          <Footer />
        </>
      )
    },
    {
      path: "/events",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <BlogBanner />
          <Events />
          <Footer />
        </>
      )
    },
    {
      path: "/markets",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <Markets />
          <Footer />
        </>
      )
    },
    {
      path: "/services",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <ServiceMain />
          <Footer />
        </>
      )
    },
    {
      path: "/services-details/program/project-management",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <DetailedService1 />
          <Footer />
        </>
      )
    },
    {
      path: "/services-details/feasibility",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <DetailedService2 />
          <Footer />
        </>
      )
    },
    {
      path: "/services-details/quantity-surveying",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <DetailedService3 />
          <Footer />
        </>
      )
    },
    {
      path: "/services-details/procurement",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <DetailedService4 />
          <Footer />
        </>
      )
    },
    {
      path: "/services-details/software-training",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <DetailedService5 />
          <Footer />
        </>
      )
    },
    {
      path: "/services-details/contract-management",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <DetailedService6 />
          <Footer />
        </>
      )
    },
    {
      path: "/services-details/project-control",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <DetailedService7 />
          <Footer />
        </>
      )
    },
    {
      path: "/services-details/cost-management",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <DetailedService8 />
          <Footer />
        </>
      )
    },
    {
      path: "/services-details/value-engineering",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <DetailedService9 />
          <Footer />
        </>
      )
    },
    {
      path: "/services-details/lifecycle-costing",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <DetailedService10 />
          <Footer />
        </>
      )
    },
    {
      path: "/services-details/ESG-cost-Optimization",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <DetailedService11 />
          <Footer />
        </>
      )
    },
    {
      path: "/services-details/building-surveying",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <DetailedService12 />
          <Footer />
        </>
      )
    },
    {
      path: "/services-details/BIM-management",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <DetailedService13 />
          <Footer />
        </>
      )
    },
    {
      path: "/services-details/construction-management",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <DetailedService14 />
          <Footer />
        </>
      )
    },
    {
      path: "/services-details/carbon-emission",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <DetailedService15 />
          <Footer />
        </>
      )
    },
    {
      path: "/services-details/PPP/P3",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <DetailedService16 />
          <Footer />
        </>
      )
    },
    {
      path: "/services-details/Integrated-Project-Performance",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <DetailedService17 />
          <Footer />
        </>
      )
    },
    {
      path: "/services-details/Valuation-Advisory",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <DetailedService18 />
          <Footer />
        </>
      )
    },
    {
      path: "/services-details/Governance-Consultancy",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <DetailedService19 />
          <Footer />
        </>
      )
    },
    {
      path: "/services-details/Real-Estate-Optimization",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <DetailedService20 />
          <Footer />
        </>
      )
    },
    {
      path: "/projects",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <ProjectMain />
          <Footer />
        </>
      )
    },
    {
      path: "/project1",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <Project1 />
          <Footer />
        </>
      )
    },
    {
      path: "/project2",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <Project2 />
          <Footer />
        </>
      )
    },
    {
      path: "/project3",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <Project3 />
          <Footer />
        </>
      )
    },
    {
      path: "/project4",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <Project4 />
          <Footer />
        </>
      )
    },
    {
      path: "/project5",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <Project5 />
          <Footer />
        </>
      )
    },
    {
      path: "/project6",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <Project6 />
          <Footer />
        </>
      )
    },
    {
      path: "/project7",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <Project7 />
          <Footer />
        </>
      )
    },
    {
      path: "/project8",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <Project8 />
          <Footer />
        </>
      )
    },
    {
      path: "/project9",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <Project9 />
          <Footer />
        </>
      )
    },
    {
      path: "/project10",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <Project10 />
          <Footer />
        </>
      )
    },
    {
      path: "/project11",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <Project11 />
          <Footer />
        </>
      )
    },
    {
      path: "/project12",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <Project12 />
          <Footer />
        </>
      )
    },
    {
      path: "/project13",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <Project13 />
          <Footer />
        </>
      )
    },
    {
      path: "/project14",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <Project14 />
          <Footer />
        </>
      )
    },
    {
      path: "/project15",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <Project15 />
          <Footer />
        </>
      )
    },
    {
      path: "/project16",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <Project16 />
          <Footer />
        </>
      )
    },
    {
      path: "/project17",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <Project17 />
          <Footer />
        </>
      )
    },
    {
      path: "/project18",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <Project18 />
          <Footer />
        </>
      )
    },
    {
      path: "/project19",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <Project19 />
          <Footer />
        </>
      )
    },
    {
      path: "/project20",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <Project20 />
          <Footer />
        </>
      )
    },
    {
      path: "/project21",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <Project21 />
          <Footer />
        </>
      )
    },
    {
      path: "/project22",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <Project22 />
          <Footer />
        </>
      )
    },
    {
      path: "/project23",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <Project23 />
          <Footer />
        </>
      )
    },
    {
      path: "/project24",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <Project24 />
          <Footer />
        </>
      )
    },
    {
      path: "/project25",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <Project25 />
          <Footer />
        </>
      )
    },
    {
      path: "/project26",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <Project26 />
          <Footer />
        </>
      )
    },
    {
      path: "/project27",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <Project27 />
          <Footer />
        </>
      )
    },
    {
      path: "/project28",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <Project28 />
          <Footer />
        </>
      )
    },
    {
      path: "/project29",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <Project29 />
          <Footer />
        </>
      )
    },
    {
      path: "/project30",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <Project30 />
          <Footer />
        </>
      )
    },
    {
      path: "/project31",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <Project31 />
          <Footer />
        </>
      )
    },
    {
      path: "/project32",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <Project32 />
          <Footer />
        </>
      )
    },
    {
      path: "/project33",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <Project33 />
          <Footer />
        </>
      )
    },
    {
      path: "/project34",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <Project34 />
          <Footer />
        </>
      )
    },
    {
      path: "/project35",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <Project35 />
          <Footer />
        </>
      )
    },
    {
      path: "/project36",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <Project36 />
          <Footer />
        </>
      )
    },
    {
      path: "/project37",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <Project37 />
          <Footer />
        </>
      )
    },
    {
      path: "/project38",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <Project38 />
          <Footer />
        </>
      )
    },
    {
      path: "/project39",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <Project39 />
          <Footer />
        </>
      )
    },
    {
      path: "/project40",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <Project40 />
          <Footer />
        </>
      )
    },
    {
      path: "/project41",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <Project41 />
          <Footer />
        </>
      )
    },
    {
      path: "/project42",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <Project42 />
          <Footer />
        </>
      )
    },
    {
      path: "/project43",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <Project43 />
          <Footer />
        </>
      )
    },
    {
      path: "/project44",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <Project44 />
          <Footer />
        </>
      )
    },
    {
      path: "/project45",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <Project45 />
          <Footer />
        </>
      )
    },
    {
      path: "/project46",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <Project46 />
          <Footer />
        </>
      )
    },
    {
      path: "/project47",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <Project47 />
          <Footer />
        </>
      )
    },
    {
      path: "/project48",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <Project48 />
          <Footer />
        </>
      )
    },
    {
      path: "/project49",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <Project49 />
          <Footer />
        </>
      )
    },
    {
      path: "/project50",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <Project50 />
          <Footer />
        </>
      )
    },
    {
      path: "/project51",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <Project51 />
          <Footer />
        </>
      )
    },
    {
      path: "/project52",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <Project52 />
          <Footer />
        </>
      )
    },
    {
      path: "/project53",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <Project53 />
          <Footer />
        </>
      )
    },
    {
      path: "/project54",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <Project54 />
          <Footer />
        </>
      )
    },
    {
      path: "/project55",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <Project55 />
          <Footer />
        </>
      )
    },
    {
      path: "/project56",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <Project56 />
          <Footer />
        </>
      )
    },
    {
      path: "/project57",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <Project57 />
          <Footer />
        </>
      )
    },
    {
      path: "/project58",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <Project58 />
          <Footer />
        </>
      )
    },
    {
      path: "/project59",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <Project59 />
          <Footer />
        </>
      )
    },
    {
      path: "/offices",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <BlogBanner />
          <Offices />
          <Footer />
        </>
      )
    },
    {
      path: "/our-leadership",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <Leaders />
          <Footer />
        </>
      )
    },
    {
      path: "/our-purpose",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <Purpose />
          <Footer />
        </>
      )
    },
    {
      path: "/blogs",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <BlogBanner />
          <BlogMain />
          <Footer />
        </>
      )
    },
    {
      path: "/blog1",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <BlogBanner />
          <BlogDetail1 />
          <Footer />
        </>
      )
    },
    {
      path: "/blog2",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <BlogBanner />
          <BlogDetail2 />
          <Footer />
        </>
      )
    },
    {
      path: "/blog3",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <BlogBanner />
          <BlogDetail3 />
          <Footer />
        </>
      )
    },
    {
      path: "/blog4",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <BlogBanner />
          <BlogDetail4 />
          <Footer />
        </>
      )
    },
    {
      path: "/blog5",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <BlogBanner />
          <BlogDetail5 />
          <Footer />
        </>
      )
    },
    {
      path: "/blog6",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <BlogBanner />
          <BlogDetail6 />
          <Footer />
        </>
      )
    },
    {
      path: "/vision",
      errorElement:
        <>
          <NavBar />
          <Error />
          <Footer />
        </>,
      element: (
        <>
          <NavBar />
          <Vision />
          <Footer />
        </>
      )
    },

  ]);

  return (
    <>
      <div>
        <RouterProvider router={router} />
      </div>
    </>
  )
}

export default App
