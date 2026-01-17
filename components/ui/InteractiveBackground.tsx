import React, { useEffect, useRef } from 'react';

export const InteractiveBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;
    let animationFrameId: number;

    // Configuration
    const particleCount = 120;
    const mouseRadius = 250;
    const mouseStrength = 0.5;
    
    interface Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      color: string;
      history: { x: number; y: number }[];
      maxHistory: number;
    }

    const particles: Particle[] = [];
    const mouse = { x: -1000, y: -1000, active: false };

    const createParticle = (): Particle => {
      const isBlue = Math.random() > 0.3;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 1.5 + 0.5,
        color: isBlue ? '147, 197, 253' : '168, 85, 247', // Blue-300 or Purple-500
        history: [],
        maxHistory: Math.floor(Math.random() * 15) + 10
      };
    };

    const init = () => {
      particles.length = 0;
      for (let i = 0; i < particleCount; i++) {
        particles.push(createParticle());
      }
    };

    const draw = (time: number) => {
      // Create trailing effect by drawing a semi-transparent black rectangle
      ctx.fillStyle = 'rgba(10, 10, 10, 0.15)';
      ctx.fillRect(0, 0, width, height);
      
      particles.forEach((p, i) => {
        // Physics: Flow field influence
        // Using sine/cosine to simulate a shifting wind/fluid field
        const noiseX = Math.sin(p.y * 0.005 + time * 0.0005) * 0.2;
        const noiseY = Math.cos(p.x * 0.005 + time * 0.0005) * 0.2;
        
        p.vx += noiseX;
        p.vy += noiseY;

        // Mouse Interaction: Vortex / Attraction
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        if (dist < mouseRadius) {
          const force = (1 - dist / mouseRadius) * mouseStrength;
          // Perpendicular force for a vortex effect
          const angle = Math.atan2(dy, dx);
          p.vx += Math.cos(angle + Math.PI / 2) * force;
          p.vy += Math.sin(angle + Math.PI / 2) * force;
          
          // Slight attraction to the mouse center
          p.vx += (dx / dist) * force * 0.2;
          p.vy += (dy / dist) * force * 0.2;
        }

        // Friction / Speed limit
        p.vx *= 0.98;
        p.vy *= 0.98;

        // Update Position
        p.x += p.vx;
        p.y += p.vy;

        // Keep track of history for trails
        p.history.push({ x: p.x, y: p.y });
        if (p.history.length > p.maxHistory) {
          p.history.shift();
        }

        // Screen wrapping logic
        if (p.x < -20) p.x = width + 20;
        if (p.x > width + 20) p.x = -20;
        if (p.y < -20) p.y = height + 20;
        if (p.y > height + 20) p.y = -20;

        // Draw Trails
        if (p.history.length > 1) {
          ctx.beginPath();
          ctx.moveTo(p.history[0].x, p.history[0].y);
          for (let h = 1; h < p.history.length; h++) {
            ctx.lineTo(p.history[h].x, p.history[h].y);
          }
          ctx.strokeStyle = `rgba(${p.color}, ${0.1 + (dist < mouseRadius ? 0.3 : 0)})`;
          ctx.lineWidth = p.size;
          ctx.stroke();
        }

        // Draw Particle Head
        ctx.beginPath();
        const alpha = dist < mouseRadius ? 0.8 : 0.3;
        ctx.fillStyle = `rgba(${p.color}, ${alpha})`;
        ctx.arc(p.x, p.y, p.size * (dist < mouseRadius ? 1.5 : 1), 0, Math.PI * 2);
        ctx.fill();

        // Optional: Draw connections to nearby particles if near mouse
        if (dist < mouseRadius * 0.6) {
          for (let j = i + 1; j < particles.length; j++) {
            const p2 = particles[j];
            const dx2 = p.x - p2.x;
            const dy2 = p.y - p2.y;
            const dist2 = Math.sqrt(dx2 * dx2 + dy2 * dy2);
            if (dist2 < 80) {
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.strokeStyle = `rgba(147, 197, 253, ${0.1 * (1 - dist2 / 80)})`;
              ctx.lineWidth = 0.5;
              ctx.stroke();
            }
          }
        }
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      init();
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
      mouse.active = false;
    }

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    init();
    draw(0);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="absolute inset-0 w-full h-full pointer-events-none" 
      style={{ background: '#0a0a0a' }}
    />
  );
};