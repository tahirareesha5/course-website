"use client";
import React from "react";

// Single reusable card component
function Card({ img, duration, level, author, title, description }) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 flex flex-col gap-4 w-full sm:w-[48%]">
      <div>
        <img src={img} alt="" className="w-full h-auto" />
      </div>
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 sm:gap-0">
        <div className="flex gap-2 flex-wrap">
          <button className="border border-gray-200 py-1 px-3 sm:py-2 sm:px-4 rounded-md text-sm sm:text-base">{duration}</button>
          <button className="border border-gray-200 py-1 px-3 sm:py-2 sm:px-4 rounded-md text-sm sm:text-base">{level}</button>
        </div>
        <p className="font-semibold text-gray-800 text-sm sm:text-base sm:mt-0 mt-2">{author}</p>
      </div>
      <div>
        <p className="font-semibold text-gray-800 text-lg">{title}</p>
        <p className="text-gray-700 text-sm font-medium">{description}</p>
      </div>
      <div>
        <button className="bg-gray-100 w-full py-2 rounded-md text-sm font-semibold text-gray-800">Get it Now</button>
      </div>
    </div>
  );
}

// Main component with 6 cards in 3 rows
export default function CardcGrid() {
  const cardsData = [
    {
      img: "cou-1.svg",
      duration: "4 Weeks",
      level: "Beginner",
      author: "John Smith",
      title: "Web Design Fundamentals",
      description: "Learn the fundamentals of web design, including HTML, CSS, and responsive design principles. Develop the skills to create visually appealing and user-friendly websites."
    },
    {
      img: "cou-2.svg",
      duration: "6 Weeks",
      level: "Intermediate",
      author: "By Emily Johnson",
      title: "UI/UX Design",
      description: "Master the art of creating intuitive user interfaces (UI) and enhancing user experiences (UX). Learn design principles, wireframing, prototyping, and usability testing techniques."
    },
    {
      img: "cou-3.svg",
      duration: "8 Weeks",
      level: "Intermediate",
      author: "By David Brown",
      title: "Mobile App Development",
      description: "Dive into the world of mobile app development. Learn to build native iOS and Android applications using industry-leading frameworks like Swift and Kotlin.."
    },
    {
      img: "cou-4.svg",
      duration: "10 Weeks",
      level: "Beginner",
      author: "By Sarah Thompson",
      title: "Graphic Design for Beginners",
      description: "Discover the fundamentals of graphic design, including typography, color theory, layout design, and image manipulation techniques. Create visually stunning designs for print and digital media."
    },
    {
      img: "cou-5.svg",
      duration: "10 Weeks",
      level: "Intermediate",
      author: "By Michael Adams",
      title: "Front-End Web Development",
      description: "Become proficient in front-end web development. Learn HTML, CSS, JavaScript, and popular frameworks like Bootstrap and React. Build interactive and responsive websites."
    },
    {
      img: "cou-6.svg",
      duration: "6 Weeks",
      level: "Advanced",
      author: "By Jennifer Wilson",
      title: "Advanced JavaScript",
      description: "Take your JavaScript skills to the next level. Explore advanced concepts like closures, prototypes, asynchronous programming, and ES6 features. Build complex applications with confidence.."
    },
  ];

  return (
    <div className="px-4 sm:px-6 md:px-12 py-6 flex flex-col gap-4">
      {/* Loop through cards and create rows */}
      {Array.from({ length: Math.ceil(cardsData.length / 2) }).map((_, rowIndex) => (
        <div
          key={rowIndex}
          className="flex flex-col sm:flex-row sm:flex-wrap gap-4 md:gap-6"
        >
          {cardsData.slice(rowIndex * 2, rowIndex * 2 + 2).map((card, idx) => (
            <Card key={idx} {...card} />
          ))}
        </div>
      ))}
    </div>
  );
}
