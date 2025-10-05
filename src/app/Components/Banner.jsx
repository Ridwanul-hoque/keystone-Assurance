"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const phrases = [
  "Life Insurance",
  "Health Insurance",
  "Business Insurance",
  "Your Future, Secured"
];

export default function Banner() {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);

  // Typewriter Effect Logic
  useEffect(() => {
    if (index === phrases.length) return;

    if (subIndex === phrases[index].length + 1 && !reverse) {
      setTimeout(() => setReverse(true), 1000);
      return;
    }

    if (subIndex === 0 && reverse) {
      setReverse(false);
      setIndex((prev) => (prev + 1) % phrases.length);
      return;
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (reverse ? -1 : 1));
      setText(phrases[index].substring(0, subIndex));
    }, reverse ? 50 : 120);

    return () => clearTimeout(timeout);
  }, [subIndex, index, reverse]);

  return (
    <section className="relative h-[65vh] flex items-center justify-center text-center text-white overflow-hidden">
      {/* Background Image with Blur + Dark Overlay */}
      <div className="absolute inset-0">
        <img
          src="https://i.ibb.co.com/kgwN6C8T/closeup-unrecognizable-couple-signing-contract-with-financial-advisor.jpg"
          alt="Insurance Banner"
          className="w-full h-full object-cover blur-sm"
        />
        {/* Dark Moody Overlay (no color tint) */}
        <div className="absolute inset-0 bg-black/30"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl px-6">
        <motion.h1
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="text-4xl md:text-6xl font-extrabold mb-6"
        >
          Protect What Matters Most
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="text-2xl md:text-4xl font-semibold h-12 text-[#FFB966]"
        >
          {text}
          <span className="border-r-4 border-[#FFB966] animate-pulse ml-1"></span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="mt-6 text-lg md:text-xl text-gray-200"
        >
          Comprehensive insurance solutions tailored to your needs. Secure your future today.
        </motion.p>

        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="mt-8"
        >
          <a
            href="#services"
            className="px-6 py-3 bg-[#FFB966] text-[#193B1E] font-bold text-lg rounded-full shadow-lg hover:bg-[#e6a44c] transition"
          >
            Get a Quote
          </a>
        </motion.div>
      </div>
    </section>
  );
}
