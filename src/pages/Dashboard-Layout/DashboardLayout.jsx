import { Outlet } from "react-router-dom";
import Mynavbar from "../../components/Mynavbar/Mynavbar";
import Sidebar from "../../components/Sidebar.jsx/Sidebar";
import "./DashboardLayout.css";
import { useState } from "react";

const DashboardLayout = () => {
  const [search, setSearch] = useState("");
  return (
    <div className="dashboard-layout">
      <Sidebar />
      <div className="dashboard-main">
        <Mynavbar search={search} setSearch={setSearch} />
        <main className="dashboard-content">
          <Outlet context={{ search }} />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
