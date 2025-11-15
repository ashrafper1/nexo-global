// src/components/ui/Earth.jsx
import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

const Earth = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    let centerX, centerY, radius;

    const setCanvasSize = () => {
      const container = canvas.parentElement;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;

      // Set canvas size
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      canvas.style.width = '100%';
      canvas.style.height = '100%';
      ctx.scale(dpr, dpr);
    };

    const drawGlobe = () => {
      if (!canvas || !ctx) return;

      const rect = canvas.getBoundingClientRect();
      centerX = rect.width / 2;
      centerY = rect.height / 2;
      radius = Math.min(rect.width, rect.height) * 0.4;

      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw glow
      const gradient = ctx.createRadialGradient(
        centerX, centerY, 0,
        centerX, centerY, radius * 1.5
      );
      gradient.addColorStop(0, 'rgba(76, 208, 195, 0.3)');
      gradient.addColorStop(1, 'rgba(8, 19, 43, 0)');
      
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius * 1.5, 0, Math.PI * 2);
      ctx.fill();

      // Draw globe
      const globeGradient = ctx.createRadialGradient(
        centerX - radius * 0.3, 
        centerY - radius * 0.3, 
        0, 
        centerX, 
        centerY, 
        radius
      );
      globeGradient.addColorStop(0, 'rgba(124, 231, 218, 0.8)');
      globeGradient.addColorStop(0.3, 'rgba(76, 208, 195, 0.6)');
      globeGradient.addColorStop(0.7, 'rgba(0, 122, 138, 0.4)');
      globeGradient.addColorStop(1, 'rgba(0, 52, 76, 0.8)');
      
      ctx.fillStyle = globeGradient;
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
      ctx.fill();

      // Draw grid lines
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
      ctx.lineWidth = 1;

      // Draw grid lines (simplified for better visibility)
      for (let lat = -80; lat <= 80; lat += 20) {
        const r = Math.cos(lat * Math.PI / 180) * radius;
        const y = centerY + (lat / 90) * radius;
        
        ctx.beginPath();
        for (let i = -180; i <= 180; i++) {
          const x = centerX + Math.cos(i * Math.PI / 180) * r;
          if (i === -180) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.stroke();
      }

      // Draw meridians
      for (let i = 0; i < 360; i += 20) {
        const angle = i * Math.PI / 180;
        const x = centerX + Math.cos(angle) * radius;
        const y = centerY + Math.sin(angle) * radius * 0.5;
        
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.lineTo(x, y);
        ctx.stroke();
      }
    };

    const animate = () => {
      drawGlobe();
      animationFrameId = requestAnimationFrame(animate);
    };

    // Initialize
    setCanvasSize();
    animate();

    // Handle window resize
    const handleResize = () => {
      setCanvasSize();
      drawGlobe();
    };

    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <motion.canvas
      ref={canvasRef}
      className="w-full h-full"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      style={{ display: 'block' }}
    />
  );
};

export default Earth;