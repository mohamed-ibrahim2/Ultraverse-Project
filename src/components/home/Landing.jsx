import React, { useEffect } from "react";
import NFT from "../../images/nft.png";
import backgroundImage from "../../images/bg-shape-1.jpg";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";

const Landing = () => {
  useEffect(() => {
    AOS.init({
      duration: 20000,
      once: true,
    });
  }, []);

  return (
    <section
      id="section-hero"
      className="no-top no-bottom vh-100"
      style={{ background: `url(${backgroundImage}) bottom / cover` }}
    >
      <div data-aos="fade-up" className="v-center">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6">
              <h6>
                <span className="text-uppercase id-color-2">
                  Gigaland Market
                </span>
              </h6>
              <h1>Create, sell or collect digital items.</h1>
              <p className="lead">
                Unit of data stored on a digital ledger, called a blockchain
              </p>
              <Link className="btn-main lead" to="/explore">
                Explore
              </Link>
            </div>

            <div className="col-md-6 xs-hide" data-aos="fade-left">
              <img src={NFT} className="img-fluid" alt="" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Landing;
