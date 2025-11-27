import React from 'react';
import Navbar from '../../components/Navbar/Navbar';
import bg1 from '../../assets/images/bg_1.jpg';
import TourSection from '../../components/TourSection/TourSection';
import QuoteSection from '../../components/QuoteSection/QuoteSection';
import Footer from '../../components/Footer/Footer';


const Destination: React.FC = () => {
  return (
    <div>
      <Navbar />
                <section className="hero-wrap hero-wrap-2 js-fullheight" style={{ backgroundImage: `url(${bg1})` }}>
              <div className="overlay" />
              <div className="container">
                  <div className="row no-gutters slider-text js-fullheight align-items-end justify-content-center">
                      <div className="col-md-9 ftco-animate pb-5 text-center">
                          <p className="breadcrumbs"><span className="mr-2"><a href="index.html">Home <i className="fa fa-chevron-right" /></a></span> <span>Tour List <i className="fa fa-chevron-right" /></span></p>
                          <h1 className="mb-0 bread">Tours List</h1>
                      </div>
                  </div>
              </div>
          </section>
         <TourSection />
         <QuoteSection />
         <Footer />
    </div>
  );
};

export default Destination;
