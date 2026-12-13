import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import JoinMission from "../pages/HomeSections/JoinMission";
import { Analytics } from "@vercel/analytics/react";

const Layout = () => {
  return (
    <>
      <Navbar />
      <Outlet />
      <JoinMission />
      <Footer />
      <Analytics />
    </>
  );
};

export default Layout;
