'use client'
import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navoptions = (
    <>
      <li className="relative group">
        <Link href={'/'} className="cursor-pointer hover:text-white transition">Home</Link>
      </li>
      <li className="relative group">
        <a className="cursor-pointer hover:text-white transition">Insurance</a>
      </li>
      <li className="relative group">
        <a className="cursor-pointer hover:text-white transition">Portfolio</a>
      </li>
      <li className="relative group">
        <a className="cursor-pointer hover:text-white transition">Blog</a>
      </li>
      <li className="relative group">
        <a className="cursor-pointer hover:text-white transition">Pages</a>
      </li>
    </>
  );

  return (
    <nav className="flex items-center justify-between w-full px-6 py-4 max-w-screen-2xl mx-auto">
      {/* Left Logo */}
      <div className="flex items-center gap-2">
        <img src="/logo.png" alt="Keystone Assurance" className="h-16 w-16" />
      </div>

      {/* Middle Nav Links - Desktop */}
      <ul className="hidden md:flex gap-8 text-[#FFB966] font-medium">
        {navoptions}
      </ul>

      {/* Right Side */}
      <div className="hidden md:flex items-center gap-4">
        <Link href={"/login"} className="bg-[#FFB966] text-[#193B1E] px-6 py-2 rounded-full font-semibold hover:bg-white hover:text-[#193B1E] transition-all duration-300">
          Get A Quote →
        </Link>
      </div>

      {/* Hamburger Menu Button (Mobile) */}
      <button
        className="md:hidden text-[#FFB966]"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X size={28} /> : <Menu size={28} />}
      </button>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="absolute top-16 left-0 w-full bg-[#193B1E] shadow-md md:hidden">
          <ul className="flex flex-col items-center gap-6 py-6 text-[#FFB966] font-medium">
            {navoptions}
            <Link href='/login' className="bg-[#FFB966] text-[#193B1E] px-6 py-2 rounded-full font-semibold hover:bg-white hover:text-[#193B1E] transition-all duration-300">
              Get A Quote →
            </Link>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
