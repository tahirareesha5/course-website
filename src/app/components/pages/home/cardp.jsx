"use client";
import React from "react";

export default function PricingCards() {
  return (
    <div className="px-4 sm:px-6 md:px-12 mt-4">

      {/* 2 CARDS ROW */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* CARD 1 */}
        <div className="border border-gray-200 w-full max-w-xl h-auto rounded-lg flex flex-col items-center gap-6 py-8 mx-auto">

          {/* TITLE BUTTON */}
          <div className="w-full px-5">
            <button className="bg-amber-50 font-semibold text-gray-800 py-2 w-full border border-amber-100 rounded-md">
              Free Plan
            </button>
          </div>

          {/* PRICE */}
          <div className="flex items-center gap-1 py-4 justify-center">
            <p className="font-bold text-5xl">$0</p>
            <p className="text-md text-gray-800 font-medium mt-4">/month</p>
          </div>

          {/* FEATURES BOX */}
          <div className="bg-gray-50 w-full max-w-xl rounded-md px-5 py-4">
            <p className="font-semibold text-xl text-center py-4">
              Available Features
            </p>

            <div className="flex flex-col gap-4">
              <div className="flex gap-2 border border-gray-200 w-full px-3 py-3 rounded-md">
                <img src="tick.svg" alt="tick" />
                <p>Access to selected free courses.</p>
              </div>

              <div className="flex gap-2 border border-gray-200 w-full px-3 py-3 rounded-md">
                <img src="tick.svg" alt="tick" />
                <p>Basic community support.</p>
              </div>

              <div className="flex gap-2 border border-gray-200 w-full px-3 py-3 rounded-md">
                <img src="tick.svg" alt="tick" />
                <p>Limited course materials.</p>
              </div>
              <div className="flex gap-2 border border-gray-200 w-full px-3 py-3 rounded-md">
                <img src="tick.svg" alt="tick" />
                <p>No certification upon completion.</p>
              </div>
              <div className="flex gap-2 border border-gray-200 w-full px-3 py-3 rounded-md">
                <img src="tick.svg" alt="tick" />
                <p>Ad-supported platform.</p>
              </div>
              <div className="flex gap-2 border border-gray-200 w-full px-3 py-3 rounded-md">
                <img src="cross.svg" alt="tick" />
                <p>Access to exclusive Pro Plan community forums.</p>
              </div>
              <div className="flex gap-2 border border-gray-200 w-full px-3 py-3 rounded-md">
                <img src="cross.svg" alt="tick" />
                <p>Early access to new courses and updates.</p>
              </div>

              <div className="pt-2">
                <button className="bg-amber-500 py-3 w-full text-white text-sm rounded-md">
                  Get Started
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* CARD 2 */}
        <div className="border border-gray-200 w-full max-w-xl h-auto rounded-lg flex flex-col items-center gap-6 py-8 mx-auto">

          <div className="w-full px-5">
            <button className="bg-amber-50 font-semibold text-gray-800 py-2 w-full border border-amber-100 rounded-md">
              Pro Plan
            </button>
          </div>

          <div className="flex items-center gap-1 py-4 justify-center">
            <p className="font-bold text-5xl">$49</p>
            <p className="text-md text-gray-800 font-medium mt-4">/month</p>
          </div>

          <div className="bg-gray-50 w-full max-w-xl rounded-md px-5 py-4">
            <p className="font-semibold text-xl text-center py-4">
              Avaliable Features
            </p>

            <div className="flex flex-col gap-4">
              <div className="flex gap-2 border border-gray-200 w-full px-3 py-3 rounded-md">
                <img src="tick.svg" alt="tick" />
                <p>Unlimited access to all courses.</p>
              </div>

              <div className="flex gap-2 border border-gray-200 w-full px-3 py-3 rounded-md">
                <img src="tick.svg" alt="tick" />
                <p>Unlimited course materials and resources.</p>
              </div>

              <div className="flex gap-2 border border-gray-200 w-full px-3 py-3 rounded-md">
                <img src="tick.svg" alt="tick" />
                <p>Priority support from instructors.</p>
              </div>
                <div className="flex gap-2 border border-gray-200 w-full px-3 py-3 rounded-md">
                <img src="tick.svg" alt="tick" />
                <p>Course completion certificates.</p>
              </div>
                <div className="flex gap-2 border border-gray-200 w-full px-3 py-3 rounded-md">
                <img src="tick.svg" alt="tick" />
                <p>Ad-free experience.</p>
              </div>
                <div className="flex gap-2 border border-gray-200 w-full px-3 py-3 rounded-md">
                <img src="tick.svg" alt="tick" />
                <p>Access to exclusive Pro Plan community forums.</p>
              </div>
                <div className="flex gap-2 border border-gray-200 w-full px-3 py-3 rounded-md">
                <img src="tick.svg" alt="tick" />
                <p>Early access to new courses and updates.</p>
              </div>

              <div className="pt-2">
                <button className="bg-amber-500 py-3 w-full text-white text-sm rounded-md">
                  Get Started
                </button>
              </div>

            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
