"use client";
import React from "react";

export default function Benefits() {
  return (
    <div>
      {/* BENEFITS */}
      <div className="px-4 sm:px-6 md:px-16 sm:py-2 md:py-4">
        <h1 className="font-semibold text-2xl mb-1">Benefits</h1>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <p className="text-sm text-gray-700 md:w-3/4">
            {/* First part: one line on laptop */}
            <span className="md:block">
              Lorem ipsum dolor sit amet consectetur. Tempus tincidunt etiam eget elit id imperdiet et. Cras eu sit dignissim lorem
            </span>
            {/* Second part: second line on laptop */}
            <span className="md:block">
              nibh et. Ac cum eget habitasse in velit fringilla feugiat senectus in.
            </span>
          </p>
          <button className="text-sm bg-gray-100 py-2 px-4 rounded-md w-full md:w-auto">
            View All
          </button>
        </div>
      </div>
      {/* BENEFITS */}
    </div>
  );
}
