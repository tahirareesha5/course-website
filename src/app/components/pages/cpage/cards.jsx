"use client";
import React from "react";

export default function Cards() {
  const cards = [
    { number: "01", title: "Introduction to UI/UX Design" },
    { number: "02", title: "User Research & Strategies" },
    { number: "03", title: "Wireframing Basics" },
    { number: "04", title: "Prototyping Techniques" },
    { number: "05", title: "Visual Design Essentials" },
  ];

  return (
    <div className="px-4 sm:px-6 md:px-12 pb-12 mt-4">
      {/* GRID → 2 cards in first row, 2 in second, 1 in last */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {cards.map((card, index) => (
          <div
            key={index}
            className="flex flex-col gap-4 bg-gray-100 p-6 sm:p-8 rounded-md w-full"
          >
            {/* NUMBER */}
            <p className="font-bold text-3xl sm:text-4xl ml-auto">{card.number}</p>

            {/* HEADING */}
            <p className="font-semibold text-lg sm:text-xl">{card.title}</p>

            {/* TEXT SECTION (3 lessons repeated) */}
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="flex flex-col sm:flex-row sm:justify-between border border-gray-200 rounded-md p-3 sm:p-4 gap-2 sm:gap-0"
              >
                {/* LEFT TEXT */}
                <div>
                  <p className="font-medium text-sm sm:text-base">
                    Understanding UI/UX Design Principles
                  </p>
                  <p className="text-gray-700 text-xs sm:text-sm">Lesson 0{item}</p>
                </div>

                {/* TIME BOX */}
                <div className="flex items-center gap-2 bg-white shadow-sm py-2 px-3 sm:py-2 sm:px-4 rounded-md mt-2 sm:mt-0">
                  <img src="clock.svg" alt="" className="w-3 h-3 sm:w-4 sm:h-4" />
                  <p className="text-gray-700 text-xs sm:text-sm">45 Minutes</p>
                </div>
              </div>
            ))}
          </div>
        ))}

      </div>
    </div>
  );
}
