import "./logo.css";
import { Link } from "react-router-dom";
import logo from "./../../assets/img/logo.png";

const Logo = () => {
  return (
    <main className="logo">
      <Link to="/">
        <img src={logo} alt="logo Tiime" />
      </Link>
    </main>
  );
};

export default Logo;
