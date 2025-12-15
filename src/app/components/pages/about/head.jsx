"use client";
import React from "react";

export default function Head() {
  return (
    <div className="px-4 sm:px-6 md:px-10 lg:px-12">
      {/* TEXT */}
      <div className="flex flex-col md:flex-row md:justify-between gap-6 md:gap-8 py-8 md:py-12">

        {/* Heading */}
        <p className="font-semibold text-xl sm:text-2xl md:text-2xl lg:text-3xl tracking-wide leading-snug md:leading-tight py-0 sm:py-0 md:py-4 lg:py-8">
          About Skillbridge
        </p>

        {/* Description */}
        <p className="text-gray-500 text-xs sm:text-sm md:text-base lg:text-base tracking-wide max-w-full md:max-w-lg md:text-left leading-relaxed">
         Welcome to our platform, where we are passionate about empowering individuals to master the world of design and development. We offer a wide range of online courses designed to equip learners with the skills and knowledge needed to succeed in the ever-evolving digital landscape.
        </p>

      </div>
    </div>
  );
}
