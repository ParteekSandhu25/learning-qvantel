import React from "react";
import { Link, Outlet } from "react-router-dom";

export const Fashion = () => {
  return (
    <div className="min-h-[70vh] bg-gradient-to-br rounded-xl from-pink-100 via-purple-100 to-blue-100 flex flex-col items-center justify-center p-8">
      <h1 className="text-5xl font-bold text-gray-800 mb-8">Fashion Links</h1>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 w-full max-w-4xl">
        {/* Men's Fashion */}
        <Link
          to="/dashboard/fashion/men"
          className="block bg-white hover:bg-blue-100 text-center shadow-xl rounded-xl p-10 transition-all duration-300 hover:scale-105 text-2xl font-semibold text-blue-800"
        >
          Men&apos;s
        </Link>

        {/* Women's Fashion */}
        <Link
          to="/dashboard/fashion/women"
          className="block bg-white hover:bg-pink-100 text-center shadow-xl rounded-xl p-10 transition-all duration-300 hover:scale-105 text-2xl font-semibold text-pink-700"
        >
          Women&apos;s
        </Link>

        {/* Kids' Fashion */}
        <Link
          to="/dashboard/fashion/kid"
          className="block bg-white hover:bg-yellow-100 text-center shadow-xl rounded-xl p-10 transition-all duration-300 hover:scale-105 text-2xl font-semibold text-yellow-700"
        >
          Kids
        </Link>
      </div>
      <Outlet />
    </div>
  );
};
