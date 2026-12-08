import Sidebar from "../components/Sidebar/Sidebar";
import "./appLayout.css";
import { Outlet } from "react-router-dom";
import Header from "../components/Header/Header";

const AppLayout = () => {
  return (
    <div className="app-layout">
      <Sidebar />
      <div className="app-content">
        <Header />
      </div>
      <main>
        <Outlet />
      </main>
    </div>
  );
};

export default AppLayout;
