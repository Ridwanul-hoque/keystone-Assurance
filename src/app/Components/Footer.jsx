import React from "react";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#193B1E] text-[#FFB966]">
      <div className="max-w-screen-2xl mx-auto px-6 py-8 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold tracking-wide">Keystone Assurance</h2>
          <p className="mt-3 text-sm leading-relaxed">
            Building trust. Protecting futures.  
            Your assurance is our cornerstone.
          </p>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col space-y-2">
          <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
          <a href="#" className="hover:underline">Home</a>
          <a href="#" className="hover:underline">About Us</a>
          <a href="#" className="hover:underline">Services</a>
          <a href="#" className="hover:underline">Claims</a>
          <a href="#" className="hover:underline">Contact</a>
        </div>

        {/* Contact & Socials */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Contact Us</h3>
          <p>Email: support@keystoneassurance.com</p>
          <p>Phone: +1 (555) 123-4567</p>
          <div className="flex space-x-4 mt-4">
            <a href="#" className="hover:text-white"><FaFacebookF /></a>
            <a href="#" className="hover:text-white"><FaTwitter /></a>
            <a href="#" className="hover:text-white"><FaLinkedinIn /></a>
            <a href="#" className="hover:text-white"><FaInstagram /></a>
          </div>
        </div>
      </div>

      {/* Bottom Strip */}
      <div className="border-t border-[#FFB966]/30 mt-8 py-4 text-center text-sm">
        © {new Date().getFullYear()} Keystone Assurance. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
