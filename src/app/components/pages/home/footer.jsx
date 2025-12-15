"use client";
import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gray-100 px-4 sm:px-6 md:px-12 py-6">

      {/* FOOTER CONTENT */}
      <div className="flex flex-col md:flex-row md:justify-between gap-6 md:gap-12 md:items-start">

        {/* FIRST COLUMN */}
        <div className="flex flex-col gap-4 md:w-1/3">
          <img src="logo.svg" alt="Logo" className="w-10 md:w-12" />
          <div className="flex gap-2 items-center">
            <img src="icon-1.svg" alt="Email" className="w-5 h-5 md:w-6 md:h-6"/>
            <p className="text-sm md:text-base">hello@skillbridge.com</p>
          </div>
          <div className="flex gap-2 items-center">
            <img src="icon-2.svg" alt="Phone" className="w-5 h-5 md:w-6 md:h-6"/>
            <p className="text-sm md:text-base">+91 91813 23 2309</p>
          </div>
          <div className="flex gap-2 items-center">
            <img src="icon-3.svg" alt="Location" className="w-5 h-5 md:w-6 md:h-6"/>
            <p className="text-sm md:text-base">Somewhere in the World</p>
          </div>
        </div>

        {/* NAV & SOCIAL COLUMNS */}
        <div className="flex flex-col sm:flex-row md:flex-row gap-6 md:gap-12 md:w-2/3 justify-between">

          {/* NAV LINKS COLUMN 1 */}
          <div className="flex flex-col gap-1 text-gray-700 md:text-base">
            <a href="#" className="font-semibold text-lg md:text-lg">Home</a>
            <a href="#">Benefits</a>
            <a href="#">Our Courses</a>
            <a href="#">Our Testimonials</a>
            <a href="#">Our FAQ</a>
          </div>

          {/* NAV LINKS COLUMN 2 */}
          <div className="flex flex-col gap-1 text-gray-700 md:text-base">
            <a href="#" className="font-semibold text-lg md:text-lg">About Us</a>
            <a href="#">Company</a>
            <a href="#">Achievements</a>
            <a href="#">Our Goals</a>
          </div>

          {/* SOCIAL PROFILES COLUMN */}
          <div className="flex flex-col gap-2">
            <p className="font-semibold text-lg md:text-lg">Social Profiles</p>
            <div className="flex gap-4 md:gap-6">
              <img src="soc-1.svg" alt="Social 1" className="w-6 h-6 md:w-7 md:h-7"/>
              <img src="soc-2.svg" alt="Social 2" className="w-6 h-6 md:w-7 md:h-7"/>
              <img src="soc-3.svg" alt="Social 3" className="w-6 h-6 md:w-7 md:h-7"/>
            </div>
          </div>

        </div>
      </div>

      {/* HORIZONTAL LINE */}
      <hr className="border-gray-300 my-4" />

      {/* COPYRIGHT */}
      <p className="text-center text-gray-700 text-sm md:text-base mb-0">
        © 2023 Skillbridge. All rights reserved.
      </p>

    </footer>
  );
}
