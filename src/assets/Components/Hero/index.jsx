import hero from "../../images/hero.png";
import livingroom from "../../icons/livingroom.svg";
import bedroom from "../../icons/bedroom.svg";
import homeoffice from "../../icons/homeoffice.svg";
import divingroom from "../../icons/divingroom.svg";


const Hero = () => {
  return (
    <>
      <section className="hero">
        <div className="container">
          <div className="hero__wrapper">
            <div className="hero__titles">
              <h1>
                Curated and <br />
                Convenient
              </h1>
              <p>
                We've built our offerings on the principle that everyone
                deserves <br /> high-quality design without the high cost. We
                offer elevated rental <br /> inventory, to transform your space.
                Reuse and recycle - we make <br /> the decision as light as a
                “feather”
              </p>

              <div className="hero__buttons">
                <button className="btn">Get Started</button>
              </div>
            </div>

            <div className="hero__img">
              <img src={hero} alt="hero" />
            </div>
          </div>

          <div className="hero__cards">
            <h2>Shop by Room</h2>

            <div className="hero__cards-wr">
              <div className="hero__cards-card">
                <div className="hero__cards-card-img">
                  <img src={livingroom} alt="livingroom" />
                </div>

                <div className="hero__cards-card-titles">
                  <p>Living Room</p>
                </div>
              </div>
              <div className="hero__cards-card">
                <div className="hero__cards-card-img">
                  <img src={bedroom} alt="bedroom" />
                </div>

                <div className="hero__cards-card-titles">
                  <p>Bedroom</p>
                </div>
              </div>
              <div className="hero__cards-card">
                <div className="hero__cards-card-img">
                  <img src={homeoffice} alt="homeoffice" />
                </div>

                <div className="hero__cards-card-titles">
                  <p>Home Office</p>
                </div>
              </div>
              <div className="hero__cards-card">
                <div className="hero__cards-card-img">
                  <img src={divingroom} alt="divingroom" />
                </div>

                <div className="hero__cards-card-titles">
                  <p> Dining Room</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    
    </>
  );
};
export default Hero;
