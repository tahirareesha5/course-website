"use client";
import React from "react";

export default function HomeText() {
    return (
        <div>
            {/* HOME-TEXT */}
            <div className="flex flex-col items-center gap-2 py-8 px-2 sm:py-12 sm:px-6 md:py-16 md:px-8 lg:px-12">

                {/* FIRST - IMAGE + TEXT IN ONE LINE */}
                <div className="flex flex-row items-center gap-2 sm:gap-3 md:gap-4 bg-gray-100 w-max p-1 sm:p-2 md:p-3 rounded-md">
                    <img src="zig.svg" alt="" className="w-4 sm:w-5 md:w-8" />
                    <p className="text-sm sm:text-base md:text-3xl lg:text-4xl font-bold text-left">
                        <span className="text-amber-500">Unlock</span> Your Creative Potential
                    </p>
                </div>

                {/* SECOND - TWO LINES TEXT ON PHONE */}
                <div className="flex flex-col items-center text-center mt-2 sm:mt-3 md:mt-4">
                    <p className="text-sm sm:text-base md:text-xl lg:text-2xl font-semibold leading-snug">
                        with Online Design <br className="sm:hidden"/> and Development Courses.
                    </p>
                    <p className="font-medium text-xs sm:text-sm md:text-md lg:text-lg text-gray-900 mt-1 sm:mt-1 md:mt-2 leading-snug">
                        Learn from Industry Experts <br className="sm:hidden"/> and Enhance Your Skills.
                    </p>
                </div>

                {/* BUTTONS - IN ONE ROW */}
                <div className="flex flex-row gap-2 py-2 sm:py-2 md:py-3 mt-2 sm:mt-2 md:mt-4">
                    <button className="text-white bg-amber-500 px-2 py-1 sm:px-3 sm:py-1 md:px-4 md:py-2 rounded-md text-xs sm:text-sm md:text-base w-auto">
                        Explore Courses
                    </button>
                    <button className="text-xs sm:text-sm md:text-base bg-gray-100 px-2 py-1 sm:px-3 sm:py-1 md:px-4 md:py-2 rounded-md w-auto">
                        View Pricing
                    </button>
                </div>

            </div>
            {/* HOME-TEXT */}
        </div>
    );
}
