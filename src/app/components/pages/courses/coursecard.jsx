"use client";
import React from "react";
import { useRouter } from "next/navigation";
export default function CourseCard({
  title = "",
  description = "",
  duration = "",
  level = "",
  instructor = "",
  images = [],
  curriculum = [],
}) {
  const router = useRouter();
  return (
    <div className="px-4 sm:px-6 md:px-10 lg:px-12 mb-8">
      <div className="bg-gray-100 p-4 sm:p-6 md:p-8 rounded-md">

        {/* TITLE & DESCRIPTION */}
        <div>
          <p className="font-semibold text-lg sm:text-xl">{title}</p>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between py-2 gap-3">
            <p className="text-xs sm:text-sm text-gray-700 leading-tight">{description}</p>
              <button
      onClick={() => router.push("/cpage")}
      className="bg-gray-100 py-2 text-xs sm:text-sm px-4 font-semibold border border-gray-300 rounded-md"
    >
      View Course
    </button>
          </div>
        </div>

        {/* IMAGES */}
        <div className="flex justify-between gap-2 py-2 sm:py-4 px-1">
          {images.map((img, idx) => (
            <div key={idx} className="w-1/3 flex justify-center">
              <img className="h-28 sm:h-40 md:h-72 object-contain" src={img} alt={`course-${idx}`} />
            </div>
          ))}
        </div>

        {/* BUTTONS */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between py-1 mb-4 gap-3">
          <div className="flex gap-2">
            <button className="bg-gray-50 border border-gray-200 py-2 px-3 text-xs sm:text-sm rounded-md text-gray-700 font-medium">
              {duration}
            </button>
            <button className="bg-gray-50 border border-gray-200 py-2 px-3 text-xs sm:text-sm rounded-md text-gray-700 font-medium">
              {level}
            </button>
          </div>
          <p className="font-semibold text-sm sm:text-base">{`By ${instructor}`}</p>
        </div>

        {/* CURRICULUM */}
        <div className="border border-gray-200 rounded-md">
          <p className="font-semibold border border-gray-200 p-4 text-sm sm:text-base">Curriculum</p>

          <div className="flex flex-col md:flex-row md:items-center md:justify-between border border-gray-200 p-4 gap-4">
            {curriculum.map((item, idx) => (
              <React.Fragment key={item.id}>
                <div className="flex flex-col gap-1">
                  <p className="font-bold text-xl sm:text-2xl md:text-4xl">{item.id}</p>
                  <p className="text-gray-800 font-medium text-xs sm:text-sm md:text-base leading-tight">{item.text}</p>
                </div>
                {idx !== curriculum.length - 1 && (
                  <>
                    {/* Horizontal HR for mobile */}
                    <div className="block md:hidden h-px bg-gray-300 w-full"></div>
                    {/* Vertical HR for desktop */}
                    <div className="hidden md:block w-px h-20 bg-gray-300"></div>
                  </>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
