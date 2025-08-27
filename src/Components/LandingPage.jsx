import { motion } from 'framer-motion';
import React from 'react'

export default function LandingPage() {
  return (
    <motion.div
      initial={{ y: -20, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.8, duration: 0.3 }}
      data-scroll
      data-scroll-security
      data-scroll-speed="-.3"
      className="w-full h-screen pt-1"
    >
      <div className="textstructure mt-52 px-20">
        {["We Create", "Eye Opening", "Presentations"].map((item, ind) => {
          return (
            <div key={ind} className="masker">
              <div className="w-fit flex overflow-hidden">
                {ind === 1 && (
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "9vw" }}
                    className=" tracking-tight w-[9vw] relative top-[1vw] h-[5.7vw] sm:hidden lg:block bg-red-400 "
                  ></motion.div>
                )}
                <h1 className="uppercase lg:text-7xl  font-extrabold text-black leading-none h-full  -mb-[1vw] py-[1vw]">
                  {item}
                </h1>
              </div>
            </div>
          );
        })}

        {/*  */}

        <div className="border-t-[1px]  border-black mt-32 flex justify-between items-center py-3 px-2">
          {[
            "For Public and Private Companies",
            "From the First pitch to IPO",
          ].map((items) => (
            <p className="text-md leading-none">{items}</p>
          ))}
            <div className="px-3 py-1  rounded-full border-[2px] cursor-pointer hover:text-white hover:bg-black ">
              Start the projects
            </div>
          
        </div>
      </div>
    </motion.div>
  );
}
