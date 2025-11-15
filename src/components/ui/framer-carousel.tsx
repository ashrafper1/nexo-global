// src/components/ui/framer-carousel.tsx
'use client';
import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, animate } from 'framer-motion';

export const items = [
  {
    id: 1,
    url: '/genai&agi.jpeg',
    title: 'Generative AI & Agentic AI',
  },
  {
    id: 2,
    url: '/AIOps vs MLOps.png',
    title: 'AI&ML',
  },
  {
    id: 3,
    url:'/edge.jpeg',
    title: 'Edge & Quantum Computing',
  },
  {
    id: 4,
    url:'/blockchain.webp',
    title: 'Blockchain&Web3',
  },
  {
    id: 5,
    url:'/green.jpeg',
    title: 'Autonomous Vehicles',
  },
{
    id: 6,
    url:'/greentech.jpeg',
    title: 'Green Energy',
  },
  {
    id: 7,
    url:'/Metaverse & XR.jpg',
    title: 'Metaverse & XR',
  },
  {
    id: 9,
    url:'/web&dev.png',
    title: 'Web&Dev',
  },
  {
    id: 10,
    url:'cyber.jpeg',
    title: 'Cybersecurity',
  },
  {
    id: 11,
    url:'Digital Twin & IOT Technology.jpeg',
    title: 'Digital Twin & IOT Technology',
  },
  {
    id: 12,
    url:'Health Care AI Technology.jpeg',
    title: 'Health Care AI Technology',
  },
  {
    id: 13,
    url:'DevOps , DevSecOps , FinOps , SRE & Multi Cloud Solutions.jpeg',
    title: 'DevOps , DevSecOps , FinOps , SRE & Multi Cloud Solutions',
  },
];

export function FramerCarousel() {
  const [index, setIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);

  // Auto-advance the carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((current) => (current === items.length - 1 ? 0 : current + 1));
    }, 4000);

    // Clean up the interval on component unmount
    return () => clearInterval(interval);
  }, [items.length]);

  // Handle animation when index changes
  useEffect(() => {
    if (containerRef.current) {
      const containerWidth = containerRef.current.offsetWidth || 1;
      const targetX = -index * containerWidth;

      animate(x, targetX, {
        type: 'spring',
        stiffness: 300,
        damping: 30,
      });
    }
  }, [index, x]);

  return (
    <div className="w-full h-full">
      <div className="relative overflow-hidden rounded-2xl shadow-xl" ref={containerRef}>
        <motion.div className="flex" style={{ x }}>
          {items.map((item) => (
            <div key={item.id} className="shrink-0 w-full">
              <div className="relative w-full h-[500px] flex items-center justify-center overflow-hidden">
                {/* Background image with blur effect */}
                <div className="absolute inset-0">
                  <img
                    src={item.url}
                    alt={item.title}
                    className="w-full h-full object-cover  scale-110"
                    draggable={false}
                  />
                </div>
                
                {/* Dark overlay for better text readability */}
                <div className="absolute inset-0 bg-black/40" />
                
                {/* Centered title */}
                <div className="relative z-10 text-center px-6 w-full">
                  <h2 className="text-3xl md:text-5xl font-bold text-white drop-shadow-xl font-sans" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                    {item.title}
                  </h2>
                </div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Navigation Buttons */}
        <motion.button
          disabled={index === 0}
          onClick={() => setIndex((i) => Math.max(0, i - 1))}
          className={`absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center shadow-lg transition-transform z-10 ${
            index === 0
              ? 'opacity-40 cursor-not-allowed'
              : 'bg-white hover:scale-110 hover:opacity-100 opacity-70'
          }`}
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </motion.button>

        {/* Next Button */}
        <motion.button
          disabled={index === items.length - 1}
          onClick={() => setIndex((i) => Math.min(items.length - 1, i + 1))}
          className={`absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center shadow-lg transition-transform z-10 ${
            index === items.length - 1
              ? 'opacity-40 cursor-not-allowed'
              : 'bg-white hover:scale-110 hover:opacity-100 opacity-70'
          }`}
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </motion.button>

        {/* Progress Indicator */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 p-2 bg-white/20 rounded-xl border border-white/30 backdrop-blur-sm">
          {items.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`h-2 rounded-full transition-all ${
                i === index ? 'w-8 bg-white' : 'w-2 bg-white/50'
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}