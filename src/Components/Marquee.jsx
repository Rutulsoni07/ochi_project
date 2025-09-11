import React from "react";
import { motion } from "framer-motion";
export default function Marquee() {
  return (
    <div
      data-scroll-section
      data-scroll-speed="1.2"
      className="w-full py-20 rounded-tl-3xl rounded-tr-3xl bg-[rgb(0,77,67,1)] relative z-10"
    >
      <div className="text border-t-2 border-b-2 flex  border-zinc-200 whitespace-nowrap overflow-hidden">
        <motion.h1
          className="ochi text-[17vw] leading-none  uppercase pt-10 text-white"
          animate={{ x: ["0%", "-100%"] }}
          transition={{
            ease: "linear",
            duration: 10,
            repeat: Infinity,
          }}
        >
          we are ochi
        </motion.h1>
        <motion.h1
          className="ochi text-[17vw] leading-none uppercase pt-10 text-white"
          animate={{ x: ["0%", "-100%"] }}
          transition={{
            ease: "linear",
            duration: 10,
            repeat: Infinity,
          }}
        >
          we are ochi
        </motion.h1>
      </div>
    </div>
  );
}
