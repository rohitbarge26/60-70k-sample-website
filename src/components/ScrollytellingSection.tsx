"use client";

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function ScrollytellingSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Transform values for the central pinned graphic
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.5, 1]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const opacity = useTransform(scrollYProgress, [0.8, 1], [1, 0]);

  // Transform values for text panels
  const text1Y = useTransform(scrollYProgress, [0, 0.3], [100, 0]);
  const text1Opacity = useTransform(scrollYProgress, [0, 0.1, 0.3, 0.4], [0, 1, 1, 0]);

  const text2Y = useTransform(scrollYProgress, [0.3, 0.6], [100, 0]);
  const text2Opacity = useTransform(scrollYProgress, [0.3, 0.4, 0.6, 0.7], [0, 1, 1, 0]);

  const text3Y = useTransform(scrollYProgress, [0.6, 0.9], [100, 0]);
  const text3Opacity = useTransform(scrollYProgress, [0.6, 0.7, 0.9, 1], [0, 1, 1, 0]);

  return (
    <div ref={containerRef} className="relative h-[400vh] w-full">
      {/* Sticky Container */}
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
        
        {/* Central Graphic */}
        <motion.div 
          className="absolute w-[40vw] h-[40vw] max-w-md max-h-md rounded-3xl bg-gradient-to-tr from-brand-500/20 to-purple-500/20 border border-white/10 backdrop-blur-3xl flex items-center justify-center"
          style={{ scale, rotate, opacity }}
        >
          <div className="w-1/2 h-1/2 rounded-full border border-white/20 animate-spin" style={{ animationDuration: '10s' }} />
        </motion.div>

        {/* Text Layers */}
        <div className="relative z-10 w-full max-w-4xl mx-auto px-6 h-full flex items-center">
          
          <motion.div 
            className="absolute left-6 md:left-24 glass-panel p-8 rounded-2xl max-w-md"
            style={{ y: text1Y, opacity: text1Opacity }}
          >
            <h2 className="text-3xl font-light mb-4">The Anti-Grid Architecture</h2>
            <p className="text-gray-300 leading-relaxed">Breaking free from rigid structures. Our design engine uses fluid layouts that adapt organically to content, creating a truly premium viewing experience.</p>
          </motion.div>

          <motion.div 
            className="absolute right-6 md:right-24 glass-panel p-8 rounded-2xl max-w-md"
            style={{ y: text2Y, opacity: text2Opacity }}
          >
            <h2 className="text-3xl font-light mb-4">Hardware Accelerated</h2>
            <p className="text-gray-300 leading-relaxed">Every animation is composed on the GPU layer. This ensures flawless 60fps scrolling performance without draining battery life or causing jitter.</p>
          </motion.div>

          <motion.div 
            className="absolute left-6 md:left-24 glass-panel p-8 rounded-2xl max-w-md"
            style={{ y: text3Y, opacity: text3Opacity }}
          >
            <h2 className="text-3xl font-light mb-4">Story-Driven Flow</h2>
            <p className="text-gray-300 leading-relaxed">Interactive "Scrollytelling" binds visual progression to user intent. As you move forward, the interface responds dynamically.</p>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
