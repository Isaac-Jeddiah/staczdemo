import React from "react";
import { FaInstagram, FaFacebookF, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import { motion } from "framer-motion";
import logo from "./images/stacz.jpg";

export default function Footer() {
  return (
    <div className="bg-black text-yellow-400 flex flex-col items-center justify-center py-10">
      
<div className="bg-yellow-400 rounded-full w-28 h-28 flex items-center justify-center mb-6 overflow-hidden">
  <img 
    src={logo} 
    alt="stacZ logo" 
    className="w-full h-full object-cover" 
  />
</div>


     
      <div className="flex space-x-8 text-2xl mb-6">
        <a href="https://www.instagram.com/stacz_vision?igsh=eGt4Nml1ZWNqcjhl&utm_source=qr" className="hover:text-white">
          <FaInstagram />
        </a>
        
        <a href="https://www.linkedin.com/company/stacz-visions/" className="hover:text-white">
          <FaLinkedinIn />
        </a>
        
      </div>

    
      <p className="text-yellow-400 text-sm font-medium">
        Powered by <span className="font-bold">stacZ</span>
      </p>
    </div>
  );
}
