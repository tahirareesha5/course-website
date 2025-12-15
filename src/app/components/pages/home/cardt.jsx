"use client";
import React from "react";

// Single Testimonial Card component
function TestimonialCard({ text, img, name }) {
  return (
    <div className="flex flex-col gap-0 w-full sm:w-[48%]">
      {/* Card top content with top rounded corners */}
      <div className="bg-white rounded-t-lg px-6 py-8 border border-gray-200 shadow-md">
        <p className="text-gray-900 text-sm tracking-wide font-medium">{text}</p>
      </div>

      {/* Bottom section with bottom rounded corners */}
      <div className="flex gap-4 bg-gray-50 px-4 py-3 border border-gray-200 justify-between items-center rounded-b-lg">
        <div className="flex items-center gap-2">
          <img src={img} alt={name} className="w-10 h-10 rounded-full" />
          <p className="font-semibold text-gray-700">{name}</p>
        </div>
        <button className="text-sm bg-gray-100 border border-gray-200 px-4 py-2 rounded-md">
          Read Full Story
        </button>
      </div>
    </div>
  );
}

// Main component
export default function TestimonialGrid() {
  const testimonials = [
    {
      text: "The web design course provided a solid foundation for me. The instructors were knowledgeable and supportive, and the interactive learning environment was engaging. I highly recommend it!",
      img: "test-1.svg",
      name: "Sarah L"
    },
    {
      text: "The UI/UX design course exceeded my expectations. The instructor's expertise and practical assignments helped me improve my design skills. I feel more confident in my career now. Thank you!!",
      img: "test-2.svg",
      name: "Jasn M"
    },
    {
      text: "The mobile app development course was fantastic! The step-by-step tutorials and hands-on projects helped me grasp the concepts easily. I'm now building my own app. Great course!",
      img: "test-3.svg",
      name: "Emily R"
    },
    {
      text: "I enrolled in the graphic design course as a beginner, and it was the perfect starting point. The instructor's guidance and feedback improved my design abilities significantly. I'm grateful for this course!",
      img: "test-4.svg",
      name: "Michl K"
    },
  ];

  return (
    <div className="px-4 sm:px-6 md:px-12 py-2 flex flex-col gap-6">
      {Array.from({ length: Math.ceil(testimonials.length / 2) }).map((_, rowIndex) => (
        <div key={rowIndex} className="flex flex-col sm:flex-row gap-6">
          {testimonials
            .slice(rowIndex * 2, rowIndex * 2 + 2)
            .map((testimonial, idx) => (
              <TestimonialCard key={idx} {...testimonial} />
            ))}
        </div>
      ))}
    </div>
  );
}
