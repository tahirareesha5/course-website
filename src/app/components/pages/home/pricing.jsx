"use client";
import React from "react";

export default function Pricing() {
  return (
    <div>
      {/* PRICING */}
      <div className="px-4 sm:px-6 md:px-12 sm:py-2 md:py-4 mt-4">
        <h1 className="font-semibold text-2xl mb-1">Our Pricing</h1>

        {/* MAIN WRAPPER */}
        <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">

          {/* TEXT SECTION */}
          <p className="text-sm text-gray-700 md:w-3/4">
            <span className="block">
              Lorem ipsum dolor sit amet consectetur. Tempus tincidunt etiam eget
              elit id imperdiet et. Cras eu sit dignissim lorem
            </span>
            <span className="block">
              nibh et. Ac cum eget habitasse in velit fringilla feugiat senectus in.
            </span>
          </p>

          {/* BUTTONS SECTION */}
          <div className="flex items-center gap-2 bg-gray-100 w-full sm:w-52 md:w-44 py-1.5 px-2 rounded-md">
            <button className="text-xs sm:text-sm bg-amber-500 text-white py-1.5 px-4 rounded-md w-1/2 md:w-auto text-center">
              Monthly
            </button>

            <p className="text-xs sm:text-sm w-1/2 md:w-auto text-center">Yearly</p>
          </div>
        </div>
      </div>
      {/* PRICING */}
    </div>
  );
}
