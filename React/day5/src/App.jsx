import { useState } from "react";
// import reactLogo from "./assets/react.svg";
// import viteLogo from "/vite.svg";
import "./App.css";
// import { Route, Routes } from "react-router-dom";
// import UserList from "./components/userList";
// import TodoList from "./components/TodoList";
// import AxiosDemo from "./components/AxiosDemo";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      {/* <Routes> */}
      {/* <Route path="/" element={<UserList />} />
        <Route path="/todos" element={<TodoList />} />
        <Route path="/axios-demo" element={<AxiosDemo />} /> */}
      {/* </Routes> */}
    </div>
  );
}

export default App;
