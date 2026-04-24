import React from "react";

import { Outlet } from "react-router-dom";
import Navbar from "../../components/Navbar";
import Dashboard from "../../components/Dashboard";

const CustomerDashboard = () => {
  return (
    <>
      <Navbar />
      <Outlet />
    </>
  );
};

export default CustomerDashboard;
