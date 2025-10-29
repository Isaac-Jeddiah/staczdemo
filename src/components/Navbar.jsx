import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import logo from "../images/stacz1.png";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Lock scroll when sidebar is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  const closeSidebar = () => {
    setIsOpen(false);
  };

  const sidebarVariants = {
    hidden: { 
      x: "100%",
      opacity: 0
    },
    visible: { 
      x: 0,
      opacity: 1,
      transition: {
        type: "spring",
        damping: 25,
        stiffness: 200
      }
    },
    exit: { 
      x: "100%",
      opacity: 0,
      transition: {
        type: "spring",
        damping: 30,
        stiffness: 300
      }
    }
  };

  const overlayVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { duration: 0.3 }
    },
    exit: { 
      opacity: 0,
      transition: { duration: 0.3 }
    }
  };

  const linkVariants = {
    hidden: { x: 50, opacity: 0 },
    visible: (i) => ({
      x: 0,
      opacity: 1,
      transition: {
        delay: i * 0.1,
        duration: 0.5,
        ease: "easeOut"
      }
    })
  };

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Services", href: "#services" },
    { name: "Technology", href: "#technology" },
    { name: "Our Works", href: "#works" }
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="fixed top-0 left-0 w-full h-20 flex items-center justify-between px-6 md:px-12 bg-yellow-400 shadow-md z-50"
      >
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="h-full md:h-24 flex items-center"
        >
          <img
            src={logo}
            alt="stacZ"
            className="h-full w-auto object-cover"
          />
        </motion.div>

        {/* Desktop Nav Links + Button */}
        <div className="hidden md:flex items-center justify-end gap-6 md:gap-10 ml-auto">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="flex gap-6 text-lg font-medium"
          >
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="hover:text-gray-700 transition-colors">
                {link.name}
              </a>
            ))}
          </motion.div>

          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="ml-4 bg-black text-white px-5 py-2 rounded-full hover:bg-gray-800 text-sm font-semibold transition-colors"
          >
            Contact Us
          </motion.a>
        </div>

        {/* Mobile Burger Menu Button */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={toggleSidebar}
          className="md:hidden ml-auto bg-black text-white p-2 rounded-full hover:bg-gray-800 transition-colors"
          aria-label="Open menu"
        >
          <Menu size={24} />
        </motion.button>
      </motion.nav>

      {/* Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            variants={overlayVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-0 bg-black bg-opacity-50 z-[60]"
            onClick={closeSidebar}
          />
        )}
      </AnimatePresence>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            variants={sidebarVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed top-0 right-0 h-full w-80 bg-gradient-to-br from-white to-yellow-50 shadow-2xl z-[70] overflow-y-auto"
          >
            <div className="flex flex-col h-full p-8">
              {/* Sidebar Header with Logo and Close Button */}
              <div className="flex items-center justify-between mb-12">
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                  className="h-16 flex items-center"
                >
                  <img
                    src={logo}
                    alt="stacZ"
                    className="h-full w-auto object-cover"
                  />
                </motion.div>

                <motion.button
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={closeSidebar}
                  className="bg-yellow-400 text-black p-2 rounded-full hover:bg-yellow-500 transition-colors"
                  aria-label="Close menu"
                >
                  <X size={24} />
                </motion.button>
              </div>

              {/* Navigation Links */}
              <nav className="flex flex-col gap-6">
                {navLinks.map((link, i) => (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    custom={i}
                    variants={linkVariants}
                    initial="hidden"
                    animate="visible"
                    onClick={closeSidebar}
                    className="text-2xl font-semibold text-gray-800 hover:text-yellow-600 transition-colors border-b-2 border-transparent hover:border-yellow-400 pb-2"
                  >
                    {link.name}
                  </motion.a>
                ))}
              </nav>

              {/* Contact Button */}
              <motion.a
                href="#contact"
                custom={navLinks.length}
                variants={linkVariants}
                initial="hidden"
                animate="visible"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={closeSidebar}
                className="mt-auto bg-yellow-400 text-black px-8 py-4 rounded-full text-center font-bold text-lg hover:bg-yellow-500 transition-colors shadow-lg"
              >
                Contact Us
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;