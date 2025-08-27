import { motion } from "framer-motion";
import React from "react";
export default function Footer() {
  return (
    <footer className="bg-[#f5f5f5] text-black px-6 md:px-12 lg:px-20 pt-20 pb-10 font-sans">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
        {/* Left Title */}
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.4 }}
        >
          <h1 className="text-[60px] md:text-[90px] lg:text-[80px] leading-none font-extrabold tracking-tight">
            EYE-
            <br />
            OPENING
          </h1>
        </motion.div>

        {/* Right Title & Info */}
        <div className="md:col-span-2 flex flex-col gap-12">
          <motion.h1
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="text-[60px] md:text-[90px] lg:text-[100px] leading-none font-extrabold tracking-tight"
          >
            PRESENTATIONS
          </motion.h1>

          {/* Links Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 text-sm md:text-base">
            {/* Socials */}
            <motion.div
              initial={{ x: -20, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.7 }}
            >
              <p className="mb-2 font-semibold">S:</p>
              <ul className="space-y-1">
                <li>
                  <a href="#" className="underline">
                    Instagram
                  </a>
                </li>
                <li>
                  <a href="#" className="underline">
                    Behance
                  </a>
                </li>
                <li>
                  <a href="#" className="underline">
                    Facebook
                  </a>
                </li>
                <li>
                  <a href="#" className="underline">
                    Linkedin
                  </a>
                </li>
              </ul>
            </motion.div>

            {/* Locations */}
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.9 }}
            >
              <p className="mb-2 font-semibold">L:</p>
              <ul className="space-y-2">
                <li>
                  <p>202-1965 W 4th Ave</p>
                  <a
                    href="https://maps.app.goo.gl/mJdCnHvpxG8khxmi7"
                    className="underline"
                  >
                    Vancouver, Canada
                  </a>
                </li>
                <li className="pt-2">
                  <p>30 Chukarina St</p>
                  <a href="#" className="underline">
                    Lviv, Ukraine
                  </a>
                </li>
              </ul>
            </motion.div>

            {/* Menu */}
            <motion.div
              initial={{ x: 30, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              <p className="mb-2 font-semibold">M:</p>
              <ul className="space-y-1">
                <li>
                  <a href="#" className="underline">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#" className="underline">
                    Services
                  </a>
                </li>
                <li>
                  <a href="#" className="underline">
                    Our work
                  </a>
                </li>
                <li>
                  <a href="#" className="underline">
                    About us
                  </a>
                </li>
                <li>
                  <a href="#" className="underline">
                    Insights
                  </a>
                </li>
                <li>
                  <a href="#" className="underline">
                    Contact us
                  </a>
                </li>
              </ul>
            </motion.div>
          </div>

          {/* Email */}
          <motion.div
            initial={{ z: 30, opacity: 0 }}
            whileInView={{ z: 0, opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.9 }}
          >
            <p className="font-semibold">E:</p>
            <a href="mailto:hello@ochi.design" className="underline">
              hello@ochi.design
            </a>
          </motion.div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-500 mt-16 gap-4">
        <div className="font-bold text-black text-3xl">Ochi</div>
        <p>
          © ochi design 2025.
          <a href="#" className="underline">
            Legal Terms
          </a>
        </p>
        <p>Website by Rutul-Soni</p>
      </div>
    </footer>
  );
}
