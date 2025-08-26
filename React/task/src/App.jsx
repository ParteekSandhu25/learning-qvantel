import { Route, Routes } from "react-router-dom";
import "./App.css";
import { SignupFormDemo } from "./components/ui/demo/SignupDemoForm";
import { ThreeDCardDemo } from "./components/ui/demo/ThreeDCardDemo";
import { ThreeDMarqueeDemo } from "./components/ui/demo/ThreeDMarqueeDemo";
import HomePage from "./pages/HomePage.jsx";
import { useState } from "react";
import { Fashion } from "./components/core/Fashion/Fashion.jsx";
// import Electronic from "./components/core/Electronic";
import Dashboard from "./pages/Dashboard.jsx";
import PrivateRoute from "./components/auth/PrivateRoute.jsx";
import OpenRoute from "./components/auth/OpenRoute.jsx";
import NotFound from "./pages/NotFound.jsx";
import Men from "./components/core/Fashion/Men.jsx";
import Women from "./components/core/Fashion/Women.jsx";
import Kid from "./components/core/Fashion/Kid.jsx";
import { CarouselDemo } from "./components/ui/demo/CarouselDemo.jsx";
import { Electronic } from "./components/core/Electronic/Electronic.jsx";
import HomeAppliances from "./components/core/Electronic/HomeAppliances.jsx";
import { CommercialAppliances } from "./components/core/Electronic/CommercialAppliances.jsx";

function App() {
  const [formData, setFormData] = useState({ username: "", password: "" });

  return (
    <div className="bg-gray-500 h-[100vh] py-4 w-[100vw] flex justify-center items-center">
      <div className="absolute">
        <ThreeDMarqueeDemo />
      </div>

      <Routes>
        <Route
          path="/login"
          element={
            <SignupFormDemo formData={formData} setFormData={setFormData} />
          }
        />
        <Route
          path="/"
          element={
            <OpenRoute>
              <SignupFormDemo formData={formData} setFormData={setFormData} />
            </OpenRoute>
          }
        />

        <Route
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        >
          <Route
            path="/dashboard/home"
            element={<HomePage formData={formData} />}
          />
          <Route path="/dashboard/fashion" element={<Fashion />}>
            <Route path="men" element={<Men />} />
            <Route path="women" element={<Women />} />
            <Route path="kid" element={<Kid />} />
          </Route>
          <Route path="/dashboard/electronics" element={<Electronic />}>
            <Route path="home-appliances" element={<HomeAppliances />} />
            <Route
              path="commerical-appliances"
              element={<CommercialAppliances />}
            />
          </Route>
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

export default App;
