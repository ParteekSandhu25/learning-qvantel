import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const TakeInput = () => {
  const [number, setNumber] = useState("");
  const [accountId, setAccountId] = useState("");
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center gap-x-16 justify-center bg-gradient-to-br from-blue-200 via-purple-200 to-pink-200 p-6">
      <div className="bg-white shadow-2xl rounded-2xl p-8 max-w-md w-full border border-gray-100">
        <h1 className="text-2xl font-bold text-center mb-6 text-gray-800">
          🔍 Search MSISDN
        </h1>
        <label
          htmlFor="msisdn"
          className="block text-sm font-medium text-gray-600 mb-2"
        >
          Enter your MSISDN:
        </label>
        <input
          id="msisdn"
          type="text"
          value={number}
          onChange={(e) => setNumber(e.target.value)}
          placeholder="e.g. 9876543210"
          className="w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition"
        />
        <button
          onClick={() => {
            if (number.trim()) {
              navigate("/get-info/" + number);
            }
          }}
          className="mt-6 w-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-semibold py-3 rounded-xl shadow-lg hover:from-indigo-600 hover:to-purple-600 transition-transform transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-indigo-300"
        >
          Search
        </button>
      </div>
      <div className="bg-white shadow-2xl rounded-2xl p-8 max-w-md w-full border border-gray-100">
        <h1 className="text-2xl font-bold text-center mb-6 text-gray-800">
          🔍 Search Products Details
        </h1>
        <label
          htmlFor="account-id"
          className="block text-sm font-medium text-gray-600 mb-2"
        >
          Enter your AccountId:
        </label>
        <input
          id="account-id"
          type="text"
          value={accountId}
          onChange={(e) => setAccountId(e.target.value)}
          placeholder="e.g. ``0FULPWXH00``"
          className="w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition"
        />
        <button
          onClick={() => {
            if (accountId.trim()) {
              navigate("/product-details/" + accountId);
            }
          }}
          className="mt-6 w-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-semibold py-3 rounded-xl shadow-lg hover:from-indigo-600 hover:to-purple-600 transition-transform transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-indigo-300"
        >
          Search
        </button>
      </div>
    </div>
  );
};

export default TakeInput;
