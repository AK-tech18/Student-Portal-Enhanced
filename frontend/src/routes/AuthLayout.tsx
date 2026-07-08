import { Outlet, Navigate } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore';
import { motion } from 'framer-motion';
import { Suspense, useState } from 'react';
import { Spinner } from '../components/ui/Spinner';
import { ErpKnowledgeGraph } from '../features/auth/components/ErpKnowledgeGraph';

// Animated background wave layer
const BackgroundWaves = () => {
  return (
    <svg className="absolute inset-0 w-full h-full opacity-[0.018] pointer-events-none" viewBox="0 0 1440 900" preserveAspectRatio="none">
      <motion.path
        d="M -100,300 C 300,500 500,200 1000,400 C 1200,480 1300,300 1600,350 L 1600,900 L -100,900 Z"
        fill="url(#waveGrad1)"
        animate={{
          d: [
            "M -100,300 C 300,500 500,200 1000,400 C 1200,480 1300,300 1600,350 L 1600,900 L -100,900 Z",
            "M -100,330 C 280,470 520,240 980,380 C 1220,450 1280,330 1600,320 L 1600,900 L -100,900 Z",
            "M -100,300 C 300,500 500,200 1000,400 C 1200,480 1300,300 1600,350 L 1600,900 L -100,900 Z"
          ]
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.path
        d="M -100,500 C 400,350 400,650 1000,550 C 1200,520 1300,600 1600,500 L 1600,900 L -100,900 Z"
        fill="url(#waveGrad2)"
        animate={{
          d: [
            "M -100,500 C 400,350 400,650 1000,550 C 1200,520 1300,600 1600,500 L 1600,900 L -100,900 Z",
            "M -100,470 C 380,370 420,630 980,570 C 1220,540 1280,570 1600,520 L 1600,900 L -100,900 Z",
            "M -100,500 C 400,350 400,650 1000,550 C 1200,520 1300,600 1600,500 L 1600,900 L -100,900 Z"
          ]
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <defs>
        <linearGradient id="waveGrad1" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#10B981" />
          <stop offset="100%" stopColor="transparent" />
        </linearGradient>
        <linearGradient id="waveGrad2" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#14B8A6" />
          <stop offset="100%" stopColor="transparent" />
        </linearGradient>
      </defs>
    </svg>
  );
};

export const AuthLayout = () => {
  const { isAuthenticated } = useAuthStore();
  const [coords, setCoords] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const x = (clientX / window.innerWidth) - 0.5;
    const y = (clientY / window.innerHeight) - 0.5;
    setCoords({ x, y });
  };

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div 
      onMouseMove={handleMouseMove}
      className="min-h-screen w-full flex bg-[#06080C] text-foreground font-sans relative overflow-hidden select-none"
    >
      {/* 1. Background Layers: Luxury Matte Charcoal Mesh Gradients */}
      <div className="absolute inset-0 bg-[#06080C] bg-[radial-gradient(ellipse_at_top,_#101720,_#06080C_85%)] pointer-events-none" />
      
      {/* Mesh Gradient 2 */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.25]"
        style={{
          backgroundImage: 'radial-gradient(circle at 10% 20%, #0B1118 0%, transparent 60%), radial-gradient(circle at 90% 80%, #06080C 0%, transparent 60%)'
        }}
      />
      
      {/* Vignette Overlay */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, transparent 40%, rgba(3, 4, 6, 0.9) 100%)'
        }}
      />
      
      {/* Noise Texture Overlay */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.025] mix-blend-overlay bg-repeat" 
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          backgroundSize: '128px 128px'
        }}
      />

      {/* Structured Technical Dot Grid */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.035]" 
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255, 255, 255, 0.05) 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }}
      />

      {/* Background Waves */}
      <BackgroundWaves />

      {/* Slow Moving Fog (Large blurred charcoal & dark slate layers) */}
      <motion.div
        animate={{
          x: [0, 15, -15, 0],
          y: [0, -10, 10, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-1/4 left-1/4 h-[550px] w-[550px] bg-[#101720]/[0.2] rounded-full blur-[130px] pointer-events-none"
      />
      <motion.div
        animate={{
          x: [0, -20, 20, 0],
          y: [0, 15, -15, 0],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute bottom-1/4 right-1/4 h-[600px] w-[600px] bg-[#0B1118]/[0.25] rounded-full blur-[140px] pointer-events-none"
      />

      {/* Mouse Parallax Follower Glow */}
      <div 
        className="absolute pointer-events-none rounded-full bg-emerald-500/[0.005] blur-[110px] h-[450px] w-[450px] -translate-x-1/2 -translate-y-1/2 z-0 hidden md:block transition-transform duration-300 ease-out"
        style={{
          left: `${(coords.x + 0.5) * 100}%`,
          top: `${(coords.y + 0.5) * 100}%`,
        }}
      />

      {/* LEFT SIDE (60%): Interactive ERP Knowledge Graph */}
      <div className="w-[60%] h-screen relative hidden lg:flex flex-col overflow-hidden border-r border-white/[0.04]">
        {/* Sleek Dashboard Overlay Header */}
        <div className="absolute top-12 left-12 z-20 pointer-events-none select-none max-w-sm">
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center space-x-2 mb-3"
          >
            <span className="inline-block text-[#10B981] text-[9px] font-extrabold tracking-[0.2em] uppercase bg-[#10B981]/10 border border-[#10B981]/20 px-2.5 py-1 rounded-full">
              Enterprise Operating System
            </span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-[28px] font-black text-[#F8FAFC] leading-none tracking-tight mb-2"
          >
            Smart Campus ERP
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-[#94A3B8] text-[13px] font-medium leading-relaxed"
          >
            AI-driven relational campus ecosystem mapped in real-time.
          </motion.p>
        </div>

        {/* Live Canvas Graph */}
        <ErpKnowledgeGraph />
      </div>

      {/* RIGHT SIDE (40%): Centered Redesigned Glass Login Card */}
      <div className="w-full lg:w-[40%] h-screen flex items-center justify-center p-6 sm:p-12 z-10 relative overflow-y-auto bg-black/[0.05]">
        {/* Outer motion.div for entry animation (opacity: 0 -> 1, y: 25 -> 0, scale: 0.97 -> 1, duration: 0.7s) */}
        <motion.div
          initial={{ opacity: 0, y: 25, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-[500px]"
        >
          {/* Inner motion.div for continuous slight floating */}
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{
              repeat: Infinity,
              duration: 5,
              ease: "easeInOut"
            }}
            className="w-full border border-[rgba(255,255,255,0.06)] rounded-[32px] p-[48px] shadow-[0_30px_80px_rgba(0,0,0,0.55)] relative overflow-hidden animate-fade-in hover:-translate-y-1 transition-all duration-300"
            style={{
              background: 'rgba(23, 28, 35, 0.82)',
              backdropFilter: 'blur(22px)',
              WebkitBackdropFilter: 'blur(22px)'
            }}
          >
            {/* Subtle inside card glow */}
            <div className="absolute -top-[150px] -right-[150px] w-[300px] h-[300px] bg-emerald-500/[0.015] rounded-full blur-[70px] pointer-events-none" />
            
            <Suspense fallback={
              <div className="flex justify-center py-12">
                <Spinner size="lg" className="text-primary" />
              </div>
            }>
              <Outlet />
            </Suspense>
          </motion.div>
        </motion.div>
      </div>

    </div>
  );
};

export default AuthLayout;
