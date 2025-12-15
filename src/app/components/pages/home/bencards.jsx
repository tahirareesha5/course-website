"use client";
import React from "react";
import Cardb from "./cardb";

export default function BenCards() {
  return (
    <div className="px-4 sm:px-6 md:px-12 py-4">
      <div className="flex flex-wrap justify-between gap-4 md:gap-3 md:justify-center md:gap-y-6">
        <Cardb 
          number="01"
          title="Flexible Learning Schedule"
          desc="Fit your coursework around your existing commitments and obligations.."
        />

        <Cardb 
          number="02"
          title="Expert Professional Instructors"
          desc="Learn from industry experts who have hands-on experience in design and development.."
        />

        <Cardb 
          number="03"
          title="Diverse Course Offerings"
          desc="Explore a wide range of design and development courses covering various topics."
        />

        <Cardb 
          number="04"
          title="Updated Curriculum"
          desc="Access courses with up-to-date content reflecting the latest trends and industry practices."
        />

        <Cardb 
          number="05"
          title="Practical Projects Assignments"
          desc="Develop a portfolio showcasing your skills and abilities to potential employers."
        />

        <Cardb 
          number="06"
          title="Interactive Environment"
          desc="Collaborate with fellow learners, exchanging ideas and feedback to enhance your understanding."
        />
      </div>
    </div>
  );
}
