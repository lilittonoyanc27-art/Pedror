import React from 'react';
import { motion } from 'motion/react';

interface PedroProps {
  expression: 'happy' | 'thinking' | 'surprised' | 'sad';
  size?: 'sm' | 'md' | 'lg';
}

export default function PedroCharacter({ expression, size = 'md' }: PedroProps) {
  const sizes = {
    sm: 'w-16 h-16 sm:w-24 sm:h-24',
    md: 'w-32 h-32 sm:w-48 sm:h-48',
    lg: 'w-48 h-48 sm:w-64 sm:h-64'
  };

  return (
    <motion.div 
      animate={{ 
        y: [0, -5, 0],
      }}
      transition={{ 
        repeat: Infinity,
        duration: 4,
        ease: "easeInOut" 
      }}
      className={sizes[size] + " relative mx-auto"}
    >
      <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-2xl">
        <defs>
          <linearGradient id="skinGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFD8A8" />
            <stop offset="100%" stopColor="#FDBA74" />
          </linearGradient>
          <linearGradient id="hairGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#475569" />
            <stop offset="100%" stopColor="#1E293B" />
          </linearGradient>
        </defs>
        
        {/* Face Shape */}
        <circle cx="100" cy="110" r="70" fill="url(#skinGradient)" />

        {/* Hair - Main Bunch */}
        <path 
          d="M30,100 Q30,30 100,30 Q170,30 170,100 Q170,110 160,100 Q150,50 100,50 Q50,50 40,100 Z" 
          fill="url(#hairGradient)" 
        />
        
        {/* Hair - Spiky Bits */}
        <path d="M70,35 L80,10 L100,30 Z" fill="#1E293B" />
        <path d="M100,30 L120,5 L140,35 Z" fill="#1E293B" />

        {/* Eyes */}
        <g transform="translate(65, 100)">
          <circle cx="10" cy="10" r="12" fill="white" />
          <motion.circle 
            cx="12" cy="10" r="5" fill="#1E293B"
            animate={expression === 'thinking' ? { x: [0, 4, 0] } : {}}
            transition={{ repeat: Infinity, duration: 2 }}
          />
        </g>
        <g transform="translate(115, 100)">
          <circle cx="10" cy="10" r="12" fill="white" />
          <motion.circle 
            cx="8" cy="10" r="5" fill="#1E293B"
            animate={expression === 'thinking' ? { x: [0, -4, 0] } : {}}
            transition={{ repeat: Infinity, duration: 2 }}
          />
        </g>

        {/* Mouth */}
        {expression === 'happy' && (
          <path d="M80,140 Q100,165 120,140" stroke="#9A3412" strokeWidth="4" fill="none" strokeLinecap="round" />
        )}
        {expression === 'thinking' && (
          <path d="M90,150 L110,150" stroke="#9A3412" strokeWidth="4" fill="none" strokeLinecap="round" />
        )}
        {expression === 'surprised' && (
          <circle cx="100" cy="150" r="8" fill="#9A3412" />
        )}
        {expression === 'sad' && (
          <path d="M85,155 Q100,140 115,155" stroke="#9A3412" strokeWidth="4" fill="none" strokeLinecap="round" />
        )}

        {/* Blushing */}
        <circle cx="55" cy="135" r="8" fill="#F87171" fillOpacity="0.3" />
        <circle cx="145" cy="135" r="8" fill="#F87171" fillOpacity="0.3" />
      </svg>
    </motion.div>
  );
}
