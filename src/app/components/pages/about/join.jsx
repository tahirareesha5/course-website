"use client";
import React from "react";

export default function Join() {
  return (
    <div className="px-4 sm:px-6 md:px-12 py-6 md:py-8 lg:py-16">
      <div className="bg-gray-100 p-10 rounded-xl flex flex-col md:flex-row items-start md:items-center justify-between">

        {/* LEFT TEXT */}
        <div className="max-w-2xl">
          <h2 className="text-2xl md:text-4xl font-bold text-gray-900 leading-tight tracking-wide">
            <span className="text-amber-500">Together</span>, let’s shape the future of digital innovation
          </h2>

          <p className="mt-3 text-gray-700 text-sm md:text-sm">
            Join us on this exciting learning journey and unlock your potential 
            in design and development.
          </p>
        </div>

        {/* BUTTON */}
        <button className="mt-6 md:mt-0 bg-amber-500 text-white text-sm px-6 py-3 rounded-lg shadow hover:bg-orange-600 transition">
          Join Now
        </button>
      </div>
    </div>
  );
}
