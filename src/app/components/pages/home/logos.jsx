"use client";
import React from "react";

export default function Logos() {
    return (
        <div>
            {/* LOGOS */}
            <div className="px-4 sm:px-6 md:px-12">
                <div className="flex bg-gray-100 dark:bg-gray-800 items-center py-6 px-4 sm:px-10 md:px-16 rounded-lg gap-6 flex-wrap sm:flex-nowrap justify-center sm:justify-between overflow-x-auto sm:overflow-visible whitespace-nowrap sm:whitespace-normal">
                    {/* Always visible logos */}
                    <img src="logo-1.svg" alt="" className="flex-shrink-0" />
                    <img src="logo-2.svg" alt="" className="flex-shrink-0" />
                    <img src="logo-3.svg" alt="" className="flex-shrink-0" />

                    {/* Hidden on phone, visible on tablet+ */}
                    <img src="logo-4.svg" alt="" className="hidden sm:inline-block" />
                    <img src="logo-5.svg" alt="" className="hidden sm:inline-block" />
                    <img src="logo-6.svg" alt="" className="hidden sm:inline-block" />
                    <img src="logo-7.svg" alt="" className="hidden sm:inline-block" />
                </div>
            </div>
        </div>
    );
}
