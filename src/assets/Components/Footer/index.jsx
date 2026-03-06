import ins from "../../icons/ins.svg";
import chich from "../../icons/chich.svg";

const Footer = () => {
  return (
    <>
      <div className="footer">
        <div className="container">
          <div className="footer__wrapper">
            <ul>
              <li>Furniture</li>
              <li>Living Room</li>
              <li>Living Room</li>
              <li>Living Room</li>
              <li>Living Room</li>
              <li>Living Room</li>
              <li>Living Room</li>
              <li>Living Room</li>
              <li>Living Room</li>
              <li>Living Room</li>
            </ul>
            <ul>
              <li>About</li>
              <li>Living Room</li>
              <li>Living Room</li>
              <li>Living Room</li>
              <li>Living Room</li>
              <li>Living Room</li>
              <li>Living Room</li>
              <li>Living Room</li>
              <li>Living Room</li>
              <li>Living Room</li>
            </ul>
            <ul>
              <li>Help</li>
              <li>Living Room</li>
              <li>Living Room</li>
              <li>Living Room</li>
              <li>Living Room</li>
            </ul>

            <div className="footer__socials">
              <p>Feather on Social Media</p>
              <div className="footer__socilas">
                <div className="footer__socials-img">
                  <img src={ins} alt="ins" />
                </div>
                <div className="footer__socials-img">
                  <img src={ins} alt="ins" />
                </div>
                <div className="footer__socials-img">
                  <img src={ins} alt="ins" />
                </div>
                <div className="footer__socials-img">
                  <img src={ins} alt="ins" />
                </div>
                <div className="footer__socials-img">
                  <img src={ins} alt="ins" />
                </div>
                <div className="footer__socials-img">
                  <img src={ins} alt="ins" />
                </div>
              </div>
              <p>Join our newsletter</p>
              
<div className="footer__chichqon">
            <img src={chich} alt="chich" />

            </div>
            </div>

          </div>
        </div>
      </div>
    </>
  );
};
export default Footer;
