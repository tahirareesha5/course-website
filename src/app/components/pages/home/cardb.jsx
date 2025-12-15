"use client";
import React from "react";

export default function Cardb({ number, title, desc }) {
  return (
    <div className="bg-gray-100 w-full sm:w-[48%] md:w-[32%] flex flex-col gap-4 px-4 sm:px-6 md:px-12 py-4 rounded-md">
      <p className="font-bold text-4xl text-right">{number}</p>

      <div>
        <p className="font-semibold text-base sm:text-lg leading-tight truncate">
          {title}
        </p>
        <p className="text-xs sm:text-sm text-gray-700 leading-snug mt-2">
          {desc}
        </p>
      </div>

      <div className="flex justify-end">
        <img
          src="arrow.svg"
          alt=""
          className="border border-gray-300 p-2 rounded-md"
        />
      </div>
    </div>
  );
}
