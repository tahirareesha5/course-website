"use client";
import React from "react";

export default function CardsSection() {
  const Card = ({ icon, title, description }) => {
    return (
      <div className="bg-gray-100 shadow-sm rounded-md border border-gray-200 p-6 flex flex-col gap-3">
        {/* ICON */}
        <div className="w-10 h-10 flex items-center justify-center bg-amber-100 rounded-lg border border-amber-200">
          <img src={icon} alt="" className="w-6 h-6"/>
        </div>

        {/* TITLE */}
        <h3 className="font-semibold text-lg text-gray-900">{title}</h3>

        {/* DESCRIPTION */}
        <p className="text-gray-700 text-sm leading-relaxed">
          {description}
        </p>
      </div>
    );
  };

  const items = [
    {
      icon: "crown.svg",
      title: "Trusted by Thousands",
      description:
        "We have successfully served thousands of students, helping them unlock their potential and achieve their career goals.",
    },
    {
      icon: "ab-1.svg",
      title: "Award-Winning Courses",
      description:
        "Our courses have received recognition and accolades in the industry for their quality, depth of content, and effective teaching methodologies.",
    },
    {
      icon: "ab-2.svg",
      title: "Positive Student Feedback",
      description:
        "We take pride in the positive feedback we receive from our students, who appreciate the practicality and relevance of our course materials.",
    },
    {
      icon: "ab-3.svg",
      title: "Industry Partnerships",
      description:
        "We have established strong partnerships with industry leaders, enabling us to provide our students with access to the latest tools and technologies",
    },
  ];

  return (
    <div className="px-4 sm:px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-6 pb-16 mt-2 sm:mt-2 md:mt-2 lg:mt-6">
      {items.map((item, index) => (
        <Card
          key={index}
          icon={item.icon}
          title={item.title}
          description={item.description}
        />
      ))}
    </div>
  );
}
