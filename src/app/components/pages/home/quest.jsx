"use client";
import React from "react";

export default function quest() {
  return (
    <div className="px-4 sm:px-6 md:px-12 mt-12 mb-12">

      {/* MAIN WRAPPER */}
      <div className="
        flex flex-col lg:flex-row justify-between 
        py-12 bg-gray-50 shadow-md rounded-lg 
        px-4 sm:px-8 md:px-16 shadow-gray-300 gap-10
      ">

        {/* LEFT SECTION */}
        <div className="flex flex-col gap-6 sm:gap-8 w-full lg:w-max">
          <div className="flex flex-col gap-1">
            <p className="font-bold text-2xl sm:text-3xl tracking-wide leading-snug">
              Frequently <br /> Asked Questions
            </p>
            <p className="text-xs sm:text-sm text-gray-800 tracking-wider leading-relaxed">
              Still you have any questions? Contact our <br /> 
              Team via support@skillbridge.com
            </p>
          </div>

          <button className="
            bg-gray-50 py-1 sm:py-2 
            w-28 sm:w-34 
            text-xs sm:text-sm font-medium 
            text-gray-900 border border-gray-200 rounded-md
          ">
            See All FAQ’s
          </button>
        </div>

        {/* RIGHT SECTION – ALL FAQ CARDS */}
        <div className="flex flex-col gap-4 w-full lg:w-auto">

          {/* CARD-1 — SAME AS ORIGINAL (ONLY RESPONSIVE) */}
          <div className="
            mt-4 border border-gray-300 rounded-md 
            p-4 sm:p-6 md:p-15 
            w-full lg:w-max
          ">
            <div className="flex justify-between items-center gap-4 sm:gap-6">
              <p className="font-semibold text-gray-800 text-sm sm:text-base md:text-lg">
                Can I enroll in multiple courses at once?
              </p>
              <img src="crs.svg" alt="" className="w-6 sm:w-7 md:w-8 shrink-0" />
            </div>

            {/* LINE */}
            <hr className="border-gray-300 my-3 sm:my-4 w-full" />

            <p className="text-xs sm:text-sm text-gray-700 tracking-tight leading-relaxed">
              Absolutely! You can enroll courses simultaneously and access them at your <br className="hidden md:block" />
              convenience.
            </p>

            {/* INNER BOX */}
            <div className="
              flex justify-between items-center 
              py-2 sm:py-4 gap-2 sm:gap-4 
              rounded-md px-3 sm:px-4 
              bg-gray-200 mt-3 sm:mt-4 
              w-full
            ">
              <p className="text-xs sm:text-sm md:text-base">
                Enrollment Process for Different Courses
              </p>
              <img src="ar.svg" alt="" className="w-6 sm:w-7 md:w-8 shrink-0" />
            </div>
          </div>

          {/* CARD-2 */}
          <div className="
            flex justify-between items-center 
            border border-gray-200 
            w-full lg:w-140 
            py-3 sm:py-4 px-4 sm:px-8 
            rounded-md
          ">
            <p className="font-semibold text-gray-800 w-[85%] text-sm sm:text-base leading-relaxed">
              What kind of support can I expect from instructors?
            </p>
            <img src="pluss.svg" alt="" className="w-6 sm:w-8 shrink-0" />
          </div>

          {/* CARD-3 */}
          <div className="
            flex justify-between items-center 
            border border-gray-200 
            w-full lg:w-140 
            py-3 sm:py-4 px-4 sm:px-8 
            rounded-md
          ">
            <p className="font-semibold text-gray-800 w-[85%] text-sm sm:text-base leading-relaxed">
              Are the courses self-paced or do they have specific start and end dates?
            </p>
            <img src="pluss.svg" alt="" className="w-6 sm:w-8 shrink-0" />
          </div>

          {/* CARD-4 */}
          <div className="
            flex justify-between items-center 
            border border-gray-200 
            w-full lg:w-140 
            py-3 sm:py-4 px-4 sm:px-8 
            rounded-md
          ">
            <p className="font-semibold text-gray-800 w-[85%] text-sm sm:text-base leading-relaxed">
              Are there any prerequisites for the courses?
            </p>
            <img src="pluss.svg" alt="" className="w-6 sm:w-8 shrink-0" />
          </div>

          {/* CARD-5 */}
          <div className="
            flex justify-between items-center 
            border border-gray-200 
            w-full lg:w-140 
            py-3 sm:py-4 px-4 sm:px-8 
            rounded-md
          ">
            <p className="font-semibold text-gray-800 w-[85%] text-sm sm:text-base leading-relaxed">
              Can I download the course materials for offline access?
            </p>
            <img src="pluss.svg" alt="" className="w-6 sm:w-8 shrink-0" />
          </div>

        </div>
      </div>
    </div>
  );
}
