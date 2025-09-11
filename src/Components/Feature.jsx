import { motion } from "framer-motion";
import React from "react";

export default function Feature() {
  const projects = [
    {
      title: "SALIENCE",
      img: "https://ochi.design/wp-content/uploads/2025/02/Salience_Website_cover-1326x1101.png",
    },
    {
      title: "EXPERIENCE",
      img: "https://ochi.design/wp-content/uploads/2025/08/Med_Website_0.png",
    },
    {
      title: "AH2",
      img: "https://ochi.design/wp-content/uploads/2024/08/Frame-481692-1-1326x1101.png",
    },
    {
      title: "VISE",
      img: "https://ochi.design/wp-content/uploads/2025/02/Vise_Front-1-1326x1101.png",
    },
    {
      title: "SOFT START",
      img: "https://ochi.design/wp-content/uploads/2022/06/Frame-3898-1-1326x1101.jpg",
    },
    {
      title: "FYDE",
      img: "https://ochi.design/wp-content/uploads/2025/02/Fyde_Front-1-1326x1101.png",
    },
    {
      title: "TRAWA",
      img: "https://ochi.design/wp-content/uploads/2023/08/Frame-3875-1326x1101.jpg",
    },
    {
      title: "ALL THINGS GO",
      img: "https://ochi.design/wp-content/uploads/2025/02/ATG_Website_1-1326x1101.png",
    },
    {
      title: "SPACESHIP",
      img: "https://ochi.design/wp-content/uploads/2024/08/CS_Website_1-1326x1101.png",
    },
    {
      title: "PRIMUM BLENDS",
      img: "https://ochi.design/wp-content/uploads/2022/12/PB-Front-4-1326x1101.png",
    },
  ];

  return (
    <div
      className="w-full py-20 overflow-x-hidden"
   
    >
      {/* Heading */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.4 }}
        className="w-full px-6 sm:px-10 md:px-20 border-b-[2px] pb-5 border-b-zinc-700"
      >
        <h1 className="text-4xl sm:text-5xl font-bold">Featured projects</h1>
      </motion.div>

      {/* Grid: 1 column on small, 2 columns on md+ -> this creates 3 rows for 6 items */}
      <motion.div
        initial={{ y: -30, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.7, duration: 0.6 }}
        className="px-6 sm:px-10 md:px-20"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-16 cursor-pointer">
          {projects.map((project, i) => (
            <div
              key={i}
              className="cardcontainer relative w-full h-[70vh] md:h-[80vh] rounded-xl group overflow-hidden"
            >
              {/* Staggered letters (centered) */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex gap-2 text-[#cdea68] z-10 text-5xl md:text-6xl lg:text-7xl font-bold pointer-events-none">
                {project.title.split("").map((letter, index) => (
                  <span
                    key={index}
                    className="inline-block opacity-0 translate-y-6 transition-all duration-450 ease-out group-hover:opacity-100 group-hover:translate-y-0"
                    style={{ transitionDelay: `${index * 60}ms` }}
                  >
                    {letter}
                  </span>
                ))}
              </div>

              {/* Image */}
              <motion.div
                initial={{ y: -20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.4 }}
                className="card w-full h-full"
              >
                <img
                  src={project.img}
                  alt={project.title}
                  className="w-full h-full object-cover rounded-xl transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </motion.div>
            </div>
          ))}
        </div>

        {/* Buttons / Filters */}
        <div className="buttons flex flex-wrap gap-3 mt-6">
          <button className="px-4 py-2 rounded-full border cursor-pointer hover:bg-black hover:text-white transition">
            BRAND IDENTITY
          </button>
          <button className="px-4 py-2 rounded-full border cursor-pointer hover:bg-black hover:text-white transition">
            PITCH DECK
          </button>
          <button className="px-4 py-2 rounded-full border cursor-pointer hover:bg-black hover:text-white transition">
            DIGITAL
          </button>
          <button className="px-4 py-2 rounded-full border cursor-pointer hover:bg-black hover:text-white transition">
            PACKAGING
          </button>
        </div>
      </motion.div>
    </div>
  );
}

