import React from "react";
import { GlassCard, SectionWrapper, Logo } from "./Shared";
import { motion } from "motion/react";

export default function Motion() {
  return (
    <SectionWrapper id="motion" theme="dark">
      <div className="mb-12">
        <span className="text-sm text-[#FF8C00] font-bold tracking-widest uppercase mb-4 block">
          10 // Experience Layers
        </span>
        <h2 className="text-3xl md:text-5xl font-extrabold mb-4 text-white">
          Motion & Audio Branding
        </h2>
        <p className="text-slate-400 max-w-2xl text-lg">
          Our brand is not static. In digital products, motion and sound define
          agility and institutional trust in equal measure.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {/* PULSE CARD */}
        <div className="bg-[#050B14] border border-[#008A3C]/20 rounded-[2rem] p-8 flex flex-col items-center justify-center overflow-hidden relative group min-h-[320px] transition-colors duration-500 hover:border-[#008A3C]/40">
          <div className="absolute inset-0 bg-[#008A3C]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>

          <div className="relative w-full flex-1 flex items-center justify-center">
            {/* Ripples */}
            <motion.div
              animate={{ scale: [1, 2.8], opacity: [0.5, 0] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeOut" }}
              className="absolute w-12 h-12 rounded-full border border-[#008A3C]"
            />
            <motion.div
              animate={{ scale: [1, 2.2], opacity: [0.3, 0] }}
              transition={{
                duration: 2.5,
                delay: 0.8,
                repeat: Infinity,
                ease: "easeOut",
              }}
              className="absolute w-12 h-12 rounded-full border border-[#009EDB]"
            />
            <motion.div
              animate={{ scale: [1, 1.8], opacity: [0.2, 0] }}
              transition={{
                duration: 2.5,
                delay: 1.6,
                repeat: Infinity,
                ease: "easeOut",
              }}
              className="absolute w-12 h-12 rounded-full bg-[#008A3C]/10"
            />

            {/* Core */}
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#008A3C] to-[#00C853] shadow-[0_0_30px_rgba(0,138,60,0.6)] relative z-10 flex items-center justify-center backdrop-blur-md">
              <div className="w-6 h-6 rounded-full bg-white/30 blur-[2px]"></div>
            </div>
          </div>

          <span className="relative mt-8 z-10 px-6 py-2 rounded-full border border-[#008A3C]/30 bg-[#008A3C]/10 text-[10px] font-bold tracking-[0.2em] uppercase text-[#008A3C] shadow-[0_0_20px_rgba(0,138,60,0.15)] ring-1 ring-inset ring-white/10 backdrop-blur-md transition-colors group-hover:bg-[#008A3C]/20">
            Pulse
          </span>
        </div>

        {/* MORPH CARD */}
        <div className="bg-[#050B14] border border-[#FF8C00]/20 rounded-[2rem] p-8 flex flex-col items-center justify-center overflow-hidden relative group min-h-[320px] transition-colors duration-500 hover:border-[#FF8C00]/40">
          <div className="absolute inset-0 bg-[#FF8C00]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>

          <div className="relative w-full flex-1 flex items-center justify-center">
            <motion.div
              animate={{
                borderRadius: [
                  "60% 40% 30% 70% / 60% 30% 70% 40%",
                  "30% 70% 70% 30% / 30% 30% 70% 70%",
                  "50% 50% 20% 80% / 25% 80% 20% 75%",
                  "60% 40% 30% 70% / 60% 30% 70% 40%",
                ],
              }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="w-24 h-24 bg-[#FF4500] group-hover:bg-[#FF5500] transition-colors duration-500 relative z-10 flex items-center justify-center"
            />
          </div>

          <span className="relative mt-8 z-10 px-6 py-2 rounded-full border border-[#FF8C00]/30 bg-[#FF8C00]/10 text-[10px] font-bold tracking-[0.2em] uppercase text-[#FF8C00] shadow-[0_0_20px_rgba(255,140,0,0.15)] ring-1 ring-inset ring-white/10 backdrop-blur-md transition-colors group-hover:bg-[#FF8C00]/20">
            Morph
          </span>
        </div>

        {/* LEVITATE CARD */}
        <div className="bg-[#050B14] border border-[#009EDB]/30 rounded-[2rem] p-8 flex flex-col items-center justify-center overflow-hidden relative group min-h-[320px] transition-colors duration-500 hover:border-[#009EDB]/50">
          <div className="absolute inset-0 opacity-40 group-hover:opacity-70 transition-opacity duration-1000">
            <div className="absolute top-1/4 left-1/4 w-1/3 h-1/3 bg-[#009EDB] blur-[80px] rounded-full opacity-40"></div>
            <div className="absolute bottom-1/4 right-1/4 w-1/3 h-1/3 bg-[#008A3C] blur-[80px] rounded-full opacity-20"></div>
          </div>

          <div className="relative w-full flex-1 flex items-center justify-center perspective-[1200px] mt-4">
            {/* Inner Orbiting Rings */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <motion.div
                animate={{ rotateZ: [0, 360], rotateX: [70, 70] }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                className="absolute w-[220px] h-[220px] rounded-full border border-[#4DC8F0]/30"
                style={{ transformStyle: "preserve-3d" }}
              >
                <div className="w-1.5 h-1.5 bg-[#4DC8F0] rounded-full absolute top-[15%] left-[15%] shadow-[0_0_10px_#4DC8F0]" />
              </motion.div>

              <motion.div
                animate={{ rotateZ: [360, 0], rotateY: [70, 70] }}
                transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
                className="absolute w-[260px] h-[260px] rounded-full border border-[#FF8C00]/20"
                style={{ transformStyle: "preserve-3d" }}
              >
                <div className="w-2 h-2 bg-[#FF8C00] rounded-full absolute bottom-[15%] right-[15%] shadow-[0_0_12px_#FF8C00]" />
              </motion.div>
            </div>

            {/* Levitating Object */}
            <motion.div
              animate={{
                y: [-10, 10, -10],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative z-10 w-full flex flex-col items-center"
            >
              <motion.div
                animate={{
                  rotateX: [15, -10, 15],
                  rotateY: [-10, 15, -10],
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                style={{ transformStyle: "preserve-3d" }}
                className="relative w-32 h-32 mb-4 flex items-center justify-center"
              >
                {/* Bright Luminous Halo to highlight black shapes */}
                <div
                  className="absolute inset-0 bg-white blur-[25px] rounded-full opacity-60 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ transform: "translateZ(-20px)" }}
                ></div>

                {/* Floating Bright Ring */}
                <motion.div
                  animate={{ rotateZ: [0, 360] }}
                  transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute inset-[-5px] border-[2px] border-white/40 rounded-full border-dashed opacity-70"
                  style={{ transform: "translateZ(0px)" }}
                ></motion.div>

                {/* Solid Bright Core Platform */}
                <div
                  className="absolute inset-4 rounded-full bg-gradient-to-tr from-[#E6F4F1] to-white shadow-[0_0_30px_rgba(255,255,255,1),inset_0_4px_10px_rgba(0,158,219,0.1)] border border-white"
                  style={{ transform: "translateZ(10px)" }}
                ></div>

                {/* Logo container */}
                <div
                  className="absolute inset-0 flex items-center justify-center p-7 scale-110"
                  style={{ transform: "translateZ(30px)" }}
                >
                  <Logo className="w-full h-full drop-shadow-[0_8px_12px_rgba(0,0,0,0.5)]" />
                </div>
              </motion.div>

              {/* Shadow */}
              <motion.div
                animate={{ scale: [0.8, 1.2, 0.8], opacity: [0.2, 0.5, 0.2] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="w-16 h-1.5 bg-[#009EDB]/80 blur-[6px] rounded-[100%]"
              ></motion.div>
            </motion.div>
          </div>

          <span className="relative mt-8 z-10 px-6 py-2 rounded-full border border-[#4DC8F0]/30 bg-[#4DC8F0]/10 text-[10px] font-bold tracking-[0.2em] uppercase text-[#4DC8F0] shadow-[0_0_20px_rgba(77,200,240,0.15)] ring-1 ring-inset ring-white/10 backdrop-blur-md transition-colors group-hover:bg-[#4DC8F0]/20">
            Levitate
          </span>
        </div>

        {/* SPIN CARD */}
        <div className="bg-[#050B14] border border-[#009EDB]/20 rounded-[2rem] p-8 flex flex-col items-center justify-center overflow-hidden relative group min-h-[320px] transition-colors duration-500 hover:border-[#009EDB]/40">
          <div className="absolute inset-0 bg-[#009EDB]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>

          <div className="relative flex-1 flex flex-col items-center justify-center w-full">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
              className="relative w-32 h-32 rounded-full"
              style={{
                background:
                  "conic-gradient(from -90deg, #FF8C00 0%, #8CC63F 25%, #008A3C 50%, #009EDB 75%, #009EDB 85%, #FF8C00 100%)",
                maskImage:
                  "radial-gradient(closest-side at center, transparent 86%, black 88%)",
                WebkitMaskImage:
                  "radial-gradient(closest-side at center, transparent 86%, black 88%)",
              }}
            />
          </div>

          <span className="relative mt-8 z-10 px-6 py-2 rounded-full border border-[#009EDB]/30 bg-[#009EDB]/10 text-[10px] font-bold tracking-[0.2em] uppercase text-[#009EDB] shadow-[0_0_20px_rgba(0,158,219,0.15)] ring-1 ring-inset ring-white/10 backdrop-blur-md transition-colors group-hover:bg-[#009EDB]/20">
            Spin
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
        {/* ECHO CARD */}
        <div className="bg-[#050B14] border border-white/10 rounded-[2rem] p-8 flex flex-col items-center justify-center overflow-hidden relative group min-h-[320px] transition-colors duration-500 hover:border-white/20">
          <div className="relative flex-1 flex flex-col items-center justify-center w-full">
            <div className="relative w-16 h-16 flex items-center justify-center">
              {[0, 1, 2, 3].map((i) => (
                <motion.div
                  key={i}
                  animate={{
                    scale: [0.5, 4],
                    opacity: [0.8, 0],
                    borderWidth: [2, 0.5],
                  }}
                  transition={{
                    duration: 3,
                    delay: i * 0.75,
                    repeat: Infinity,
                    ease: "easeOut",
                  }}
                  className="absolute inset-0 rounded-full border border-white/50"
                />
              ))}
              <div className="w-3 h-3 bg-white rounded-full shadow-[0_0_15px_white] z-10"></div>
            </div>
          </div>
          <span className="relative mt-8 z-10 px-6 py-2 rounded-full border border-white/20 bg-white/5 text-[10px] font-bold tracking-[0.2em] uppercase text-white/70 shadow-[0_0_10px_rgba(255,255,255,0.02)] ring-1 ring-inset ring-white/10 backdrop-blur-md transition-all group-hover:bg-white/10 group-hover:text-white">
            Echo
          </span>
        </div>

        {/* FLOW CARD */}
        <div className="bg-[#050B14] border border-[#009EDB]/20 rounded-[2rem] p-8 flex flex-col items-center justify-center overflow-hidden relative group min-h-[320px] transition-colors duration-500 hover:border-[#009EDB]/40">
          <div className="absolute inset-0 bg-gradient-to-t from-[#009EDB]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>

          <div className="relative flex-1 flex flex-col items-center justify-center w-full">
            <div className="relative w-24 h-24 flex items-center justify-center overflow-hidden rounded-full border border-[#009EDB]/30 bg-[#009EDB]/5 shadow-[inset_0_0_20px_rgba(0,158,219,0.2)]">
              <motion.div
                animate={{ y: ["0%", "-50%", "-100%"] }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                className="absolute inset-[-100%] w-[300%] opacity-40 mix-blend-screen"
              >
                <svg
                  viewBox="0 0 200 200"
                  className="w-full h-full fill-[#009EDB]"
                >
                  <path d="M 0 100 Q 50 50 100 100 T 200 100 L 200 200 L 0 200 Z" />
                  <path
                    d="M 0 150 Q 50 100 100 150 T 200 150 L 200 300 L 0 300 Z"
                    fill="#4DC8F0"
                  />
                </svg>
              </motion.div>

              <motion.div
                animate={{ y: ["-20%", "-70%", "-120%"] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "linear",
                  delay: 0.5,
                }}
                className="absolute inset-[-100%] w-[300%] opacity-30 mix-blend-screen"
              >
                <svg
                  viewBox="0 0 200 200"
                  className="w-full h-full fill-[#008A3C]/80"
                >
                  <path d="M 0 100 Q 50 150 100 100 T 200 100 L 200 200 L 0 200 Z" />
                </svg>
              </motion.div>

              <div className="absolute inset-0 rounded-full shadow-[inset_0_5px_15px_rgba(255,255,255,0.1),inset_0_-10px_20px_rgba(0,0,0,0.8)] backdrop-blur-[2px]"></div>
            </div>
          </div>

          <span className="relative mt-8 z-10 px-6 py-2 rounded-full border border-[#009EDB]/30 bg-[#009EDB]/10 text-[10px] font-bold tracking-[0.2em] uppercase text-[#009EDB] shadow-[0_0_20px_rgba(0,158,219,0.15)] ring-1 ring-inset ring-white/10 backdrop-blur-md transition-colors group-hover:bg-[#009EDB]/20">
            Flow
          </span>
        </div>

        {/* IGNITE CARD */}
        <div className="bg-[#050B14] border border-[#FF5E00]/20 rounded-[2rem] p-8 flex flex-col items-center justify-center overflow-hidden relative group min-h-[320px] transition-colors duration-500 hover:border-[#FF5E00]/40">
          <div className="absolute inset-0 bg-[#FF5E00]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>

          <div className="relative flex-1 flex flex-col items-center justify-center w-full">
            <div className="relative w-16 h-16 flex items-center justify-center">
              <div className="absolute w-12 h-12 bg-[#FF5E00]/50 blur-xl rounded-full"></div>
              <div className="w-4 h-4 bg-[#FF8C00] rounded-full shadow-[0_0_20px_#FF8C00]"></div>

              {/* Particles */}
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={{
                    y: [0, -60 - Math.random() * 40],
                    x: [0, (Math.random() - 0.5) * 50],
                    opacity: [0, 1, 0],
                    scale: [0, 1.5, 0],
                  }}
                  transition={{
                    duration: 1.5 + Math.random(),
                    repeat: Infinity,
                    delay: Math.random() * 2,
                    ease: "easeOut",
                  }}
                  className="absolute w-1.5 h-1.5 rounded-full bg-gradient-to-t from-[#FF5E00] to-[#FFD700] blur-[1px]"
                />
              ))}
            </div>
          </div>

          <span className="relative mt-8 z-10 px-6 py-2 rounded-full border border-[#FF5E00]/30 bg-[#FF5E00]/10 text-[10px] font-bold tracking-[0.2em] uppercase text-[#FF5E00] shadow-[0_0_20px_rgba(255,94,0,0.15)] ring-1 ring-inset ring-white/10 backdrop-blur-md transition-colors group-hover:bg-[#FF5E00]/20">
            Ignite
          </span>
        </div>

        {/* SHIFT CARD */}
        <div className="bg-[#050B14] border border-[#008A3C]/20 rounded-[2rem] p-8 flex flex-col items-center justify-center overflow-hidden relative group min-h-[320px] transition-colors duration-500 hover:border-[#008A3C]/40">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,138,60,0.1),transparent_60%)] opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>

          <div className="relative flex-1 flex flex-col items-center justify-center w-full perspective-[800px]">
            <motion.div
              animate={{
                rotateX: [20, 60, 20],
                rotateY: [-20, 20, -20],
                rotateZ: [0, 90, 0],
              }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
              className="relative w-28 h-28 transform-style-preserve-3d"
            >
              {/* 3D Wireframe Box */}
              <div
                className="absolute inset-0 border-2 border-[#008A3C]/40 rounded-xl"
                style={{ transform: "translateZ(20px)" }}
              ></div>
              <div
                className="absolute inset-0 border-2 border-[#008A3C]/20 rounded-xl"
                style={{ transform: "translateZ(-20px)" }}
              ></div>

              <div
                className="absolute top-0 left-0 w-full border-t-2 border-[#008A3C]/30"
                style={{
                  transform: "rotateX(90deg) translateZ(14px) translateY(-50%)",
                  transformOrigin: "top",
                }}
              ></div>
              <div
                className="absolute bottom-0 left-0 w-full border-b-2 border-[#008A3C]/30"
                style={{
                  transform: "rotateX(-90deg) translateZ(14px) translateY(50%)",
                  transformOrigin: "bottom",
                }}
              ></div>
              <div
                className="absolute top-0 left-0 h-full border-l-2 border-[#008A3C]/30"
                style={{
                  transform:
                    "rotateY(-90deg) translateZ(14px) translateX(-50%)",
                  transformOrigin: "left",
                }}
              ></div>
              <div
                className="absolute top-0 right-0 h-full border-r-2 border-[#008A3C]/30"
                style={{
                  transform: "rotateY(90deg) translateZ(14px) translateX(50%)",
                  transformOrigin: "right",
                }}
              ></div>

              {/* Inner Glowing Core */}
              <motion.div
                animate={{ scale: [0.8, 1.2, 0.8], opacity: [0.5, 1, 0.5] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute inset-0 m-auto w-8 h-8 bg-[#00C853] rounded-full blur-[10px]"
              ></motion.div>
            </motion.div>
          </div>

          <span className="relative mt-8 z-10 px-6 py-2 rounded-full border border-[#008A3C]/30 bg-[#008A3C]/10 text-[10px] font-bold tracking-[0.2em] uppercase text-[#008A3C] shadow-[0_0_20px_rgba(0,138,60,0.15)] ring-1 ring-inset ring-white/10 backdrop-blur-md transition-colors group-hover:bg-[#008A3C]/20">
            Shift
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <GlassCard>
          <h3 className="text-sm font-bold text-[#008A3C] mb-4">
            The Pulse Animation
          </h3>
          <p className="text-xs text-slate-400">
            "Breathing" animation — 1.2s ease-in-out scale shift. Used for
            loading states and success confirmations.
          </p>
        </GlassCard>
        <GlassCard>
          <h3 className="text-sm font-bold text-[#FF8C00] mb-4">
            Success State
          </h3>
          <p className="text-xs text-slate-400">
            Rising 3-note chime on success — light and optimistic. Neutral
            two-note staccato for alerts. Calm but clear.
          </p>
        </GlassCard>
        <GlassCard>
          <h3 className="text-sm font-bold text-[#009EDB] mb-4">
            Sonic Mnemonic
          </h3>
          <p className="text-xs text-slate-400">
            2.5s brand sound — opens with a soft Sudanese wind recording, closes
            with a digital ping. Heritage meets the future.
          </p>
        </GlassCard>
      </div>
    </SectionWrapper>
  );
}
