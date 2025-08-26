import { Outlet } from "react-router-dom";
import Navbar from "../components/core/Navbar";

const Dashboard = () => {
  return (
    <div className="z-1 flex  flex-col min-h-[92vh] bg-richblack-900">
      {/* Top Navbar */}
      <Navbar />

      {/* Main content below the navbar */}
      <div className="flex-1 overflow-auto py-10 px-4">
        <Outlet />
      </div>
    </div>
  );
};

export default Dashboard;
