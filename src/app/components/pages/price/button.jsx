"use client";
import React from "react";

export default function Button() {
  return (
    <div className="flex justify-center items-center px-4 sm:px-6 md:px-12 py-0 sm:py-4 mb-4 sm:mb-4 md:mb-4 lg:mb-8">
      {/* BUTTONS SECTION */}
      <div className="flex items-center gap-2 bg-gray-100 py-2 sm:py-1.5 px-4 rounded-md">
        <button className="text-[10px] w-full text-center bg-amber-500 text-white py-2 lg:py-2 px-4 sm:py-2 sm:px-6 rounded-md sm:w-auto sm:text-xs md:text-sm">
          Monthly
        </button>

        <p className="text-[10px] sm:text-xs md:text-sm w-1/2 md:w-auto text-center">
          Yearly
        </p>
      </div>
    </div>
  );
}
