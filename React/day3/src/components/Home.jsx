// import React from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { decrement, increment } from "../redux/counterSlice";
// import { login, logout } from "../redux/authSlice";

// const Home = () => {
//   const counter = useSelector((state) => state.counter.value);
//   const { message, status } = useSelector((state) => state.auth);
//   const dispatch = useDispatch();

//   return (
//     <div>
//       <h1>Home Page</h1>
//       <p>Welcome to our Home Page!</p>
//       <h2>Counter: {counter}</h2>
//       <div>
//         <button onClick={() => dispatch(increment())}>Increment</button>
//         <button onClick={() => dispatch(decrement())}>Decrement</button>
//       </div>
//       <div>
//         <h1>Login Status</h1>
//         <p>{status}</p>
//         {status === "User Logged in" && (
//           <button
//             onClick={() => {
//               dispatch(logout());
//             }}
//           >
//             Logout
//           </button>
//         )}
//         {status === "User Logged out" && (
//           <button
//             onClick={() => {
//               dispatch(login());
//             }}
//           >
//             Login
//           </button>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Home;

import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { decrement, increment } from "../redux/counterSlice";
import { login, logout } from "../redux/authSlice";
import { FaSignInAlt, FaSignOutAlt, FaPlus, FaMinus } from "react-icons/fa";

const Home = () => {
  const counter = useSelector((state) => state.counter.value);
  const { message, status } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-green-100 flex items-center justify-center p-6">
      <div className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-xl space-y-6">
        <h1 className="text-3xl font-bold text-center text-gray-800">
          🏠 Home Page
        </h1>
        <p className="text-center text-gray-600">Welcome to our Home Page!</p>

        <div className="text-center space-y-4">
          <h2 className="text-2xl font-semibold text-gray-700">
            Counter: {counter}
          </h2>
          <div className="flex justify-center gap-4">
            <button
              onClick={() => dispatch(increment())}
              className="flex items-center gap-2 px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-md transition-all"
            >
              <FaPlus /> Increment
            </button>
            <button
              onClick={() => dispatch(decrement())}
              className="flex items-center gap-2 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-full shadow-md transition-all"
            >
              <FaMinus /> Decrement
            </button>
          </div>
        </div>

        <div className="text-center pt-6 border-t border-gray-200">
          <h2 className="text-2xl font-semibold text-gray-700">
            🔐 Login Status
          </h2>
          <p className="text-lg mt-2 font-medium text-gray-600">{status}</p>

          {status === "User Logged in" ? (
            <button
              onClick={() => dispatch(logout())}
              className="mt-4 flex items-center justify-center gap-2 px-5 py-2 bg-yellow-500 hover:bg-yellow-600 text-white rounded-full shadow-md transition-all"
            >
              <FaSignOutAlt /> Logout
            </button>
          ) : (
            <button
              onClick={() => dispatch(login())}
              className="mt-4 flex items-center justify-center gap-2 px-5 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-full shadow-md transition-all"
            >
              <FaSignInAlt /> Login
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;
