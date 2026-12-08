import Sidebar from "../components/Sidebar/Sidebar";
import "./appLayout.css";
import { Outlet } from "react-router-dom";
import Header from "../components/Header/Header";
import Logo from "../components/Logo/Logo";

const AppLayout = () => {
  return (
    <section className="app-layout">
      <div className="app-left">
        <Logo />
        <Sidebar />
      </div>
      <div className="app-right">
        <Header />
        <main className="app-main">
          <Outlet />
        </main>
      </div>
    </section>
  );
};

export default AppLayout;
