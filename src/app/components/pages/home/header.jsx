"use client";
import { useState } from "react";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
export default function Header() {
  const [open, setOpen] = useState(false);
    const pathname = usePathname();
  const isActive = (path) =>
    pathname === path ? "bg-gray-100 p-3 rounded-md" : "p-3";

    return (
        <div>
            {/* HEADER */}

            {/* FIRST ROW */}
            <div className="p-4 sm:p-6">
                <div className="bg-amber-500 rounded-md flex items-center justify-center gap-2 p-2 sm:p-3 whitespace-nowrap">

                    {/* ---- SMALL TEXT ONLY ON PHONE ---- */}
                    <p className="text-xs sm:text-sm md:text-md text-white">
                        Free Courses 🌟 Sale Ends Soon, Get It Now
                    </p>

                    <img src="right-arr.svg" alt="" className="w-3 sm:w-4" />
                </div>
            </div>

            {/* SECOND ROW */}
            <div className="px-4 sm:px-6 md:px-12 flex justify-between items-center">

                {/* LEFT SIDE */}
                <div className="flex items-center gap-4 sm:gap-6">

                    {/* LOGO */}
                    <img src="logo.svg" alt="" className="w-10 sm:w-12" />

                   

 <div className="hidden md:flex gap-4 items-center text-gray-900 font-medium">

      <Link href="/" className={`${isActive("/")} text-center`}>
        Home
      </Link>

      <Link href="/courses" className={isActive("/courses")}>
        Courses
      </Link>

      <Link href="/about" className={isActive("/about")}>
        About Us
      </Link>

      <Link href="/price" className={isActive("/price")}>
        Pricing
      </Link>

      <Link href="/contact" className={isActive("/contact")}>
        Contact
      </Link>

    </div>

                </div>

                {/* RIGHT SIDE */}
                <div className="flex items-center gap-4 sm:gap-6">

                  
{/* ---- SMALL SIGN UP ONLY ON PHONE ---- */}
<Link href="/signup" className="font-medium text-sm sm:text-md py-1 sm:py-2 block text-gray-900">
  Sign Up
</Link>

{/* ---- SMALL LOGIN BUTTON ONLY ON PHONE ---- */}
<Link
  href="/login"
  className="bg-amber-500 py-1 px-3 sm:py-2 sm:px-6 rounded-md text-white text-sm sm:text-md block text-center"
>
  Login
</Link>

                     <div className="md:hidden block relative">
      {/* TOGGLE BUTTON */}
      <button
        onClick={() => setOpen(!open)}
        className="focus:outline-none"
      >
        <img src="humburger.svg" alt="menu" className="w-7" />
      </button>

     {open && (
  <div
    className="absolute right-0 mt-3 bg-white shadow-xl rounded-xl p-4 w-48 z-50 
               border border-gray-100 flex flex-col space-y-1 animate-slideDown"
  >

    {/* HOME */}
    <Link
      href="/"
      onClick={() => setOpen(false)}
      className="block py-2 rounded-lg text-gray-700 
                 hover:bg-gray-100 hover:text-black transition text-center"
    >
      Home
    </Link>
    <div className="h-px bg-gray-200 my-1"></div>

    {/* COURSES */}
    <Link
      href="/courses"
      onClick={() => setOpen(false)}
      className="block py-2 rounded-lg text-gray-700 
                 hover:bg-gray-100 hover:text-black transition text-center"
    >
      Courses
    </Link>
    <div className="h-px bg-gray-200 my-1"></div>

    {/* ABOUT */}
    <Link
      href="/about"
      onClick={() => setOpen(false)}
      className="block py-2 rounded-lg text-gray-700 
                 hover:bg-gray-100 hover:text-black transition text-center"
    >
      About Us
    </Link>
    <div className="h-px bg-gray-200 my-1"></div>

    {/* PRICING */}
    <Link
      href="/pricing"
      onClick={() => setOpen(false)}
      className="block py-2 rounded-lg text-gray-700 
                 hover:bg-gray-100 hover:text-black transition text-center"
    >
      Pricing
    </Link>
    <div className="h-px bg-gray-200 my-1"></div>

    {/* CONTACT */}
    <Link
      href="/contact"
      onClick={() => setOpen(false)}
      className="block py-2 rounded-lg text-gray-700 
                 hover:bg-gray-100 hover:text-black transition text-center"
    >
      Contact
    </Link>

  </div>
)}

    </div>
                </div>
            </div>
        </div>
    );
}
