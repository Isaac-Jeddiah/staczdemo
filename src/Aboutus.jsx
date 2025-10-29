import React from "react";
import { motion } from "framer-motion";
import aboutImg from "./images/team.png";
import laptopImg from "./images/laptop.png";
import { Heart } from "lucide-react";

export default function AboutUs() {
  return (
    <section className="overflow-grow bg-[#f6f7e7] py-16 px-6 mt-20 md:px-20 flex flex-col items-center justify-center min-h-screen">
      <div className="bg-[#f6f7e7] max-w-6xl mx-auto grid md:grid-cols-2 gap-8 lg:gap-12 items-center">
        {/* Image Section */}
        {/* Yellow background blob */}
        <div className="relative" >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, rotate: 12 }}
            whileInView={{ opacity: 1, scale: 1 }}
            whileHover={{ rotate: 0 }}
            className="bg-yellow-400 ml-5 rounded-[2rem] w-full h-full absolute -top-12 -left-7 -z-10 sm:-top-10 sm:-left-0 md:-top-14 md:-left-8 lg:-top-16 lg:-left-10"
            style={{ zIndex: 2 }}
          ></motion.div>
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <motion.img
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              viewport={{ once: true }}
              src={aboutImg}
              alt="About Team"
              className="rounded-2xl shadow-xl w-full h-auto relative z-10"
            />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center md:text-left"
        >
          <motion.h3
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-yellow-500 font-semibold mb-2 text-lg tracking-wide uppercase"
          >
            About StacZ
          </motion.h3>

          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4 leading-snug"
          >
            Empowering your{" "}
            <span className="bg-gradient-to-r from-yellow-500 to-orange-400 bg-clip-text text-transparent">
              Digital Evolution
            </span>{" "}
            with us
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="text-gray-600 leading-relaxed text-base md:text-lg"
          >
            At <span className="text-yellow-500 font-semibold">StacZ</span>, we
            transform innovative ideas into impactful technology solutions. We
            specialize in{" "}
            <span className="text-yellow-500">Software Development</span>,{" "}
            <span className="text-yellow-500">Data Science</span>, and{" "}
            <span className="text-yellow-500">Futuristic Technologies</span>. We
            combine technical expertise with creativity to drive growth and
            innovation. At StacZ, we help you sow ideas and achieve your zenith.
          </motion.p>
        </motion.div>
      </div>

      <div className="flex justify-center mt-16 relative">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="flex justify-center mt-16">
            <div className="relative min-h-screen rounded-2xl bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 overflow-hidden py-20">
              {/* Animated background particles */}
              <div className="absolute inset-0 opacity-100">
                <motion.div
                  className="absolute top-20 left-10"
                  animate={{ y: [0, -30, 0], opacity: [0.3, 0.6, 0.3] }}
                  transition={{ duration: 8, repeat: Infinity }}
                >
                  <svg
                    className="w-12 h-12 text-blue-400"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M10 3.5a1.5 1.5 0 013 0V4a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-.5a1.5 1.5 0 000 3h.5a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-.5a1.5 1.5 0 00-3 0v.5a1 1 0 01-1 1H6a1 1 0 01-1-1v-3a1 1 0 00-1-1h-.5a1.5 1.5 0 010-3H4a1 1 0 001-1V6a1 1 0 011-1h3a1 1 0 001-1v-.5z" />
                  </svg>
                </motion.div>
                <motion.div
                  className="absolute bottom-32 left-1/4"
                  animate={{ y: [0, -25, 0], opacity: [0.3, 0.7, 0.3] }}
                  transition={{ duration: 7, repeat: Infinity }}
                >
                  <svg
                    className="w-14 h-14 text-cyan-400"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z"
                      clipRule="evenodd"
                    />
                  </svg>
                </motion.div>

                <motion.div
                  className="absolute top-1/2 left-1/3"
                  animate={{ y: [0, 35, 0], opacity: [0.2, 0.6, 0.2] }}
                  transition={{ duration: 9, repeat: Infinity }}
                >
                  <svg
                    className="w-10 h-10 text-blue-300"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M10 3.5a1.5 1.5 0 013 0V4a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-.5a1.5 1.5 0 000 3h.5a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-.5a1.5 1.5 0 00-3 0v.5a1 1 0 01-1 1H6a1 1 0 01-1-1v-3a1 1 0 00-1-1h-.5a1.5 1.5 0 010-3H4a1 1 0 001-1V6a1 1 0 011-1h3a1 1 0 001-1v-.5z" />
                  </svg>
                </motion.div>

                <motion.div
                  className="absolute top-10 left-1/3"
                  animate={{ y: [0, -20, 0], opacity: [0.3, 0.5, 0.3] }}
                  transition={{ duration: 6, repeat: Infinity }}
                >
                  <svg
                    className="w-14 h-14 text-cyan-400"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z"
                      clipRule="evenodd"
                    />
                  </svg>
                </motion.div>
                <motion.div
                  className="absolute bottom-20 right-16"
                  animate={{ y: [0, -20, 0], opacity: [0.3, 0.5, 0.3] }}
                  transition={{ duration: 6, repeat: Infinity }}
                >
                  <Heart className="w-12 h-12 text-pink-400" />
                </motion.div>
                <motion.div
                  className="absolute top-40 right-1/4"
                  animate={{ y: [0, -20, 0], opacity: [0.3, 0.5, 0.3] }}
                  transition={{ duration: 6, repeat: Infinity }}
                >
                  <Heart className="w-12 h-12 text-pink-400" />
                </motion.div>
              </div>

              <div className="relative container mx-auto px-6 py-20 flex flex-col lg:flex-row items-center justify-between gap-12">
                {/* Left Content */}
                <motion.div
                  className="flex-1 z-0 max-w-2xl"
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8 }}
                >
                  <motion.div
                    className="inline-flex items-center gap-2 bg-blue-500/20 backdrop-blur-sm border border-blue-400/30 rounded-full px-4 py-2 mb-6"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    <span className="text-blue-300 text-lg font-bold">
                      A New Product Coming Soon
                    </span>
                  </motion.div>

                  <motion.h1
                    className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    The Future of
                    <motion.span
                      className="block bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent"
                      animate={{
                        backgroundPosition: ["0%", "100%", "0%"],
                      }}
                      transition={{
                        duration: 5,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                    >
                      Health
                    </motion.span>
                  </motion.h1>

                  <motion.p
                    className="text-xl text-gray-300 mb-8 leading-relaxed"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                  >
                    Revolutionizing health care with cutting-edge technology.
                    Our comprehensive platform streamlines workflows and
                    enhances outcomes.
                  </motion.p>

                  <motion.div
                    className="flex flex-col sm:flex-row gap-4 mb-10"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                  ></motion.div>

                  <motion.div
                    className="flex items-center gap-3"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                  ></motion.div>
                </motion.div>

                {/* Right Image*/}
                <motion.div
                  className="flex-1 relative z-0 max-w-3xl"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                >
                  <motion.div
                    className="relative"
                    animate={{ y: [0, -20, 0] }}
                    transition={{
                      duration: 6,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    {/* Laptop Frame */}
                    <div className="relative">
                      <img
                        src={laptopImg}
                        alt="Laptop showing medical software"
                        className="w-full rounded-lg shadow-2xl"
                      />

                      {/* Screen Content Overlay */}
                      <div
                        className="absolute inset-0 flex items-center justify-center rounded-lg overflow-hidden"
                        style={{
                          top: "6%",
                          left: "13%",
                          width: "74%",
                          height: "73%",
                        }}
                      >
                        {/* Medical Dashboard Preview */}
                        <div className="w-full h-full bg-gradient-to-br from-slate-800 to-slate-900 p-4 overflow-hidden">
                          <motion.div
                            className="h-full flex flex-col items-center justify-center gap-4"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1.2 }}
                          >
                            {/* Medical Icon */}
                            <motion.div
                              className="w-20 h-20 bg-gradient-to-br from-red-400 to-red-500 rounded-2xl flex items-center justify-center shadow-lg"
                              animate={{
                                rotate: [0, 5, -5, 0],
                                scale: [1, 1.05, 1],
                              }}
                              transition={{ duration: 3, repeat: Infinity }}
                            >
                              <Heart size={68} />
                            </motion.div>

                            {/* Pulse Animation */}
                            <motion.div
                              className="w-32 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent rounded-full"
                              animate={{
                                scaleX: [1, 1.5, 1],
                                opacity: [0.3, 0.8, 0.3],
                              }}
                              transition={{ duration: 2, repeat: Infinity }}
                            />
                          </motion.div>
                        </div>
                      </div>
                    </div>

                    {/* Floating Elements */}
                    <motion.div
                      className="absolute -right-4 -top-4 w-24 h-24 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-3xl opacity-20 blur-2xl"
                      animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.2, 0.4, 0.2],
                      }}
                      transition={{ duration: 4, repeat: Infinity }}
                    />
                    <motion.div
                      className="absolute -left-4 -bottom-4 w-32 h-32 bg-gradient-to-br from-blue-500 to-purple-500 rounded-3xl opacity-20 blur-2xl"
                      animate={{
                        scale: [1, 1.3, 1],
                        opacity: [0.2, 0.3, 0.2],
                      }}
                      transition={{ duration: 5, repeat: Infinity }}
                    />
                  </motion.div>
                </motion.div>
              </div>

              {/* Bottom Wave */}
              <div className="absolute bottom-0 left-0 right-0">
                <svg
                  viewBox="0 0 100% 150"
                  className="w-full h-24 fill-slate-950/30"
                >
                  <motion.path
                    d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,58.7C960,64,1056,64,1152,58.7C1248,53,1344,43,1392,37.3L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"
                    animate={{
                      d: [
                        "M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,58.7C960,64,1056,64,1152,58.7C1248,53,1344,43,1392,37.3L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z",
                        "M0,32L48,37.3C96,43,192,53,288,58.7C384,64,480,64,576,58.7C672,53,768,43,864,48C960,53,1056,75,1152,80C1248,85,1344,75,1392,69.3L1440,64L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z",
                        "M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,58.7C960,64,1056,64,1152,58.7C1248,53,1344,43,1392,37.3L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z",
                      ],
                    }}
                    transition={{
                      duration: 10,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                </svg>
              </div>
            </div>
            <div className="relative"></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
