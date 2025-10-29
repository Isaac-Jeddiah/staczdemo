import React, { useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import { Mail, User, Phone, MessageSquare } from "lucide-react";
// replace with your actual image path

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const rocketImg = require("./images/paper-plane.jpg"); // replace with your actual image path
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(process.env.REACT_APP_BACKEND_URI)
    const BACKEND_BASE =
      process.env.REACT_APP_BACKEND_URI
       try {
    const res = await axios.post(`${BACKEND_BASE}/api/contact`, formData, {
      headers: { 'Content-Type': 'application/json' }
    });
    console.log('Message sent', res.data);
  } catch (error) {
    console.error('There was an error sending the message!', error);
    
  }
    // axios
    //   .post(`${BACKEND_BASE}/api/contact`, formData)
    //   .then((response) => {
    //     console.log(response.data);
    //   })
    //   .catch((error) => {
    //     console.error("There was an error sending the message!", error);
    //   });

    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <section
      id="contact"
      className="bg-gradient-to-br from-[#fdf8f3] to-[#f6f7e7] py-20 px-6 md:px-20 scroll-mt-20 relative overflow-hidden"
    >
      {/* Decorative Spiral Line */}
      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-[2px] h-full rotate-[25deg] z-0"></div>

      <motion.h2
        initial={{ opacity: 0, y: -10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        viewport={{ once: true }}
        className="text-4xl font-extrabold mb-12 text-center text-yellow-600 tracking-tight relative z-10"
      >
        Let’s Connect
      </motion.h2>

      <div className="max-w-2xl mx-auto bg-white shadow-xl rounded-2xl p-10 pb-0 md:p-12 md:pb-0 relative z-10">
        {submitted ? (
          <div className="text-center text-green-600 font-semibold text-lg">
            ✅ Thank you! We’ll be in touch shortly.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-1">
                <User size={16} className="text-yellow-600" />
                Full Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-1">
                <Mail size={16} className="text-yellow-600" />
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-1">
                <Phone size={16} className="text-yellow-600" />
                Phone Number
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-1">
                <MessageSquare size={16} className="text-yellow-600" />
                Your Message
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows="5"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:outline-none resize-none"
              />
            </div>

            <div className="flex justify-center">
              <motion.button
                type="submit"
                whileTap={{ scale: 0.97 }}
                className="bg-yellow-600 text-white font-semibold py-3 px-6 rounded-lg hover:bg-yellow-700 transition-all duration-200 w-48"
              >
                <div className="flex items-center justify-center gap-2">
                  <Mail size={18} />
                  Send Message
                </div>
              </motion.button>
            </div>
          </form>
        )}

        {/* Paper Rocket Image */}
        <div className=" bottom-0 mr-12 transform  z-0">
          <img
            src={rocketImg}
            alt="Paper Rocket"
            className="w-40 md:w-56 h-auto"
          />
        </div>
      </div>
    </section>
  );
}
