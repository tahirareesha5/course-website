"use client";

import Image from "next/image";
import Link from "next/link";

export default function Card() {
  return (
    <div className="w-full min-h-screen bg-white flex items-center justify-center py-10 px-4">
      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-10">

        {/* ---------- LEFT : TESTIMONIALS ---------- */}
        <div className="py-2 sm:py-2 md:py-12 lg:py-20">
          <h2 className="text-2xl font-semibold mb-1 text-gray-800">Students Testimonials</h2>
          <p className="text-gray-600 text-sm mb-6">
            Lorem ipsum dolor consectetur. Tempus tincidunt etiam eget
            elit id imperdiet et. Cras eu sit dignissim libero nibh at. Ac quam
            eget habitasse in velit fringilla feugiat senectus in.
          </p>

          <div className="bg-white">
            <p className="text-gray-700 text-sm bg-gray-100 py-8 px-6">
              The web design course provided a solid foundation for me. The
              instructors were knowledgeable and supportive, and the
              interactive learning environment was engaging. I highly recommend it!
            </p>

            <div className="flex items-center justify-between mt-0 border border-gray-200 bg-gray-50 px-4 py-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-300">
                  <Image
                    src="google.svg"
                    alt="student"
                    width={40}
                    height={40}
                  />
                </div>
                <span className="font-semibold text-gray-700">Sarah L</span>
              </div>

              <button className="text-sm font-semibold text-gray-600 bg-gray-200 py-3 px-6 rounded-md">
                Read More
              </button>
            </div>
          </div>

          {/* Arrows */}
          {/* <div className="flex gap-3 mt-4">
            <button className="p-2 border rounded-md bg-white shadow-sm hover:bg-gray-100">
              ←
            </button>
            <button className="p-2 border rounded-md bg-white shadow-sm hover:bg-gray-100">
              →
            </button>
          </div> */}
          <div className="flex gap-3 mt-10">
            <img src="left-arr.svg" alt="" className="bg-gray-100 p-2 px-4 rounded-md"/>
            <img src="rig-arr.svg" alt="" className="bg-gray-100 p-2 rounded-md"/>
          </div>
        </div>

        {/* ---------- RIGHT : SIGNUP FORM ---------- */}
        <div className="p-8 rounded-md shadow-md bg-gray-100">
         <div className="text-center">
           <h2 className="text-2xl font-semibold mb-2">Sign Up</h2>
          <p className="text-gray-600 text-sm mb-6">
            Create an account to unlock exclusive features.
          </p>

         </div>
          <form className="space-y-4">

            <div>
              <label className="block text-gray-700 text-md mb-1 font-semibold">
                Full Name
              </label>
              <input
                type="text"
                placeholder="Enter your Name"
                className="w-full p-2 rounded-lg outline-none bg-gray-50 border border-gray-200 text-sm focus:ring-gray-500"
              />
            </div>

            <div>
              <label className="block text-gray-700 text-md mb-1 font-semibold">
                Email
              </label>
              <input
                type="email"
                placeholder="Enter your Email"
                className="w-full p-2 rounded-lg outline-none bg-gray-50 border border-gray-200 text-sm"
              />
            </div>

            <div>
              <label className="block text-gray-700 text-md font-semibold mb-1">
                Password
              </label>
              <input
                type="password"
                placeholder="Enter your Password"
                className="w-full p-2 rounded-lg outline-none bg-gray-50 border border-gray-200 text-sm"
              />
            </div>

            <div className="flex items-center gap-2">
              <input type="checkbox" className="w-4 h-4" />
              <p className="text-sm text-gray-600">
                I agree with{" "}
                <Link className="underline" href="#">
                  Terms of Use
                </Link>{" "}
                and{" "}
                <Link className="underline" href="#">
                  Privacy Policy
                </Link>
              </p>
            </div>

            <button className="w-full bg-amber-500 text-white py-2 rounded-lg font-medium hover:bg-orange-600 transition">
              Sign Up
            </button>
          </form>

          <div className="mt-4">
            <button className="w-full bg-gray-50 py-3 rounded-lg flex items-center justify-center gap-2">
              <Image src="per.svg" alt="google" width={20} height={20} />
              Sign Up with Google
            </button>
          </div>

          <p className="text-md font-semibold text-gray-600 mt-4 text-center">
            Already have an account?
            <Link className="underline ml-1" href="#">
              Login →
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
