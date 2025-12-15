import React from "react";
import Header from "../components/pages/home/header";
import Text from "../components/pages/courses/text";
import CourseCard from "../components/pages/courses/coursecard";
import Footer from "../components/pages/home/footer";
export default function CoursesPage() {
  const courses = [
    {
      title: "Web Design Fundamentals",
      description: "Learn HTML, CSS, and responsive design principles. Build user-friendly websites.",
      duration: "4 Weeks",
      level: "Beginner",
      instructor: "John Smith",
      images: ["cour-1.svg", "cour-2.svg", "cour-3.svg"],
      curriculum: [
        { id: "01", text: "Introduction to HTML" },
        { id: "02", text: "Styling with CSS" },
        { id: "03", text: "Responsive Design" },
        { id: "04", text: "Design Principles" },
        { id: "05", text: "Building a Basic Website" },
      ],
    },
    {
      title: "Advanced JavaScript",
      description: "Master JavaScript concepts and modern frameworks for web development.",
      duration: "6 Weeks",
      level: "Intermediate",
      instructor: "Jane Doe",
      images: ["cour-4.svg", "cour-5.svg", "cour-6.svg"],
      curriculum: [
        { id: "01", text: "Variables & Data Types" },
        { id: "02", text: "Functions & Scope" },
        { id: "03", text: "DOM Manipulation" },
        { id: "04", text: "ES6 & Beyond" },
        { id: "05", text: "Project: Dynamic Website" },
      ],
    },
    {
      title: "React for Beginners",
      description: "Learn React basics, components, state management, and hooks.",
      duration: "5 Weeks",
      level: "Beginner",
      instructor: "Alice Brown",
      images: ["cour-1.svg", "cour-2.svg", "cour-3.svg"],
      curriculum: [
        { id: "01", text: "JSX & Components" },
        { id: "02", text: "State & Props" },
        { id: "03", text: "Event Handling" },
        { id: "04", text: "Hooks Introduction" },
        { id: "05", text: "Mini Project" },
      ],
    },
    {
      title: "Fullstack Development",
      description: "Combine frontend and backend skills to build fullstack applications.",
      duration: "8 Weeks",
      level: "Advanced",
      instructor: "Bob Martin",
      images: ["cour-15.svg", "cour-4.svg", "cour-12.svg"],
      curriculum: [
        { id: "01", text: "Frontend Basics" },
        { id: "02", text: "Backend Basics" },
        { id: "03", text: "Databases" },
        { id: "04", text: "API Integration" },
        { id: "05", text: "Final Project" },
      ],
    },
    {
      title: "UI/UX Design",
      description: "Design stunning interfaces and enhance user experiences effectively.",
      duration: "4 Weeks",
      level: "Beginner",
      instructor: "Charlie Lee",
      images: ["cour-13.svg", "cour-14.svg", "cour-15.svg"],
      curriculum: [
        { id: "01", text: "Design Principles" },
        { id: "02", text: "Wireframing" },
        { id: "03", text: "Prototyping" },
        { id: "04", text: "Usability Testing" },
        { id: "05", text: "Final Project" },
      ],
    },
  ];

  return (
    <div>
      <Header />
      <Text />
      {courses.map((course, idx) => (
        <CourseCard key={idx} {...course} />
      ))}
      <Footer />
    </div>
  );
}
