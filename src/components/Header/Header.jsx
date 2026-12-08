import "./header.css";
import { SlEnvolope } from "react-icons/sl";
import { IoSettingsSharp } from "react-icons/io5";

const Header = () => {
  return (
    <main className="header">
      <div className="header-controls">
        <h1>As multi services</h1>
        <p>logo AM</p>
        <SlEnvolope />
        <IoSettingsSharp />
      </div>
    </main>
  );
};

export default Header;
