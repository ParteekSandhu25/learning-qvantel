import { useState } from "react";
import "./App.css";
import { Greetings } from "./Components/Greetings";
import IsAvailable from "./Components/IsAvailable";
import IsPlaindrome from "./Components/IsPlaindrome";
import ProfileCard from "./Components/ProfileCard";
import ParentComponent from "./Components/ParentComponent";
import UserEffectTesting from "./Components/Hooks/UserEffectTesting";
import FibonacciDisplay from "./Components/Hooks/FibonacciDisplay";
import { FibonacciProvider } from "./Components/Hooks/FibonacciContext";
import ColorChanger from "./Components/Hooks/ColorChanger";
import UseCallbackTesting from "./Components/Hooks/UseCallbackTesting";

function App() {
  const profile = {
    userName: "Parteek Sandhu",
    age: 21,
    email: "parteeksandhu.25@gmail.com",
    address: "Panipat, Haryana",
    // desc: "Hi, I'm a Full Stack Web Developer...",
  };
  const [flag, setFlag] = useState(true);

  return (
    <>
      {/* <Greetings />
      <IsAvailable flag={flag} />
      <button
        onClick={() => {
          setFlag(!flag);
        }}
      >
        {flag ? "mark absent" : "mark present"}
      </button> */}

      {/* <IsPlaindrome number={1234554321} str={"12345549321"} /> */}
      {/* <h1>Profile Highlights</h1>
      <ProfileCard profile={profile} />
      <ParentComponent /> */}

      {/* <UserEffectTesting /> */}

      <FibonacciProvider>
        <FibonacciDisplay />
      </FibonacciProvider>
      <hr />

      <ColorChanger />

      <hr></hr>

      <UseCallbackTesting />
    </>
  );
}

export default App;
