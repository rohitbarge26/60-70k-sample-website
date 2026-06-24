"use client";

import { motion } from 'framer-motion';

export default function FluidCanvas() {
  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none opacity-40">
      <div className="absolute top-0 -left-4 w-72 h-72 bg-brand-500 rounded-full mix-blend-multiply filter blur-2xl opacity-70 animate-blob"></div>
      <div className="absolute top-0 -right-4 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-2xl opacity-70 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-2xl opacity-70 animate-blob animation-delay-4000"></div>
      
      {/* Morphing SVG layer */}
      <svg className="absolute w-full h-full" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
        <motion.path
          fill="rgba(255,255,255,0.02)"
          animate={{
            d: [
              "M0,50 C150,150 350,0 500,50 C650,100 850,0 1000,50 C1150,100 1350,-50 1500,50 L1500,1000 L0,1000 Z",
              "M0,80 C200,20 400,120 600,60 C800,0 1000,80 1200,40 C1400,0 1550,60 1600,80 L1600,1000 L0,1000 Z",
              "M0,50 C150,150 350,0 500,50 C650,100 850,0 1000,50 C1150,100 1350,-50 1500,50 L1500,1000 L0,1000 Z"
            ]
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </svg>
    </div>
  );
}
