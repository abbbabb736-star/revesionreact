import logo from "../../icons/logo.svg";

const Navbar = () => {
  return (
    <div className="nav">
      <div className="container">
        <div className="nav__wrapper">
          <ul>
            <li>Furniture</li>
            <li>Why Feather</li>
            <li>Feather for Business</li>
            <img src={logo} alt="logo" />
            <li>Check if We Deliver</li>
            <li>Search</li>

            <li>Account</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
