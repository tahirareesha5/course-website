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
      icon: "ab-4.svg",
      title: "Provide Practical Skills",
      description:
        "We focus on delivering practical skills that are relevant to the current industry demands. Our courses are designed to equip learners with the knowledge and tools needed to excel in their chosen field.",
    },
    {
      icon: "ab-5.svg",
      title: "Foster Creative Problem-Solving",
      description:
        "We encourage creative thinking and problem-solving abilities, allowing our students to tackle real-world challenges with confidence and innovation.",
    },
    {
      icon: "ab-6.svg",
      title: "Promote Collaboration and Community",
      description:
        "We believe in the power of collaboration and peer learning. Our platform fosters a supportive and inclusive community where learners can connect, share insights, and grow together.",
    },
    {
      icon: "ab-7.svg",
      title: "Stay Ahead of the Curve",
      description:
        "The digital landscape is constantly evolving, and we strive to stay at the forefront of industry trends. We regularly update our course content to ensure our students receive the latest knowledge and skills.",
    },
  ];

  return (
    <div className="px-4 sm:px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-6 mt-2 sm:mt-2 md:mt-2 lg:mt-6">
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
