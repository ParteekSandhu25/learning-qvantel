import { useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();
  const segment = location.pathname.split("/");
  const currentTab = segment[segment.length - 1];
  const [activeTab, setActiveTab] = useState("home");

  const navigate = useNavigate();

  return (
    <nav className="flex justify-center bg-gray-100 py-4 shadow-md rounded-xl mb-6">
      <button
        onClick={() => {
          setActiveTab("home");
          navigate("/dashboard/home");
        }}
        className={`mx-4 cursor-pointer px-4 py-2 rounded-md font-semibold transition-all ${
          currentTab === "home"
            ? "bg-blue-600 text-white"
            : "bg-white text-gray-800 hover:bg-blue-100"
        }`}
      >
        Home
      </button>
      <button
        onClick={() => {
          setActiveTab("fashion");
          navigate("/dashboard/fashion");
        }}
        className={`mx-4 px-4 cursor-pointer py-2 rounded-md font-semibold transition-all ${
          currentTab === "fashion"
            ? "bg-blue-600 text-white"
            : "bg-white text-gray-800 hover:bg-blue-100"
        }`}
      >
        Fashion
      </button>
      <button
        onClick={() => {
          setActiveTab("/electronics");
          navigate("/dashboard/electronics");
        }}
        className={`mx-4 px-4 py-2 cursor-pointer rounded-md font-semibold transition-all ${
          currentTab === "electronics"
            ? "bg-blue-600 text-white"
            : "bg-white text-gray-800 hover:bg-blue-100"
        }`}
      >
        Electronics
      </button>
      <button
        onClick={() => {
          sessionStorage.removeItem("username");
          sessionStorage.removeItem("password");
          navigate("/login");
        }}
        className={`mx-4 px-4 py-2 cursor-pointer rounded-md font-semibold transition-all hover:bg-red-400 duration-200
        
        `}
      >
        Logout
      </button>
    </nav>
  );
}
