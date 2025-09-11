import { motion } from "framer-motion";
import React from "react";

export default function LandingPage() {
  return (
    <motion.div
      initial={{ y: -20, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.8, duration: 0.3 }}
      data-scroll
      data-scroll-security
      data-scroll-speed="-0.3"
      className="w-full min-h-screen pt-4"
    >
      {/* Text section */}
      <div className="textstructure mt-20 sm:mt-28 md:mt-40 px-6 sm:px-12 md:px-20">
        {["We Create", "Eye Opening", "Presentations"].map((item, ind) => (
          <div key={ind} className="masker">
            <div className="w-fit flex overflow-hidden items-center">
              {/* Highlight block for second line */}
              {ind === 1 && (
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "6rem" }} // responsive width instead of vw
                  className="hidden md:block bg-red-400 h-8 sm:h-12 md:h-16 lg:h-20 mr-2"
                />
              )}
              <h1
                className="
                  uppercase font-extrabold text-black leading-none
                  text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl
                  py-2 sm:py-3
                "
              >
                {item}
              </h1>
            </div>
          </div>
        ))}

        {/* Bottom info + button */}
        <div className="border-t border-black mt-16 sm:mt-24 md:mt-32 flex flex-col md:flex-row md:justify-between md:items-center gap-4 sm:gap-6 py-3 px-2">
          <div className="flex flex-col sm:flex-row sm:gap-6">
            {[
              "For Public and Private Companies",
              "From the First pitch to IPO",
            ].map((items, i) => (
              <p
                key={i}
                className="text-sm sm:text-base md:text-lg leading-snug"
              >
                {items}
              </p>
            ))}
          </div>

          <div className="px-4 py-2 rounded-full border-2 text-sm sm:text-base md:text-lg cursor-pointer transition-all duration-300 hover:text-white hover:bg-black self-start md:self-auto">
            Start the project
          </div>
        </div>
      </div>
    </motion.div>
  );
}
