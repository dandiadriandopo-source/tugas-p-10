import Mynavbar from "../../components/Mynavbar/Mynavbar";
import Sidebar from "../../components/Sidebar.jsx/Sidebar";
import Topsidebar from "../../components/TopSidebar/Topsidebar";
import DashboardLayout from "../Dashboard-Layout/DashboardLayout";
import "./Dashboard.css";

function Dashboard() {
  return (
    <div>
      {/* <div className="parent-page">
        <div className="sidebar">
          <Topsidebar />
          <Sidebar />
        </div>
        <div>
          <Mynavbar />
        </div>
      </div> */}
      <DashboardLayout />
    </div>
  );
}

export default Dashboard;
