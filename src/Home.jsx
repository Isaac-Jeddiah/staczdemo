import React from "react";
import { motion } from "framer-motion";
import img1 from "./images/image1.png";
import img2 from "./images/image2.png";
import img3 from "./images/image3.png";
import tree from "./images/tree.png";
import logo from "./images/stacz1.png";

import { Brain, Zap, Leaf, Target, Sun } from "lucide-react";
import Navbar from "./components/Navbar";

export default function Home() {
  return (
    <div
      className="font-sans min-h-screen bg-cover bg-center relative overflow-hidden"
      style={{ backgroundImage: `url(${tree})` }}
    >
      <div className="absolute inset-0 bg-white/40"></div>

      <div className="relative flex flex-col min-h-screen">
        {/* Navbar  */}
        <Navbar logo={logo} />
        <div className="h-20"></div>

        <section
          id="home"
          className="flex flex-col lg:flex-row justify-between items-center flex-grow px-6 md:px-12 lg:px-20 py-12 gap-12"
        >
          {/* Left Content - Desktop & Mobile */}
          <div className="flex-1 max-w-2xl w-full">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-black leading-tight"
            >
              From Ideas to <span className="text-green-700">Zenith</span> – Building the Future of Technology
            </motion.h1>

            {/* Yellow Rectangle */}
            <motion.div
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="w-64 h-3 bg-yellow-400 mt-6"
              style={{ originX: 0 }}
            ></motion.div>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="text-gray-800 mt-6 text-lg italic font-medium"
            >
              We transform your ideas into sustainable, impactful technology solutions
            </motion.p>
          </div>

          {/* Right Side - 3 Large Circles (Desktop Layout) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="hidden lg:block relative flex-1 max-w-xl h-96 w-full"
          >
            {/* Top Circle - Medium */}
            <motion.img
              src={img1}
              alt="tech-1"
              className="absolute top-0 left-8 w-48 h-48 object-cover rounded-full shadow-xl "
              whileHover={{ scale: 1.15, rotate: 3 }}
              transition={{ type: "spring", stiffness: 200 }}
            />

            {/* Right Circle - Large */}
            <motion.img
              src={img2}
              alt="tech-2"
              className="absolute top-0 right-0 w-60 h-60 object-cover rounded-full shadow-xl "
              whileHover={{ scale: 1.15, rotate: 3 }}
              transition={{ type: "spring", stiffness: 200 }}
            />

            {/* Bottom Circle - Medium-Small */}
            <motion.img
              src={img3}
              alt="tech-3"
              className="absolute bottom-0 left-20 w-40 h-40 object-cover rounded-full shadow-xl "
              whileHover={{ scale: 1.15, rotate: 3 }}
              transition={{ type: "spring", stiffness: 200 }}
            />
          </motion.div>
        </section>

        {/* Mobile - 3 Large Circles (Stacked Layout) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="lg:hidden flex justify-center gap-6 px-6 pb-8 flex-wrap"
        >
          <motion.img
            src={img1}
            alt="tech-1"
            className="w-32 h-32 md:w-40 md:h-40 object-cover rounded-full shadow-xl border-4 border-white"
            whileHover={{ scale: 1.15, rotate: 3 }}
            transition={{ type: "spring", stiffness: 200 }}
          />
          <motion.img
            src={img2}
            alt="tech-2"
            className="w-36 h-36 md:w-44 md:h-44 object-cover rounded-full shadow-xl border-4 border-white"
            whileHover={{ scale: 1.15, rotate: 3 }}
            transition={{ type: "spring", stiffness: 200 }}
          />
          <motion.img
            src={img3}
            alt="tech-3"
            className="w-32 h-32 md:w-40 md:h-40 object-cover rounded-full shadow-xl border-4 border-white"
            whileHover={{ scale: 1.15, rotate: 3 }}
            transition={{ type: "spring", stiffness: 200 }}
          />
        </motion.div>

        {/* Bottom Icons - Desktop Wave Layout */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.2 }
            }
          }}
          className="hidden lg:block relative w-full px-6 md:px-12 lg:px-20 pb-12"
        >
          <div className="relative h-40">
            {/* Icon 1 - Bottom Left */}
            <motion.div
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              className="absolute bottom-0 left-8 flex flex-col items-center"
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0 }
              }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 2, delay: 0 }}
                className="w-16 h-16 bg-yellow-400 rounded-full shadow-lg flex items-center justify-center"
              >
                <Leaf className="w-8 h-8 text-black" />
              </motion.div>
              <p className="mt-2 text-xs font-bold text-black">Sow Ideas</p>
            </motion.div>

            {/* Icon 2 - Middle Left */}
            <motion.div
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              className="absolute top-4 left-1/4 flex flex-col items-center"
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0 }
              }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 2, delay: 0.2 }}
                className="w-16 h-16 bg-yellow-400 rounded-full shadow-lg flex items-center justify-center"
              >
                <Brain className="w-8 h-8 text-black" />
              </motion.div>
              <p className="mt-2 text-xs font-bold text-black">Think Deeply</p>
            </motion.div>

            {/* Icon 3 - Center */}
            <motion.div
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex flex-col items-center"
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0 }
              }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 2, delay: 0.4 }}
                className="w-16 h-16 bg-yellow-400 rounded-full shadow-lg flex items-center justify-center"
              >
                <Zap className="w-8 h-8 text-black" />
              </motion.div>
              <p className="mt-2 text-xs font-bold text-black">Act Boldly</p>
            </motion.div>

            {/* Icon 4 - Bottom Right */}
            <motion.div
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              className="absolute bottom-0 right-1/4 flex flex-col items-center"
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0 }
              }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 2, delay: 0.6 }}
                className="w-16 h-16 bg-yellow-400 rounded-full shadow-lg flex items-center justify-center"
              >
                <Target className="w-8 h-8 text-black" />
              </motion.div>
              <p className="mt-2 text-xs font-bold text-black">Create Impact</p>
            </motion.div>

            {/* Icon 5 - Top Right */}
            <motion.div
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              className="absolute top-0 right-12 flex flex-col items-center"
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0 }
              }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 2, delay: 0.8 }}
                className="w-16 h-16 bg-yellow-400 rounded-full shadow-lg flex items-center justify-center"
              >
                <Sun className="w-8 h-8 text-black" />
              </motion.div>
              <p className="mt-2 text-xs font-bold text-black">Achieve Zenith</p>
            </motion.div>
          </div>
        </motion.div>

        {/* Mobile - Icons Grid Layout */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.2 }
            }
          }}
          className="lg:hidden grid grid-cols-3 gap-6 px-6 pb-12 justify-items-center"
        >
          {[
            { icon: Leaf, text: "Sow Ideas", delay: 0 },
            { icon: Brain, text: "Think Deeply", delay: 0.2 },
            { icon: Zap, text: "Act Boldly", delay: 0.4 },
            { icon: Target, text: "Create Impact", delay: 0.6 },
            { icon: Sun, text: "Achieve Zenith", delay: 0.8 },
          ].map((item, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              className="flex flex-col items-center"
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0 }
              }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 2, delay: item.delay }}
                className="w-14 h-14 bg-yellow-400 rounded-full shadow-lg flex items-center justify-center"
              >
                <item.icon className="w-7 h-7 text-black" />
              </motion.div>
              <p className="mt-2 text-xs font-bold text-black text-center">{item.text}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}