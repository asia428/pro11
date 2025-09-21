"use client";
import React from "react";
import Image from "next/image";

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-yellow-50 p-6 text-center">
      <h1 className="text-4xl font-bold text-yellow-900 mb-4">
        Welcome to City Library 📚
      </h1>

      <Image
        src="/library.jpg" // add library.jpg inside /public
        alt="Library"
        width={600}
        height={400}
        className="rounded-lg shadow-lg mb-6"
        priority
      />

      <p className="text-lg text-yellow-800 max-w-xl">
        A place to read, learn, and grow. Explore thousands of books and resources.
      </p>
    </div>
  );
};

export default Home;
