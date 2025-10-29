import React, { useState } from "react";
import { motion } from "framer-motion";

import softwareImg from "./images/ino1.jpg";
import dataImg from "./images/ino2.jpg";
import iotImg from "./images/ino4.jpg";
import cloudImg from "./images/ino3.jpg";
import uiuxImg from "./images/ino5.jpg";
import qaImg from "./images/ino6.jpg";
import archImg from "./images/ino7.png";
import civilImg from "./images/ino8.png";
import design from "./images/ino9.png";

const services = [
  { title: "Software Development", img: softwareImg, specs: ["Web Apps", "Mobile Apps", "Custom Solutions"] },
  { title: "Data Science & Analytics", img: dataImg, specs: ["Visualization", "Predictive Analysis", "Machine Learning"] },
  { title: "IoT & Embedded Systems", img: iotImg, specs: ["Smart Devices", "Sensors", "Monitoring"] },
  { title: "Cloud Computing", img: cloudImg, specs: ["AWS / Azure / GCP", "Scalable Apps", "Cloud Security"] },
  { title: "UI/UX Design", img: uiuxImg, specs: ["Wireframing", "Prototyping", "User Research"] },
  { title: "QA & Testing", img: qaImg, specs: ["Automation", "Manual Testing", "Performance Testing"] },
  { title: "Architecture", img: archImg, specs: ["3D Modelling", "Interior Design", "Sustainable Planning"] },
  { title: "Civil Works", img: civilImg, specs: ["Construction", "Project Management", "Structural Design"] },
  { title: "Graphic Design", img: design, specs: ["Brand Identity", "Illustrations", "Digital Graphics"] },
];

export default function Services() {
  const [selected, setSelected] = useState(null);

  return (
    <div
      id="services"
      className="bg-[#f6f7e7] py-16 px-6 md:px-20 scroll-mt-20"
    >
      <motion.h2
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.2 }}
        viewport={{ once: true }}
        className="text-3xl font-bold mb-10 text-center text-yellow-600"
      >
        Our Services
      </motion.h2>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, index) => (
          <div
            key={index}
            onClick={() => setSelected(selected === index ? null : index)}
            className="rounded-xl shadow-md hover:shadow-xl transition-shadow duration-200 overflow-hidden bg-white cursor-pointer relative"
          >
            <div className="relative aspect-[4/3]">
              <img
                src={service.img}
                alt={service.title}
                
                srcSet={`
                  ${service.img}?w=400 400w,
                  ${service.img}?w=800 800w,
                  ${service.img}?w=1200 1200w
                `}
                sizes="(max-width: 640px) 400px, (max-width: 1024px) 800px, 1200px"
                className="w-full h-full object-cover transition duration-300 ease-in-out blur-sm"
                onLoad={(e) => e.currentTarget.classList.remove("blur-sm")}
              />
              <div className="absolute bottom-0 w-full bg-black/80 text-yellow-400 text-center py-3 text-sm md:text-base">
                {service.title}
              </div>
            </div>

            {selected === index && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.15 }}
                className="absolute inset-0 bg-black/90 flex flex-col items-center justify-center text-white p-4"
              >
                <h4 className="text-lg font-bold mb-2">{service.title}</h4>
                <ul className="text-sm space-y-1 text-center">
                  {service.specs.map((s, i) => (
                    <li key={i}>• {s}</li>
                  ))}
                </ul>
              </motion.div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
