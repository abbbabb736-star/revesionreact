import hero from "../../images/hero.png";

const Cards = () => {
  return (
    <>
      <section className="Cards">
        <div className="container">
          <div className="Cards__wrapper">
            <div className="Cards__title">
              <h3>“Keeping Furniture in Homes and out of Landfills."</h3>
              <p>
                This isn’t just another rental company - We’re elevating the
                future of furniture by <br />
                replacing the commitment of ownership with a culture of sharing
                in a way that’s <br />
                curated, convenient, and sustainable.
              </p>
            </div>
            <div className="Cards__wrapper-child">
              <div className="Cards__wrapper-wall">
                <h4>
                  Enjoy a fully furnished <br /> space in less than week
                </h4>
                <p>
                  Feather furniture is available to be delivered and <br /> assembled
                  in New York City, Los Angeles and San <br /> Francisco.
                </p>

                <button className="btn">Explore Furniture</button>
              </div>

              <div className="Cards__img">
                <img src={hero} alt="hero" />{" "}
              </div>
            </div>
            <div className="Cards__wrapper-child">
              <div className="Cards__wrapper-wall">
                <h4>
                  Enjoy a fully furnished <br /> space in less than week
                </h4>
                <p>
                  Feather furniture is available to be delivered and <br /> assembled
                  in New York City, Los Angeles and San <br /> Francisco.
                </p>

                <button className="btn">Explore Furniture</button>
              </div>

              <div className="Cards__img">
                <img src={hero} alt="hero" />{" "}
              </div>
            </div>
            <div className="Cards__wrapper-child">
              <div className="Cards__wrapper-wall">
                <h4>
                  Enjoy a fully furnished <br /> space in less than week
                </h4>
                <p>
                  Feather furniture is available to be delivered and <br /> assembled
                  in New York City, Los Angeles and San <br /> Francisco.
                </p>

                <button className="btn">Explore Furniture</button>
              </div>

              <div className="Cards__img">
                <img src={hero} alt="hero" />{" "}
              </div>
            </div>
         <div className="Cards__wrapper-child">
              <div className="Cards__wrapper-wall">
                <h4>
                  Enjoy a fully furnished <br /> space in less than week
                </h4>
                <p>
                  Feather furniture is available to be delivered and <br /> assembled
                  in New York City, Los Angeles and San <br /> Francisco.
                </p>

                <button className="btn">Explore Furniture</button>
              </div>

              <div className="Cards__img">
                <img src={hero} alt="hero" />{" "}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
export default Cards;
