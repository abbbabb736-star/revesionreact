import stul from "../../icons/stul.svg";
import toqcha from "../../icons/toqcha.svg";
import stull from "../../icons/stull.svg";
import kreslo from "../../icons/kreslo.svg";
import pr from "../../icons/pr.svg";
import my from "../../icons/my.svg";
import mi from "../../icons/mi.svg";
import fload from "../../images/fload.png";
import Frame from "../../images/Frame.png";

const Herotwo = () => {
  return (
    <section className="shop">
      <div className="container">
        <div className="shop__wrapper">
          <h3>Shop our Bestsellers</h3>

          <div className="shop__cards">
            <div className="shop__card">
              <img src={stul} alt="stul" />

              <div className="shop__card-info">
                <p>Cooper Dining Table</p>
                <p>
                  rent for $15/mo <br /> or buy for $359 <br /> $314
                </p>
              </div>
            </div>
            <div className="shop__card">
              <img src={toqcha} alt="toqcha" />

              <div className="shop__card-info">
                <p>Cooper Dining Table</p>
                <p>
                  rent for $15/mo <br /> or buy for $359 <br /> $314
                </p>
              </div>
            </div>
            <div className="shop__card">
              <img src={stull} alt="stull" />

              <div className="shop__card-info">
                <p>Cooper Dining Table</p>
                <p>
                  rent for $15/mo <br /> or buy for $359 <br /> $314
                </p>
              </div>
            </div>
            <div className="shop__card">
              <img src={kreslo} alt="kreslo" />

              <div className="shop__card-info">
                <p>Cooper Dining Table</p>
                <p>
                  rent for $15/mo <br /> or buy for $359 <br /> $314
                </p>
              </div>
            </div>
          </div>

          <button className="btn">Shop All Furniture</button>
        </div>

        <div className="shop__img">
          <div className="shop__img-wrapper">
            <img src={fload} alt="fload" />
            <div className="shop__img-titles">
              <p>feacher x FLOYD</p>

              <p>
                Floyd Furniture Meets <br /> Feather Flexibility
              </p>

              <button className="btn">Explore Floyd Furniture</button>
            </div>
          </div>
        </div>

        <div className="easy">
          <div className="easy__wrapper">
            <h5>
              Ease the pain of <br /> moving from <br />
              apartment to <br /> apartment.
            </h5>

            <div className="easy__icons">
              <div className="easy__icons-icon">
                <img src={my} alt="my" />
              </div>

              <div className="easy__icons-icon">
                <img src={pr} alt="pr" />
              </div>

              <div className="easy__icons-icon">
                <img src={mi} alt="mi" />
              </div>

              <div className="easy__icons-icon">
                <img src={my} alt="my" />
              </div>
              <div className="easy__icons-icon">
                <img src={pr} alt="pr" />
              </div>
            </div>
          </div>
        </div>

        <div className="girl">
          <div className="girl__wrapper">
            <img src={Frame} alt="Frame" />

            <p>
              Feather is the stress-free <br /> way to furnish your home
            </p>

            <button className="btn">Shop Furniture</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Herotwo;
