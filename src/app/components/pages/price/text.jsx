"use client";
import React from "react";

export default function Text() {
  return (
    <div className="px-4 sm:px-6 md:px-10 lg:px-12">
      {/* TEXT */}
      <div className="flex flex-col md:flex-row md:justify-between gap-6 md:gap-8 py-8 md:py-12">

        {/* Heading */}
        <p className="font-semibold text-xl sm:text-2xl md:text-2xl lg:text-3xl tracking-wide leading-snug md:leading-tight py-0 sm:py-0 md:py-8 lg:py-12">
         Our Pricings
        </p>

        {/* Description */}
        <p className="leading-tight text-gray-500 text-xs sm:text-sm md:text-base lg:text-base tracking-wide max-w-full md:max-w-lg md:text-left">
          Welcome to SkillBridge's Pricing Plan page, where we offer two comprehensive options to cater to your needs: Free and Pro. We believe in providing flexible and affordable pricing options for our services. Whether you're an individual looking to enhance your skills or a business seeking professional development solutions, we have a plan that suits you. Explore our pricing options below and choose the one that best fits your requirements.
        </p>
      </div>

    </div>
  );
}
