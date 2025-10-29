import React from "react";
import { motion } from "framer-motion";

// Import your logos here
import aws from "./images/aws.png";
import spring from "./images/spring.png";
import django from "./images/django.png";
import angular from "./images/angular.png";
import php from "./images/php.png";
import python from "./images/python.png";
import js from "./images/js.png";
import dotnet from "./images/dotnet.png";
import reactLogo from "./images/react.png";
import node from "./images/node.png";
import java from "./images/java.png";
import feather from "./images/feather.png";
import mongo from "./images/mongo.png";
import docker from "./images/docker.png";
import bluetooth from "./images/bluetooth.png";
import tensorflow from "./images/tensorflow.png";
import mysql from "./images/mysql.png";
import laravel from "./images/laravel.png";
import kotlin from "./images/kotlin.png";
import selenium from "./images/selenium.png";
import raspberry from "./images/raspberry.png";
import android from "./images/android.png";
import zend from "./images/zend.png";
import vue from "./images/vue.png";
import figma from "./images/figma.png";
import csharp from "./images/csharp.png";
import flutter from "./images/flutter.png";

const logos = [
  aws, spring, django, angular, php, python, js, dotnet, reactLogo, node,
  java, feather, mongo, docker, bluetooth, tensorflow, mysql, laravel,
  kotlin, selenium, raspberry, android, zend, vue, figma, csharp, flutter,
];


const logoPositions = [
  { top: '5%', left: '5%' },      // aws - top left
  { top: '3%', left: '18%' },     // spring 
  { top: '8%', left: '28%' },     // django
  { top: '5%', left: '42%' },     // angular
  { top: '3%', left: '58%' },     // php
  { top: '15%', left: '88%' },    // python 
  { top: '18%', left: '10%' },    // js
  { top: '20%', left: '35%' },    // dotnet
  { top: '20%', left: '52%' },    // react
  { top: '18%', left: '68%' },    // node
  { top: '20%', left: '80%' },    // java
  { top: '4%', left: '75%' },     // feather 
  
  { top: '35%', left: '3%' },     // mongo 
  { top: '45%', left: '10%' },    // docker 
  { top: '60%', left: '3%' },     // bluetooth
  { top: '55%', left: '18%' },    // tensorflow
  { top: '78%', left: '8%' },     // mysql
  { top: '72%', left: '22%' },    // laravel
  { top: '85%', left: '25%' },    // kotlin 
  { top: '80%', left: '40%' },    // selenium 
  
  { top: '55%', left: '68%' },    // raspberry 
  { top: '78%', left: '85%' },    // android
  { top: '85%', left: '48%' },    // zend 
  { top: '70%', left: '58%' },    // vue 
  { top: '82%', left: '68%' },    // figma 
  { top: '60%', left: '82%' },    // csharp
  { top: '45%', left: '88%' },    // flutter
];

export default function TechStack() {
  return (
    <div
      id="technology"
      className="bg-black text-white py-16 md:py-24 px-4 md:px-8 text-center overflow-hidden"
    >
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-2xl md:text-3xl font-bold mb-12 md:mb-16"
      >
        Our Technology Stack
      </motion.h2>

      {/* Container with relative positioning for logo placement */}
      <div className="relative w-full mx-auto" style={{ minHeight: '900px', maxWidth: '1400px' }}>
        {/* Logos positioned absolutely around the container */}
        {logos.map((logo, index) => (
          <motion.img
            key={index}
            src={logo}
            alt="tech logo"
            className="absolute w-10 h-10 sm:w-14 sm:h-14 md:w-20 md:h-20 lg:w-24 lg:h-24 object-contain -translate-x-1/2 -translate-y-1/2"
            style={{
              top: logoPositions[index].top,
              left: logoPositions[index].left,
            }}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            animate={{
              y: [0, -6, 6, 0],
              rotate: [0, 3, -3, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              repeatType: "loop",
              ease: "easeInOut",
              delay: index * 0.15,
            }}
            whileHover={{ scale: 1.3, rotate: 8 }}
            whileTap={{ scale: 0.9 }}
          />
        ))}

        {/* Centered text */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          viewport={{ once: true }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 px-6 py-4 bg-black bg-opacity-0 rounded-lg"
        >
          <p className="text-yellow-400 font-medium text-sm sm:text-base md:text-lg lg:text-xl">
            Our stack empowers us to deliver innovation
          </p>
          <p className="text-yellow-400 font-medium text-sm sm:text-base md:text-lg lg:text-xl">
            with speed, security, and efficiency.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
//new code
{/*
  import React from "react";
import { motion } from "framer-motion";

// Import your logos here
import aws from "./images/aws.png";
import spring from "./images/spring.png";
import django from "./images/django.png";
import angular from "./images/angular.png";
import php from "./images/php.png";
import python from "./images/python.png";
import js from "./images/js.png";
import dotnet from "./images/dotnet.png";
import reactLogo from "./images/react.png";
import node from "./images/node.png";
import java from "./images/java.png";
import feather from "./images/feather.png";
import mongo from "./images/mongo.png";
import docker from "./images/docker.png";
import bluetooth from "./images/bluetooth.png";
import tensorflow from "./images/tensorflow.png";
import mysql from "./images/mysql.png";
import laravel from "./images/laravel.png";
import kotlin from "./images/kotlin.png";
import selenium from "./images/selenium.png";
import raspberry from "./images/raspberry.png";
import android from "./images/android.png";
import zend from "./images/zend.png";
import vue from "./images/vue.png";
import figma from "./images/figma.png";
import csharp from "./images/csharp.png";
import flutter from "./images/flutter.png";

const logos = [
  aws, spring, django, angular, php, python, js, dotnet, reactLogo, node,
  java, feather, mongo, docker, bluetooth, tensorflow, mysql, laravel,
  kotlin, selenium, raspberry, android, zend, vue, figma, csharp, flutter,
];

// Container animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.2,
    },
  },
};

// Individual logo animation variants
const logoVariants = {
  hidden: {
    opacity: 0,
    scale: 0.3,
    y: 60,
    filter: "blur(10px)",
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      type: "spring",
      damping: 15,
      stiffness: 200,
      duration: 0.8,
    },
  },
};

// Floating animation variants
const floatingVariants = {
  floating: {
    y: [-8, 8, -8],
    rotate: [-2, 2, -2],
    transition: {
      duration: 6,
      repeat: Infinity,
      repeatType: "reverse",
      ease: "easeInOut",
    },
  },
};

export default function TechStack() {
  return (
    <div
      id="technology"
      className="bg-black text-white py-20 px-6 md:px-20 text-center relative overflow-hidden"
    >
      {/* Background gradient effect 
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900/20 via-transparent to-gray-900/20 pointer-events-none" />
      
      <motion.h2
        initial={{ opacity: 0, y: -30, filter: "blur(10px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ 
          duration: 1.2, 
          type: "spring", 
          damping: 20,
          stiffness: 100 
        }}
        viewport={{ once: true }}
        className="text-3xl md:text-4xl font-bold mb-16 relative z-1"
      >
        Our Technology Stack
      </motion.h2>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-8 md:gap-12 justify-items-center relative z-1"
      >
        {logos.map((logo, index) => (
          <motion.div
            key={index}
            variants={logoVariants}
            className="relative group cursor-pointer"
          >
            <motion.div
              variants={floatingVariants}
              animate="floating"
              style={{ 
                animationDelay: `${index * 0.2}s`,
              }}
              className="relative"
            >
              {/* Glow effect background *
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-pink-500/20 rounded-xl blur-xl opacity-0 group-hover:opacity-100"
                animate={{
                  scale: [1, 1.1, 1],
                  rotate: [0, 180, 360],
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "linear",
                }}
              />
              
              {/* Main logo container *
              <motion.div
                className="relative bg-gray-900/50 backdrop-blur-sm rounded-xl p-4 border border-gray-700/30"
                whileHover={{ 
                  scale: 1.25,
                  rotate: 5,
                  borderColor: "rgba(59, 130, 246, 0.5)",
                  boxShadow: "0 10px 30px rgba(59, 130, 246, 0.3)",
                }}
                whileTap={{ 
                  scale: 0.95,
                  rotate: -2,
                }}
                transition={{
                  type: "spring",
                  damping: 15,
                  stiffness: 300,
                }}
              >
                <motion.img
                  src={logo}
                  alt="tech logo"
                  className="w-12 h-12 md:w-16 md:h-16 object-contain filter drop-shadow-lg"
                  initial={{ filter: "grayscale(100%) brightness(0.8)" }}
                  whileInView={{ filter: "grayscale(0%) brightness(1)" }}
                  whileHover={{ 
                    filter: "grayscale(0%) brightness(1.2) contrast(1.1)",
                  }}
                  transition={{ 
                    duration: 0.6,
                    delay: index * 0.05,
                  }}
                />
              </motion.div>
            </motion.div>
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30, filter: "blur(5px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ 
          duration: 1, 
          delay: 1,
          type: "spring",
          damping: 20,
        }}
        viewport={{ once: true }}
        className="mt-16 relative z-10"
      >
        <motion.p
          className="text-yellow-400 font-medium text-lg md:text-xl leading-relaxed"
          animate={{
            textShadow: [
              "0 0 10px rgba(251, 191, 36, 0.3)",
              "0 0 20px rgba(251, 191, 36, 0.5)",
              "0 0 10px rgba(251, 191, 36, 0.3)",
            ],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          Our stack empowers us to deliver innovation <br />
          with speed, security, and efficiency.
        </motion.p>
        
        {/* Decorative line *
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: "100px" }}
          transition={{ duration: 1.5, delay: 1.5 }}
          className="h-0.5 bg-gradient-to-r from-transparent via-yellow-400 to-transparent mx-auto mt-8"
        />
      </motion.div>
    </div>
  );
}
  
  */}