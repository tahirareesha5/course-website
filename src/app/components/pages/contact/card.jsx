"use client";
import React from "react";

export default function Card() {
  return (
    <div className="px-4 sm:px-6 md:px-10 lg:px-14 py-10">
      {/* MAIN WRAPPER */}
      <div className="flex flex-col lg:flex-row justify-between bg-gray-100 p-6 sm:p-10 lg:p-12 rounded-md gap-10">

        {/* LEFT SIDE FORM */}
        <div className="flex flex-col gap-5 flex-1">

          {/* First & Last Name */}
          <div className="flex flex-col sm:flex-row gap-5">
            <div className="flex flex-col gap-2 flex-1">
              <p className="font-semibold">First Name</p>
              <input
                type="text"
                placeholder="Enter First Name"
                className="bg-gray-50 rounded-md text-sm p-4 w-full border border-gray-200 text-gray-800"
              />
            </div>

            <div className="flex flex-col gap-2 flex-1">
              <p className="font-semibold">Last Name</p>
              <input
                type="text"
                placeholder="Enter Last Name"
                className="bg-gray-50 rounded-md text-sm p-4 w-full border border-gray-200 text-gray-800"
              />
            </div>
          </div>

          {/* Email & Phone */}
          <div className="flex flex-col sm:flex-row gap-5">
            <div className="flex flex-col gap-2 flex-1">
              <p className="font-semibold">Email</p>
              <input
                type="text"
                placeholder="Enter your Email"
                className="bg-gray-50 rounded-md text-sm p-4 w-full border border-gray-200 text-gray-800"
              />
            </div>

            <div className="flex flex-col gap-2 flex-1">
              <p className="font-semibold">Phone</p>
              <input
                type="text"
                placeholder="Enter Phone Number"
                className="bg-gray-50 rounded-md text-sm p-4 w-full border border-gray-200 text-gray-800"
              />
            </div>
          </div>

          {/* Subject */}
          <div className="flex flex-col gap-2">
            <p className="font-semibold">Subject</p>
            <input
              type="text"
              placeholder="Enter your Subject"
              className="bg-gray-50 rounded-md text-sm p-4 w-full border border-gray-200 text-gray-800"
            />
          </div>

          {/* Message */}
          <div className="flex flex-col gap-2">
            <p className="font-semibold">Message</p>
            <textarea
              placeholder="Enter your Message here..."
              className="bg-gray-50 rounded-md text-sm p-4 h-40 w-full border border-gray-200 text-gray-800"
            ></textarea>
          </div>

          {/* BUTTON */}
          <div className="flex justify-center mt-4 mb-4 sm:mt-6 sm:mb-6">
            <button
              className="
                bg-amber-500 
                text-white 
                rounded-md 
                text-xs px-4 py-2
                sm:text-sm sm:px-6 sm:py-3
                md:text-base md:px-8 md:py-3
              "
            >
              Send Your Message
            </button>
          </div>
        </div>

        {/* VERTICAL DIVIDER with equal margin */}
        <div className="hidden lg:block w-px bg-gray-300 mx-10 self-stretch"></div>

        {/* RIGHT SIDE CARDS (wider boxes only) */}
        <div className="flex flex-col gap-5 flex-1 items-center">

          {/* BOX 1 */}
          <div className="flex flex-col items-center gap-4 rounded-md border border-gray-200 bg-gray-50 w-full max-w-md p-6">
            <img src="con-1.svg" alt="" className="w-8" />
            <p className="text-gray-800">support@skillbridge.com</p>
          </div>

          {/* BOX 2 */}
          <div className="flex flex-col items-center gap-4 rounded-md border border-gray-200 bg-gray-50 w-full max-w-md p-6">
            <img src="con-1.svg" alt="" className="w-8" />
            <p className="text-gray-800">support@skillbridge.com</p>
          </div>

          {/* BOX 3 */}
          <div className="flex flex-col items-center gap-4 rounded-md border border-gray-200 bg-gray-50 w-full max-w-md p-6">
            <img src="con-1.svg" alt="" className="w-8" />
            <p className="text-gray-800">support@skillbridge.com</p>
          </div>

          {/* BOX 4 */}
          <div className="flex flex-col items-center gap-4 rounded-md border border-gray-200 bg-gray-50 w-full max-w-md p-6">
            <div className="flex gap-3">
              <img src="con-1.svg" alt="" className="w-8" />
              <img src="con-1.svg" alt="" className="w-8" />
              <img src="con-1.svg" alt="" className="w-8" />
            </div>
            <p className="text-gray-800">support@skillbridge.com</p>
          </div>
        </div>
      </div>
    </div>
  );
}
