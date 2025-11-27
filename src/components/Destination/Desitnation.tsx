import React from 'react'
import dest1 from '../../assets/images/destination-1.jpg';
import dest2 from '../../assets/images/destination-2.jpg';
import dest3 from '../../assets/images/destination-3.jpg';
import dest4 from '../../assets/images/destination-4.jpg';
import dest5 from '../../assets/images/destination-5.jpg';
import dest6 from '../../assets/images/destination-6.jpg';

const Desitnation = () => {
  return (
    <section className="ftco-section">
      <div className="container">
        <div className="row justify-content-center pb-4">
          <div className="col-md-12 heading-section text-center ftco-animate">
            <span className="subheading">Destination</span>
            <h2 className="mb-4">Tour Destination</h2>
          </div>
        </div>
        <div className="row">
          <div className="col-md-4 ftco-animate">
            <div className="project-wrap">
              <a href="#" className="img" style={{backgroundImage: `url(${dest1})`}}>
                <span className="price">$550/person</span>
              </a>
              <div className="text p-4">
                <span className="days">8 Days Tour</span>
                <h3><a href="#">Banaue Rice Terraces</a></h3>
                <p className="location"><span className="fa fa-map-marker" /> Banaue, Ifugao, Philippines</p>
                <ul>
                  <li><span className="flaticon-shower" />2</li>
                  <li><span className="flaticon-king-size" />3</li>
                  <li><span className="flaticon-mountains" />Near Mountain</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="col-md-4 ftco-animate">
            <div className="project-wrap">
              <a href="#" className="img" style={{backgroundImage: `url(${dest2})`}}>
                <span className="price">$550/person</span>
              </a>
              <div className="text p-4">
                <span className="days">10 Days Tour</span>
                <h3><a href="#">Banaue Rice Terraces</a></h3>
                <p className="location"><span className="fa fa-map-marker" /> Banaue, Ifugao, Philippines</p>
                <ul>
                  <li><span className="flaticon-shower" />2</li>
                  <li><span className="flaticon-king-size" />3</li>
                  <li><span className="flaticon-sun-umbrella" />Near Beach</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="col-md-4 ftco-animate">
            <div className="project-wrap">
              <a href="#" className="img" style={{backgroundImage: `url(${dest3})`}}>
                <span className="price">$550/person</span>
              </a>
              <div className="text p-4">
                <span className="days">7 Days Tour</span>
                <h3><a href="#">Banaue Rice Terraces</a></h3>
                <p className="location"><span className="fa fa-map-marker" /> Banaue, Ifugao, Philippines</p>
                <ul>
                  <li><span className="flaticon-shower" />2</li>
                  <li><span className="flaticon-king-size" />3</li>
                  <li><span className="flaticon-sun-umbrella" />Near Beach</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="col-md-4 ftco-animate">
            <div className="project-wrap">
              <a href="#" className="img" style={{backgroundImage: `url(${dest4})`}}>
                <span className="price">$550/person</span>
              </a>
              <div className="text p-4">
                <span className="days">8 Days Tour</span>
                <h3><a href="#">Banaue Rice Terraces</a></h3>
                <p className="location"><span className="fa fa-map-marker" /> Banaue, Ifugao, Philippines</p>
                <ul>
                  <li><span className="flaticon-shower" />2</li>
                  <li><span className="flaticon-king-size" />3</li>
                  <li><span className="flaticon-sun-umbrella" />Near Beach</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="col-md-4 ftco-animate">
            <div className="project-wrap">
              <a href="#" className="img" style={{backgroundImage: `url(${dest5})`}}>
                <span className="price">$550/person</span>
              </a>
              <div className="text p-4">
                <span className="days">10 Days Tour</span>
                <h3><a href="#">Banaue Rice Terraces</a></h3>
                <p className="location"><span className="fa fa-map-marker" /> Banaue, Ifugao, Philippines</p>
                <ul>
                  <li><span className="flaticon-shower" />2</li>
                  <li><span className="flaticon-king-size" />3</li>
                  <li><span className="flaticon-sun-umbrella" />Near Beach</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="col-md-4 ftco-animate">
            <div className="project-wrap">
              <a href="#" className="img" style={{backgroundImage: `url(${dest6})`}}>
                <span className="price">$550/person</span>
              </a>
              <div className="text p-4">
                <span className="days">7 Days Tour</span>
                <h3><a href="#">Banaue Rice Terraces</a></h3>
                <p className="location"><span className="fa fa-map-marker" /> Banaue, Ifugao, Philippines</p>
                <ul>
                  <li><span className="flaticon-shower" />2</li>
                  <li><span className="flaticon-king-size" />3</li>
                  <li><span className="flaticon-sun-umbrella" />Near Beach</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Desitnation