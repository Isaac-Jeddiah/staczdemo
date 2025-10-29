import React from "react";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";

import work1 from "./images/ecommerce.png";
import work2 from "./images/structuralbeam.png";
import work3 from "./images/interior.png";
import girl from "./images/girl.png";

export default function PortfolioPage() {
  const works = [
    { img: work1, title: "E-commerce Website for a Retail Business" },
    { img: work2, title: "Structural Beam Layout for Buildings" },
    { img: work3, title: "Interior Design for Residential Space" },
  ];
  return (
    <div id="works" className="bg-[#f6f7e7] px-6 md:px-16 py-16 space-y-20">
      <section className="bg-[#f6f7e7] px-6 py-12 ">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-yellow-600 font-bold text-3xl mb-10 text-center"
        >
          Our Works
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-20">
          {works.map((work, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              viewport={{ once: true }}
              className="relative"
            >
              {/* Rotated Yellow Box */}
              <div className="absolute -bottom-4 -right-0 h-full aspect-[7/8] bg-yellow-400 rotate-3 z-0 rounded-2xl"></div>

              {/* Card Content */}
              <div className="  ml-5 mr-5 rounded-3xl shadow-lg overflow-hidden hover:shadow-xl transition relative z-10">
                <img
                  src={work.img}
                  alt={work.title}
                  className="w-full aspect-[7/8] object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-black/80 text-yellow-300 text-2xl font-semibold p-3">
                  {work.title}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
      {/* Customer Testimonials */}
      <section className="bg-[#f6f7e7] px-6 py-12">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-black font-bold text-4xl mb-8 leading-tight "
        >
          What's Our Customer
          <br />
          Says ?
        </motion.h2>

        {/* Testimonial Boxes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-end">
          {/* Left Box (Shorter) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-white rounded-xl shadow-md p-6 relative min-h-[260px] mb-0"
          >
            <div className="absolute -top-5 left-6 bg-yellow-400 w-10 h-10 flex items-center justify-center rounded-full shadow">
              <Quote className="text-black" />
            </div>
            <p className="mt-6 text-gray-600 italic">
              "We are very pleased with the website created for our company. The team was highly professional, responsive, and attentive to our requirements. The design is modern, user-friendly, and perfectly reflects our brand. Communication throughout the project was smooth, and all changes were implemented quickly. The delivery was on time, and the technical support after launch has been excellent."
            </p>
            <span className="block mt-4 font-semibold text-gray-800">
             Pons broilers
            </span>
          </motion.div>

          {/* Right Box (Taller) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="bg-white rounded-xl shadow-md p-6 relative min-h-[260px]"
          >
            <div className="absolute -top-5 left-6 bg-yellow-400 w-10 h-10 flex items-center justify-center rounded-full shadow">
              <Quote className="text-black" />
            </div>
            <p className="mt-6 text-gray-600 italic">
              “I’m really happy with the posters and design work done for my snacks shop. The quality was very good, and the designs matched exactly what I had in mind. They were quick to understand my ideas and turned them into something very creative. The work was delivered on time, and communication was always easy. Since I had such a good experience, I’m planning to give my website and future projects also to them with full confidence.”
            </p>
            <span className="block mt-4 font-semibold text-gray-800">
              தூத்துக்குடி தின்பண்டம்
            </span>
          </motion.div>
        </div>
      </section>

      {/* Call to Action */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="relative overflow-visible bg-yellow-400 rounded-2xl pt-4 px-4 pb-0 md:pt-6 md:px-12 md:pb-0 flex flex-col md:flex-row items-center justify-between shadow-lg"
      >
        {/* Text Block */}
        <div className="space-y-4 max-w-lg z-10">
          <h2
            className="text-4xl font-bold leading-snug"
            style={{ fontFamily: "Poppins, sans-serif" }}
          >
            Would you like to discuss your amazing idea with us?
          </h2>
          <p className="text-sm text-gray-800">
            Let’s work together and our best team will make it happen!
          </p>
          <div className="justify-center flex md:justify-start">
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-black text-white px-6 py-2 mt-2 rounded-full hover:bg-gray-800 transition"
            >
              Contact Us
            </motion.a>
          </div>
        </div>

        {/* Image Block */}
        <div className="relative w-full md:w-auto flex justify-center md:justify-end -mt-30 md:-mt-26 lg:-mt-20 z-0">
          <img
            src={girl}
            alt="Contact"
            className="h-60 md:h-80 lg:h-96 object-contain"
          />
        </div>
      </motion.section>
    </div>
  );
}
