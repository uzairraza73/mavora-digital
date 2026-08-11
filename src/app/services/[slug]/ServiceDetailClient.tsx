'use client';

import { ReactElement } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { ServiceData } from '../servicesData';

// ─── Cartoon SVG illustrations per service ──────────────────────────────────
const illustrations: Record<string, ReactElement> = {
  'video-editing': (
    <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
      <defs>
        <linearGradient id="videoGradient" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.1" />
        </linearGradient>
      </defs>

      {/* Floating Brand Icons */}
      <motion.g animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 4 }}>
        {/* Premiere Pro Logo */}
        <g transform="translate(160, 15)">
          <rect width="20" height="20" rx="4" fill="#00005b" stroke="#eab308" strokeWidth="1" />
          <text x="4" y="14" fill="#eab308" fontSize="10" fontFamily="sans-serif" fontWeight="bold">Pr</text>
        </g>
      </motion.g>
      <motion.g animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 3, delay: 1 }}>
        {/* After Effects Logo */}
        <g transform="translate(10, 155)">
          <rect width="20" height="20" rx="4" fill="#00005b" stroke="#9999ff" strokeWidth="1" />
          <text x="3" y="14" fill="#9999ff" fontSize="10" fontFamily="sans-serif" fontWeight="bold">Ae</text>
        </g>
      </motion.g>
      <motion.g animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 5, delay: 2 }}>
        {/* CapCut Logo */}
        <g transform="translate(170, 150)">
          <rect width="20" height="20" rx="4" fill="#111111" stroke="#ffffff" strokeWidth="1" />
          <path d="M 5 10 L 15 4 L 15 16 Z" fill="#ffffff" />
        </g>
      </motion.g>

      {/* Editor Main Window */}
      <motion.rect x="15" y="25" width="170" height="150" rx="8" fill="#0f172a" stroke="#3b82f6" strokeWidth="1.5"
        initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: "easeOut" }} />
      
      {/* Top Menu Bar */}
      <motion.path d="M 15 33 Q 15 25 23 25 L 177 25 Q 185 25 185 33 L 185 37 L 15 37 Z" fill="#1e293b" />
      <motion.circle cx="27" cy="31" r="2.5" fill="#ef4444" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.3 }} />
      <motion.circle cx="35" cy="31" r="2.5" fill="#eab308" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.4 }} />
      <motion.circle cx="43" cy="31" r="2.5" fill="#10b981" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.5 }} />

      {/* Sidebar */}
      <motion.rect x="22" y="45" width="22" height="120" rx="4" fill="#1e293b"
        initial={{ x: -10, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.6 }} />
      {[0, 1, 2, 3, 4].map(i => (
        <motion.rect key={`tool-${i}`} x="26" y={52 + i*16} width="14" height="10" rx="2" fill="#334155"
           initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.7 + i*0.1 }} />
      ))}
      <motion.rect x="26" y="52" width="14" height="10" rx="2" fill="#3b82f6" opacity="0.6" />

      {/* Main Preview Screen */}
      <motion.rect x="52" y="45" width="125" height="65" rx="4" fill="#020617" stroke="#334155" strokeWidth="1"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} />

      {/* Image/Video representation in preview */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}>
        <motion.path d="M 52 110 L 82 70 L 102 90 L 142 50 L 177 85 L 177 110 Z" fill="url(#videoGradient)" opacity="0.6" />
        <motion.circle cx="140" cy="65" r="7" fill="#06b6d4" animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 3 }} />
      </motion.g>
      
      {/* Playback Controls (Middle toolbar) */}
      <motion.rect x="52" y="118" width="125" height="14" rx="3" fill="#1e293b"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} />
      
      <motion.path d="M 112 121 L 112 129 L 117 125 Z" fill="#3b82f6" />
      <motion.rect x="103" y="122" width="1.5" height="6" fill="#94a3b8" />
      <motion.rect x="107" y="122" width="1.5" height="6" fill="#94a3b8" />
      
      {/* Timeline Area */}
      <motion.rect x="52" y="138" width="125" height="27" rx="4" fill="#0f172a" stroke="#1e293b" strokeWidth="1"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }} />
      
      {/* Timeline Video Track */}
      <motion.rect x="56" y="142" width="35" height="6" rx="1.5" fill="#3b82f6"
        initial={{ width: 0 }} animate={{ width: 35 }} transition={{ delay: 1, duration: 0.5 }} />
      <motion.rect x="94" y="142" width="45" height="6" rx="1.5" fill="#06b6d4"
        initial={{ width: 0 }} animate={{ width: 45 }} transition={{ delay: 1.2, duration: 0.8 }} />
      <motion.rect x="142" y="142" width="28" height="6" rx="1.5" fill="#3b82f6"
        initial={{ width: 0 }} animate={{ width: 28 }} transition={{ delay: 1.5, duration: 0.4 }} />

      {/* Timeline Audio Track (Animated Waves) */}
      <motion.rect x="56" y="153" width="117" height="8" rx="1.5" fill="#1e293b"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }} />
      {Array.from({ length: 18 }).map((_, i) => (
         <motion.rect key={`audio-${i}`} x={58 + i * 6.3} y="154" width="3" height="6" rx="1" fill="#ec4899" opacity="0.8"
           animate={{ height: [2, 6, 2], y: [2, 0, 2] }} 
           transition={{ repeat: Infinity, duration: 0.4 + Math.random() * 0.4, delay: i * 0.05 }} />
      ))}

      {/* Scrubber / Playhead */}
      <motion.g animate={{ x: [0, 80, 0] }} transition={{ repeat: Infinity, duration: 4, ease: 'linear' }}>
        <motion.line x1="75" y1="45" x2="75" y2="165" stroke="#ef4444" strokeWidth="1" opacity="0.7" />
        <motion.polygon points="71,138 79,138 75,142" fill="#ef4444" />
      </motion.g>

      {/* Recording / Live indicator */}
      <motion.circle cx="168" cy="53" r="3.5" fill="#ef4444"
        animate={{ opacity: [1, 0, 1] }} transition={{ repeat: Infinity, duration: 1 }} />
    </svg>
  ),
  'brand-shoot': (
    <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
      {/* Floating Brand Icons */}
      <motion.g animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 4 }}>
        {/* Canon Logo style */}
        <g transform="translate(145, 10)">
          <rect width="40" height="16" rx="4" fill="#ffffff" />
          <text x="4" y="12" fill="#ef4444" fontSize="10" fontFamily="serif" fontWeight="900">Canon</text>
        </g>
      </motion.g>

      {/* Camera Body Outer */}
      <motion.rect x="15" y="30" width="170" height="140" rx="12" fill="#0f172a" stroke="#ec4899" strokeWidth="1.5"
        initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }} />
      
      {/* Top Flash / Hot Shoe */}
      <motion.path d="M 80 30 L 85 20 L 115 20 L 120 30 Z" fill="#1e293b" />
      <motion.rect x="90" y="15" width="20" height="5" rx="2" fill="#334155" />
      
      {/* Viewfinder Screen */}
      <motion.rect x="25" y="45" width="150" height="110" rx="6" fill="#020617" stroke="#334155" strokeWidth="1" />
      
      {/* Grid Lines */}
      <line x1="75" y1="45" x2="75" y2="155" stroke="#334155" strokeWidth="0.5" strokeDasharray="4 2" />
      <line x1="125" y1="45" x2="125" y2="155" stroke="#334155" strokeWidth="0.5" strokeDasharray="4 2" />
      <line x1="25" y1="81" x2="175" y2="81" stroke="#334155" strokeWidth="0.5" strokeDasharray="4 2" />
      <line x1="25" y1="118" x2="175" y2="118" stroke="#334155" strokeWidth="0.5" strokeDasharray="4 2" />
      
      {/* Focus Brackets - Animated */}
      <motion.g animate={{ scale: [1, 1.1, 1], opacity: [0.5, 1, 0.5] }} transition={{ repeat: Infinity, duration: 2 }}>
        <path d="M 85 85 L 75 85 L 75 95" stroke="#8b5cf6" strokeWidth="1.5" fill="none" />
        <path d="M 115 85 L 125 85 L 125 95" stroke="#8b5cf6" strokeWidth="1.5" fill="none" />
        <path d="M 85 115 L 75 115 L 75 105" stroke="#8b5cf6" strokeWidth="1.5" fill="none" />
        <path d="M 115 115 L 125 115 L 125 105" stroke="#8b5cf6" strokeWidth="1.5" fill="none" />
        <rect x="98" y="98" width="4" height="4" fill="#ec4899" />
      </motion.g>

      {/* Recording / Live UI */}
      <motion.circle cx="35" cy="55" r="4" fill="#ef4444"
        animate={{ opacity: [1, 0, 1] }} transition={{ repeat: Infinity, duration: 1 }} />
      <text x="43" y="58" fill="#ef4444" fontSize="8" fontFamily="monospace">REC</text>

      {/* ISO / Shutter / Aperture indicators */}
      <text x="30" y="148" fill="#94a3b8" fontSize="7" fontFamily="monospace">ISO 400</text>
      <text x="80" y="148" fill="#94a3b8" fontSize="7" fontFamily="monospace">1/125</text>
      <text x="120" y="148" fill="#94a3b8" fontSize="7" fontFamily="monospace">f/2.8</text>

      {/* Battery */}
      <rect x="155" y="52" width="12" height="6" rx="1" stroke="#94a3b8" strokeWidth="1" fill="none" />
      <rect x="168" y="54" width="1" height="2" fill="#94a3b8" />
      <rect x="156" y="53" width="8" height="4" fill="#10b981" />

      {/* Flashing Capture Effect */}
      <motion.rect x="25" y="45" width="150" height="110" rx="6" fill="#ffffff"
        initial={{ opacity: 0 }} animate={{ opacity: [0, 0.8, 0, 0] }} transition={{ repeat: Infinity, duration: 4, times: [0, 0.05, 0.1, 1] }} pointerEvents="none" />
    </svg>
  ),
  'graphic-designing': (
    <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
      {/* Floating Brand Icons */}
      <motion.g animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 4 }}>
        {/* Photoshop */}
        <g transform="translate(170, 20)">
          <rect width="20" height="20" rx="4" fill="#001e36" stroke="#31a8ff" strokeWidth="1" />
          <text x="4" y="14" fill="#31a8ff" fontSize="10" fontFamily="sans-serif" fontWeight="bold">Ps</text>
        </g>
      </motion.g>
      <motion.g animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 3.5, delay: 1 }}>
        {/* Illustrator */}
        <g transform="translate(15, 160)">
          <rect width="20" height="20" rx="4" fill="#330000" stroke="#ff9a00" strokeWidth="1" />
          <text x="4" y="14" fill="#ff9a00" fontSize="10" fontFamily="sans-serif" fontWeight="bold">Ai</text>
        </g>
      </motion.g>
      <motion.g animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 4.5, delay: 2 }}>
        {/* Canva */}
        <g transform="translate(160, 160)">
          <rect width="22" height="22" rx="11" fill="#00c4cc" />
          <text x="5" y="16" fill="#ffffff" fontSize="14" fontFamily="sans-serif" fontWeight="bold">C</text>
        </g>
      </motion.g>

      {/* App Window */}
      <motion.rect x="10" y="20" width="180" height="160" rx="8" fill="#0f172a" stroke="#f97316" strokeWidth="1.5"
        initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} />
      
      {/* Top Menu */}
      <motion.path d="M 10 32 Q 10 20 20 20 L 180 20 Q 190 20 190 32 L 190 35 L 10 35 Z" fill="#1e293b" />
      <circle cx="20" cy="27" r="2.5" fill="#ef4444" />
      <circle cx="28" cy="27" r="2.5" fill="#eab308" />
      <circle cx="36" cy="27" r="2.5" fill="#10b981" />

      {/* Toolbar (Left) */}
      <rect x="15" y="40" width="15" height="135" rx="3" fill="#1e293b" />
      {[0,1,2,3,4,5].map(i => (
        <rect key={`tool-${i}`} x="18" y={45 + i*14} width="9" height="9" rx="2" fill={i === 1 ? "#f97316" : "#334155"} opacity={i === 1 ? 0.8 : 0.5} />
      ))}

      {/* Properties Panel (Right) */}
      <rect x="145" y="40" width="40" height="135" rx="3" fill="#1e293b" />
      <rect x="150" y="45" width="30" height="8" rx="2" fill="#334155" />
      <rect x="150" y="58" width="12" height="12" rx="2" fill="#f97316" />
      <rect x="165" y="58" width="12" height="12" rx="2" fill="#ef4444" />
      <rect x="150" y="75" width="30" height="4" rx="2" fill="#334155" />
      <rect x="150" y="85" width="20" height="4" rx="2" fill="#334155" />
      
      {/* Canvas / Artboard */}
      <motion.rect x="40" y="45" width="95" height="125" rx="4" fill="#ffffff" stroke="#334155" strokeWidth="1"
        initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.3 }} />
      
      {/* Design Elements on Canvas */}
      {/* Abstract Shapes animating */}
      <motion.circle cx="70" cy="90" r="20" fill="#f97316" opacity="0.8"
        animate={{ scale: [1, 1.1, 1], rotate: 180 }} transition={{ repeat: Infinity, duration: 4 }} />
      <motion.rect x="60" y="80" width="40" height="40" rx="8" fill="#ef4444" opacity="0.6"
        animate={{ rotate: [0, 90, 180, 270, 360] }} transition={{ repeat: Infinity, duration: 6, ease: "linear" }} />
      
      {/* Drawing Pen Tool Path */}
      <motion.path d="M 45 150 Q 60 120 85 140 T 125 120" stroke="#10b981" strokeWidth="2" fill="none"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }} />
      
      {/* Cursor */}
      <motion.g animate={{ x: [0, 20, 10, -10, 0], y: [0, -10, 20, 10, 0] }} transition={{ repeat: Infinity, duration: 5 }}>
        <polygon points="65,95 65,110 70,105 75,115 78,113 73,103 80,103" fill="#ffffff" stroke="#000000" strokeWidth="1" />
      </motion.g>
    </svg>
  ),
  'ai-content-creation': (
    <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
      {/* Floating Brand Icons */}
      <motion.g animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 4 }}>
        {/* ChatGPT */}
        <g transform="translate(165, 15)">
          <rect width="22" height="22" rx="11" fill="#10a37f" />
          <circle cx="11" cy="11" r="5" fill="none" stroke="#ffffff" strokeWidth="2" />
        </g>
      </motion.g>
      <motion.g animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 3.5, delay: 1 }}>
        {/* Gemini */}
        <g transform="translate(10, 155)">
          <rect width="22" height="22" rx="11" fill="#ffffff" />
          <text x="6" y="16" fill="#4285f4" fontSize="14" fontFamily="sans-serif">✦</text>
        </g>
      </motion.g>
      <motion.g animate={{ y: [0, -12, 0] }} transition={{ repeat: Infinity, duration: 5, delay: 2 }}>
        {/* Antigravity */}
        <g transform="translate(160, 155)">
          <rect width="26" height="26" rx="6" fill="#000000" stroke="#6366f1" strokeWidth="1.5" />
          <text x="4" y="18" fill="#6366f1" fontSize="11" fontFamily="sans-serif" fontWeight="bold">AG</text>
        </g>
      </motion.g>

      {/* Background Frame */}
      <motion.rect x="15" y="20" width="170" height="160" rx="10" fill="#0f172a" stroke="#10b981" strokeWidth="1.5"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }} />
      
      {/* Header */}
      <rect x="25" y="30" width="40" height="10" rx="3" fill="#10b981" opacity="0.2" />
      <rect x="25" y="45" width="150" height="1" fill="#334155" />

      {/* Neural Network Nodes */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
        <path d="M 40 80 L 70 65 L 100 80 L 70 95 Z" stroke="#3b82f6" strokeWidth="1" fill="none" opacity="0.5" />
        <path d="M 100 80 L 130 65 L 160 80 L 130 95 Z" stroke="#10b981" strokeWidth="1" fill="none" opacity="0.5" />
        <path d="M 70 95 L 100 110 L 130 95" stroke="#10b981" strokeWidth="1" fill="none" opacity="0.5" />
        <path d="M 100 80 L 100 110" stroke="#3b82f6" strokeWidth="1" fill="none" opacity="0.5" />

        {[
          {x: 40, y: 80, c: "#3b82f6"}, {x: 70, y: 65, c: "#3b82f6"}, {x: 70, y: 95, c: "#10b981"},
          {x: 100, y: 80, c: "#10b981"}, {x: 100, y: 110, c: "#10b981"}, 
          {x: 130, y: 65, c: "#10b981"}, {x: 130, y: 95, c: "#10b981"}, {x: 160, y: 80, c: "#3b82f6"}
        ].map((node, i) => (
          <motion.circle key={i} cx={node.x} cy={node.y} r="3" fill={node.c}
            animate={{ scale: [1, 1.5, 1], opacity: [0.6, 1, 0.6] }} transition={{ repeat: Infinity, duration: 1.5, delay: i * 0.2 }} />
        ))}
      </motion.g>

      {/* Prompt Input Box */}
      <rect x="25" y="130" width="150" height="20" rx="4" fill="#1e293b" />
      <motion.rect x="30" y="138" width="2" height="10" fill="#10b981"
        animate={{ opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 0.8 }} />
      <motion.rect x="35" y="140" width="60" height="4" rx="2" fill="#94a3b8"
        initial={{ width: 0 }} animate={{ width: 60 }} transition={{ repeat: Infinity, duration: 3, repeatType: 'reverse' }} />

      {/* Generating Content Blocks */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}>
        <motion.rect x="25" y="155" width="110" height="6" rx="3" fill="#3b82f6" opacity="0.6"
          style={{ originX: 0 }}
          initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ repeat: Infinity, duration: 2 }} />
        <motion.rect x="25" y="165" width="140" height="6" rx="3" fill="#10b981" opacity="0.6"
          style={{ originX: 0 }}
          initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ repeat: Infinity, duration: 2.5, delay: 0.5 }} />
      </motion.g>
    </svg>
  ),
  'meta-ads': (
    <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
      {/* Floating Brand Icons */}
      <motion.g animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 4 }}>
        <g transform="translate(145, 10)">
          <rect width="42" height="22" rx="11" fill="#0668E1" />
          <text x="7" y="15" fill="#ffffff" fontSize="10" fontFamily="sans-serif" fontWeight="bold">Meta</text>
        </g>
      </motion.g>

      {/* Dashboard Window */}
      <motion.rect x="15" y="20" width="170" height="160" rx="8" fill="#0f172a" stroke="#6366f1" strokeWidth="1.5"
        initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} />
      
      {/* Header */}
      <rect x="15" y="20" width="170" height="20" rx="8" fill="#1e293b" />
      <rect x="15" y="30" width="170" height="10" fill="#1e293b" />
      <circle cx="165" cy="30" r="5" fill="#334155" />
      
      {/* Mini Stat Cards */}
      {[0, 1, 2].map(i => (
        <motion.rect key={`card-${i}`} x={25 + i*55} y="50" width="40" height="25" rx="4" fill="#1e293b"
           initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + i*0.1 }} />
      ))}
      {/* Card Content Highlights */}
      <motion.rect x="30" y="65" width="20" height="4" rx="2" fill="#10b981" initial={{ width: 0 }} animate={{ width: 20 }} transition={{ delay: 0.6 }} />
      <motion.rect x="85" y="65" width="25" height="4" rx="2" fill="#8b5cf6" initial={{ width: 0 }} animate={{ width: 25 }} transition={{ delay: 0.7 }} />
      <motion.rect x="140" y="65" width="15" height="4" rx="2" fill="#ef4444" initial={{ width: 0 }} animate={{ width: 15 }} transition={{ delay: 0.8 }} />

      {/* Main Graph Area */}
      <motion.rect x="25" y="90" width="150" height="75" rx="6" fill="#020617" stroke="#334155" strokeWidth="1"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} />
      
      {/* Grid Lines */}
      <line x1="25" y1="115" x2="175" y2="115" stroke="#1e293b" strokeWidth="1" />
      <line x1="25" y1="140" x2="175" y2="140" stroke="#1e293b" strokeWidth="1" />
      
      {/* Animated Bar Chart */}
      {[40, 60, 30, 80, 50, 90, 70].map((h, i) => (
        <motion.rect key={`bar-${i}`} x={35 + i*20} y={165 - h * 0.6} width="10" height={h * 0.6} rx="2" fill="#6366f1" opacity="0.8"
           initial={{ height: 0, y: 165 }} animate={{ height: h * 0.6, y: 165 - h * 0.6 }} transition={{ duration: 0.8, delay: 0.6 + i*0.1 }} />
      ))}
      
      {/* Animated Trend Line */}
      <motion.path d="M 35 140 L 55 120 L 75 135 L 95 95 L 115 110 L 135 85 L 155 90 L 165 70" stroke="#a855f7" strokeWidth="2.5" fill="none"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.5, delay: 1, ease: "easeOut" }} />
      
      {/* Glowing Node on Trend Line */}
      <motion.circle cx="165" cy="70" r="4" fill="#ec4899"
        initial={{ scale: 0 }} animate={{ scale: [1, 1.5, 1], opacity: [0.8, 1, 0.8] }} transition={{ duration: 1.5, delay: 2.5, repeat: Infinity }} />
    </svg>
  ),
  'social-media-management': (
    <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
      <defs>
        <linearGradient id="ig-grad" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#f09433" />
          <stop offset="25%" stopColor="#e6683c" />
          <stop offset="50%" stopColor="#dc2743" />
          <stop offset="75%" stopColor="#cc2366" />
          <stop offset="100%" stopColor="#bc1888" />
        </linearGradient>
      </defs>

      {/* Floating Brand Icons */}
      <motion.g animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 4 }}>
        {/* Instagram */}
        <g transform="translate(15, 20)">
          <rect width="24" height="24" rx="6" fill="url(#ig-grad)" />
          <rect x="5" y="5" width="14" height="14" rx="4" stroke="#fff" strokeWidth="1.5" fill="none" />
          <circle cx="12" cy="12" r="3.5" stroke="#fff" strokeWidth="1.5" fill="none" />
          <circle cx="16.5" cy="7.5" r="1" fill="#fff" />
        </g>
      </motion.g>
      
      <motion.g animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 3.5, delay: 1 }}>
        {/* Facebook */}
        <g transform="translate(160, 150)">
          <rect width="24" height="24" rx="12" fill="#1877F2" />
          <text x="9" y="18" fill="#ffffff" fontSize="16" fontFamily="sans-serif" fontWeight="bold">f</text>
        </g>
      </motion.g>

      {/* Mobile Device Frame representing Social App */}
      <motion.rect x="60" y="10" width="80" height="170" rx="12" fill="#0f172a" stroke="#eab308" strokeWidth="2"
        initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.6 }} />
      
      {/* Phone Notch */}
      <rect x="90" y="12" width="20" height="4" rx="2" fill="#334155" />
      
      {/* App Header */}
      <circle cx="70" cy="25" r="5" fill="#334155" />
      <rect x="80" y="23" width="30" height="4" rx="2" fill="#eab308" opacity="0.6" />
      <rect x="65" y="35" width="70" height="1" fill="#334155" />

      {/* Feed Posts */}
      <motion.g initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3 }}>
        <rect x="65" y="45" width="70" height="60" rx="4" fill="#1e293b" />
        <circle cx="72" cy="52" r="3" fill="#334155" />
        <rect x="78" y="50" width="20" height="3" rx="1.5" fill="#334155" />
        <rect x="69" y="60" width="62" height="35" rx="2" fill="#f97316" opacity="0.5" />
        <rect x="69" y="99" width="40" height="2" rx="1" fill="#334155" />
      </motion.g>

      <motion.g initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5 }}>
        <rect x="65" y="115" width="70" height="60" rx="4" fill="#1e293b" />
        <circle cx="72" cy="122" r="3" fill="#334155" />
        <rect x="78" y="120" width="20" height="3" rx="1.5" fill="#334155" />
        <rect x="69" y="130" width="62" height="35" rx="2" fill="#06b6d4" opacity="0.5" />
      </motion.g>

      {/* Floating Interactions (Likes, Comments) */}
      <motion.g animate={{ y: [0, -20], opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 2, delay: 1 }}>
        <circle cx="140" cy="80" r="8" fill="#ef4444" />
        <path d="M 140 82 C 140 82 138 80 137 78 C 136 76 138 74 140 76 C 142 74 144 76 143 78 C 142 80 140 82 140 82 Z" fill="#ffffff" />
      </motion.g>
      
      <motion.g animate={{ y: [0, -20], opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 2.5, delay: 0.5 }}>
        <circle cx="50" cy="120" r="8" fill="#3b82f6" />
        <path d="M 47 118 L 53 118 L 53 121 L 49 121 L 47 123 Z" fill="#ffffff" />
      </motion.g>

      {/* Calendar/Schedule Icon Background */}
      <motion.rect x="150" y="30" width="30" height="30" rx="6" fill="#1e293b" stroke="#f97316" strokeWidth="1.5"
         animate={{ rotate: [0, 5, -5, 0] }} transition={{ repeat: Infinity, duration: 4 }} />
      <line x1="156" y1="26" x2="156" y2="34" stroke="#f97316" strokeWidth="2" strokeLinecap="round" />
      <line x1="174" y1="26" x2="174" y2="34" stroke="#f97316" strokeWidth="2" strokeLinecap="round" />
      <rect x="155" y="40" width="5" height="5" rx="1" fill="#eab308" />
      <rect x="165" y="40" width="5" height="5" rx="1" fill="#f97316" />
      <rect x="155" y="48" width="5" height="5" rx="1" fill="#ef4444" />
    </svg>
  ),
  'web-development': (
    <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
      {/* Floating Brand Icons */}
      <motion.g animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 4 }}>
        {/* Next.js */}
        <g transform="translate(15, 15)">
          <rect width="24" height="24" rx="12" fill="#ffffff" />
          <text x="7" y="16" fill="#000000" fontSize="12" fontFamily="sans-serif" fontWeight="bold">N</text>
        </g>
      </motion.g>
      
      <motion.g animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 3.5, delay: 0.5 }}>
        {/* Tailwind */}
        <g transform="translate(160, 15)">
          <rect width="24" height="24" rx="4" fill="#0f172a" stroke="#38bdf8" strokeWidth="1" />
          <text x="3" y="16" fill="#38bdf8" fontSize="12" fontFamily="sans-serif" fontWeight="bold">Tw</text>
        </g>
      </motion.g>

      <motion.g animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 4.5, delay: 1 }}>
        {/* HTML */}
        <g transform="translate(10, 150)">
          <rect width="24" height="24" rx="4" fill="#e34f26" />
          <text x="3" y="16" fill="#ffffff" fontSize="10" fontFamily="sans-serif" fontWeight="bold">H5</text>
        </g>
      </motion.g>

      <motion.g animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 5, delay: 1.5 }}>
        {/* CSS */}
        <g transform="translate(165, 155)">
          <rect width="24" height="24" rx="4" fill="#1572b6" />
          <text x="3" y="16" fill="#ffffff" fontSize="10" fontFamily="sans-serif" fontWeight="bold">C3</text>
        </g>
      </motion.g>

      {/* Code Editor Window */}
      <motion.rect x="10" y="30" width="180" height="140" rx="8" fill="#0f172a" stroke="#3b82f6" strokeWidth="1.5"
        initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }} />
      
      {/* Window Header */}
      <path d="M 10 38 Q 10 30 18 30 L 182 30 Q 190 30 190 38 L 190 45 L 10 45 Z" fill="#1e293b" />
      <circle cx="22" cy="37" r="3" fill="#ef4444" />
      <circle cx="32" cy="37" r="3" fill="#eab308" />
      <circle cx="42" cy="37" r="3" fill="#10b981" />
      
      {/* IDE Split Pane */}
      <line x1="90" y1="45" x2="90" y2="170" stroke="#1e293b" strokeWidth="2" />
      
      {/* Code Area (Left) */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
        {/* Animated typing code lines */}
        {[
          { y: 60, w: 30, c: "#a855f7" },
          { y: 72, w: 45, c: "#3b82f6" },
          { y: 84, w: 25, c: "#10b981" },
          { y: 96, w: 50, c: "#eab308" },
          { y: 108, w: 35, c: "#ef4444" },
          { y: 120, w: 20, c: "#a855f7" }
        ].map((line, i) => (
          <motion.rect key={`code-${i}`} x="18" y={line.y} width={line.w} height="4" rx="2" fill={line.c}
            initial={{ width: 0 }} animate={{ width: line.w }} transition={{ duration: 0.5, delay: 0.4 + i * 0.15 }} />
        ))}
        {/* Blinking Cursor */}
        <motion.rect x="42" y="118" width="2" height="8" fill="#ffffff"
          animate={{ opacity: [1, 0, 1] }} transition={{ repeat: Infinity, duration: 0.8 }} />
      </motion.g>

      {/* Browser Preview Area (Right) */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}>
        {/* Browser Top Bar */}
        <rect x="95" y="50" width="90" height="12" rx="2" fill="#1e293b" />
        <rect x="100" y="53" width="70" height="6" rx="3" fill="#0f172a" />
        
        {/* Built UI Elements */}
        <motion.rect x="100" y="70" width="80" height="30" rx="4" fill="#3b82f6" opacity="0.2"
          initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 0.2 }} transition={{ delay: 1.4 }} />
        <motion.rect x="105" y="75" width="40" height="6" rx="3" fill="#3b82f6"
          initial={{ width: 0 }} animate={{ width: 40 }} transition={{ delay: 1.6 }} />
        
        <motion.rect x="100" y="110" width="35" height="40" rx="4" fill="#10b981" opacity="0.2"
          initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 0.2 }} transition={{ delay: 1.7 }} />
        <motion.rect x="145" y="110" width="35" height="40" rx="4" fill="#a855f7" opacity="0.2"
          initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 0.2 }} transition={{ delay: 1.8 }} />
      </motion.g>

      {/* Floating Tech Logos (Abstract) */}
      <motion.circle cx="180" cy="20" r="10" fill="#06b6d4" opacity="0.4"
         animate={{ y: [0, -5, 0], scale: [1, 1.1, 1] }} transition={{ repeat: Infinity, duration: 3 }} />
      <motion.rect x="10" y="160" width="12" height="12" rx="2" fill="#eab308" opacity="0.4"
         animate={{ rotate: [0, 90, 180] }} transition={{ repeat: Infinity, duration: 4, ease: "linear" }} />
    </svg>
  ),
};

// ─── Animation variants ──────────────────────────────────────────────────────
const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };
const stagger = { visible: { transition: { staggerChildren: 0.1 } } };

export default function ServiceDetailClient({ service }: { service: ServiceData }) {
  const illustration = illustrations[service.slug] ?? illustrations['web-development'];

  return (
    <main style={{ minHeight: '100vh', background: '#111111', color: '#fff', overflowX: 'hidden' }}>

      {/* Hero */}
      <section style={{ position: 'relative', padding: '7rem 2rem 5rem', maxWidth: '1100px', margin: '0 auto' }}>
        {/* Glow orb */}
        <motion.div
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          style={{
            position: 'absolute', top: '-80px', left: '50%', transform: 'translateX(-50%)',
            width: '600px', height: '600px', borderRadius: '50%',
            background: `radial-gradient(circle, ${service.accentColor}22 0%, transparent 70%)`,
            filter: 'blur(60px)', pointerEvents: 'none',
          }}
        />

        {/* Back link */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
          <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: service.accentColor, fontWeight: 500, marginBottom: '3rem' }}>
            <ArrowLeft size={18} /> Back to Home
          </Link>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
          {/* Text side */}
          <motion.div variants={stagger} initial="hidden" animate="visible">
            <motion.p
              variants={fadeUp}
              style={{ fontSize: '0.85rem', fontWeight: 700, letterSpacing: '3px', color: service.accentColor, marginBottom: '1rem', textTransform: 'uppercase' }}
            >
              Mavora Digital — Service
            </motion.p>
            <motion.h1
              variants={fadeUp}
              style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 800, lineHeight: 1.1, marginBottom: '1.25rem', fontFamily: 'var(--font-display)' }}
            >
              {service.title}
            </motion.h1>
            <motion.p
              variants={fadeUp}
              style={{ fontSize: '1.2rem', color: service.accentColor, fontStyle: 'italic', marginBottom: '1.5rem' }}
            >
              {service.tagline}
            </motion.p>
            <motion.p
              variants={fadeUp}
              style={{ fontSize: '1rem', color: '#94a3b8', lineHeight: 1.75 }}
            >
              {service.description}
            </motion.p>
          </motion.div>

          {/* Illustration side */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85, x: 40 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            style={{
              background: 'rgba(255,255,255,0.03)',
              borderRadius: '28px',
              border: `1px solid ${service.accentColor}33`,
              padding: '2.5rem',
              aspectRatio: '1 / 1',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: `0 0 60px ${service.accentColor}22`,
            }}
          >
            {illustration}
          </motion.div>
        </div>
      </section>

      {/* Features grid */}
      <section style={{ maxWidth: '1100px', margin: '0 auto', padding: '3rem 2rem' }}>
        <motion.h2
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '2rem', fontFamily: 'var(--font-display)' }}
        >
          What&apos;s Included
        </motion.h2>

        <motion.div
          initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.12 } } }}
          style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.25rem' }}
        >
          {service.features.map((f) => (
            <motion.div
              key={f.label}
              variants={fadeUp}
              style={{
                background: '#181825', borderRadius: '18px', padding: '1.5rem',
                border: `1px solid ${service.accentColor}22`,
                display: 'flex', alignItems: 'flex-start', gap: '1rem',
              }}
            >
              <span style={{ fontSize: '2rem', lineHeight: 1 }}>{f.icon}</span>
              <div>
                <p style={{ fontWeight: 700, color: '#fff', marginBottom: '0.3rem' }}>{f.label}</p>
                <p style={{ fontSize: '0.85rem', color: '#64748b', lineHeight: 1.5 }}>{f.detail}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Process steps */}
      <section style={{ maxWidth: '1100px', margin: '0 auto', padding: '3rem 2rem 6rem' }}>
        <motion.h2
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '2rem', fontFamily: 'var(--font-display)' }}
        >
          How It Works
        </motion.h2>

        <div style={{ position: 'relative' }}>
          {/* Vertical line */}
          <motion.div
            initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            style={{
              position: 'absolute', left: '23px', top: '12px', bottom: '12px', width: '2px',
              background: `linear-gradient(to bottom, ${service.accentColor}, transparent)`,
              transformOrigin: 'top',
            }}
          />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', paddingLeft: '3.5rem', position: 'relative' }}>
            {service.steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.15, duration: 0.5 }}
                style={{ position: 'relative' }}
              >
                {/* Circle on the line */}
                <motion.div
                  initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }}
                  transition={{ delay: i * 0.15 + 0.1, type: 'spring' }}
                  style={{
                    position: 'absolute', left: '-3.45rem', top: '10px',
                    width: '18px', height: '18px', borderRadius: '50%',
                    background: service.accentColor,
                    boxShadow: `0 0 12px ${service.accentColor}88`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}
                >
                  <CheckCircle2 size={12} color="white" />
                </motion.div>

                <div style={{ background: '#181825', borderRadius: '16px', padding: '1.25rem 1.5rem', border: '1px solid rgba(255,255,255,0.04)' }}>
                  <p style={{ fontSize: '0.75rem', fontWeight: 700, color: service.accentColor, letterSpacing: '2px', marginBottom: '0.3rem' }}>STEP {step.number}</p>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.4rem' }}>{step.title}</h3>
                  <p style={{ fontSize: '0.875rem', color: '#64748b', lineHeight: 1.6 }}>{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: '#0d0e15', padding: '5rem 2rem', textAlign: 'center', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)', fontWeight: 800, marginBottom: '1rem', fontFamily: 'var(--font-display)' }}>
            Ready to get started with <span style={{ background: service.gradient, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{service.title}</span>?
          </h2>
          <p style={{ color: '#64748b', marginBottom: '2rem', fontSize: '1rem' }}>Let&apos;s talk about what we can build together.</p>
          <motion.a
            href="/"
            whileHover={{ scale: 1.05, boxShadow: `0 8px 30px ${service.accentColor}66` }}
            whileTap={{ scale: 0.97 }}
            style={{
              display: 'inline-block', padding: '0.9rem 2.5rem', borderRadius: '9999px',
              background: service.gradient, color: '#fff', fontWeight: 700,
              fontSize: '1rem', textDecoration: 'none',
            }}
          >
            Get in Touch →
          </motion.a>
        </motion.div>
      </section>
    </main>
  );
}
