import React, { Suspense, lazy } from "react";
import {
  Link,
  Outlet,
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import Home from "./components/Home";
import Profile from "./components/Profile";
import StringSender from "./components/StringSender";
import PalindromeChecker from "./components/StringReciever";

// Lazy load AboutUs
const AboutUs = lazy(() => import("./components/AboutUs"));

// Layout component that includes navbar and renders child routes using <Outlet />
const Layout = () => (
  <div className="w-[100vw] bg-white text-black h-[100vh]">
    <nav style={{ display: "flex", gap: "1rem", marginBottom: "1rem" }}>
      <Link to="/">Home</Link>
      <Link to="/profile">Profile</Link>
      <Link to="/about">About Us</Link>
    </nav>
    <Outlet />
  </div>
);

// Router configuration using createBrowserRouter
const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "profile",
        element: <Profile />,
      },
      {
        path: "about",
        element: (
          <Suspense fallback={<h1>Loading...</h1>}>
            <AboutUs />
          </Suspense>
        ),
      },
      {
        path: "take-input",
        element: <StringSender></StringSender>,
      },
      {
        path: "show-input",
        element: <PalindromeChecker></PalindromeChecker>,
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
