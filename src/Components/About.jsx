import React from "react";

export default function About() {
  return (
    <div className="w-full overflow-x-hidden bg-[#CDEA68] rounded-t-2xl text-black">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 md:px-16 lg:px-20 py-16">
        {/* Heading */}
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold leading-snug lg:mr-40">
          We craft category-defining presentations, brand identities, and
          digital experiences that{" "}
          <span className="border-b-4 border-black">drive funding, sales,</span>{" "}
          and{" "}
          <span className="border-b-4 border-black">market leadership.</span>
        </h1>

        {/* Content */}
        <div className="w-full flex flex-col lg:flex-row gap-10 pt-12 border-t border-[#58652e] mt-16">
          {/* Left Side */}
          <div className="lg:w-1/2 flex flex-col justify-center">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">
              How can we help:
            </h2>
            <button className="flex items-center gap-3 sm:gap-5 px-6 py-3 sm:px-8 sm:py-4 hover:cursor-pointer bg-zinc-950 text-white text-sm sm:text-base rounded-full mt-8 w-fit hover:bg-zinc-800 transition-all duration-300">
              Read more
              <div className="w-3 h-3 rounded-full bg-zinc-100"></div>
            </button>
          </div>

          {/* Right Side */}
          <div className="lg:w-1/2 rounded-3xl overflow-hidden shadow-xl h-[40vh] sm:h-[50vh] lg:h-[70vh]">
            <img
              src="https://images.pexels.com/photos/313691/pexels-photo-313691.jpeg"
              alt="About section visual"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
