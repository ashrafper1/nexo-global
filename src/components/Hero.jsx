// src/components/Hero.jsx
import { motion } from 'framer-motion';
import { FramerCarousel } from './ui/framer-carousel';

const Hero = () => {
  return (
    <section
      id="home"
      className="section-shell brand-gradient min-h-screen flex items-center relative overflow-hidden"
    >
      <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.6),_transparent_50%)]" />
      <div className="absolute -right-20 -bottom-20 w-96 h-96 bg-white/20 blur-3xl rounded-full" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* Left side - Text content */}
          <div className="lg:w-1/2 text-center lg:text-left space-y-8">
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="badge-soft inline-flex items-center justify-center mx-auto lg:mx-0"
            >
              Crafting elegant digital products
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-5xl md:text-6xl lg:text-7xl font-bold text-brand-black leading-tight"
            >
              Elevate your brand with <span className="text-brand-deep">NEXO GLOBAL</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-xl text-brand-black/80"
            >
              Transforming businesses with thoughtful strategy, human-centered design, and engineering excellence.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col sm:flex-row items-center gap-4"
            >
              <a href="#contact" className="btn-primary w-full sm:w-auto">
                Get Started
              </a>
              <a href="#services" className="btn-secondary w-full sm:w-auto">
                Our Services
              </a>
            </motion.div>
          </div>

          {/* Right side - Carousel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:w-1/2 w-full"
          >
            <div className="card-shell card-shell--soft">
              <FramerCarousel />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;