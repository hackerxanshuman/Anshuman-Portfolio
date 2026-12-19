
"use client";

import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Sparkles,
  Download,
} from "lucide-react";

const technologies = [
  "ARTIFICIAL INTELLIGENCE",
  "MACHINE LEARNING",
  "DATA ANALYTICS",
];

export default function Hero() {
  return (
    <section
      id="home"
      className="grid-lines relative flex min-h-screen items-center overflow-hidden bg-[#080808] pt-28"
    >
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-600/10 blur-[130px]" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-violet-600/10 blur-[130px]" />

      <div className="container-main relative z-10 grid w-full items-center gap-12 py-16 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-8 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>

            <span className="text-xs tracking-widest text-neutral-300">
              AI & DATA SCIENCE GRADUATE · 2026
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="max-w-3xl text-5xl font-semibold leading-[1.08] tracking-[-0.06em] sm:text-7xl lg:text-[78px]"
          >
            Turning
            <br />
            Data Into
            <br />
            <span className="bg-gradient-to-r from-neutral-400 via-white to-blue-400 bg-clip-text text-transparent">
              Intelligent Solutions.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="mt-8 max-w-xl text-base leading-8 text-neutral-400 md:text-lg"
          >
            I'm Anshuman Gudhewar, an Artificial Intelligence and Data Science
            graduate interested in Machine Learning, Python, and Data Analytics.
            I enjoy solving problems with data and building practical AI
            applications while continuously expanding my skills.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-9 flex flex-wrap gap-4"
          >
            <a
              href="#projects"
              className="group flex items-center gap-3 rounded-sm border border-blue-400/50 bg-blue-500/10 px-6 py-4 text-sm font-semibold text-white transition-all duration-300 hover:border-blue-300 hover:bg-blue-500/20 hover:shadow-[0_0_30px_rgba(59,130,246,0.2)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-400"
            >
              <span>View My Projects</span>
              <ArrowUpRight
                size={17}
                className="text-blue-300 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>

            <a
              href="/Resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 rounded-sm border border-white/30 bg-white/[0.03] px-6 py-4 text-sm font-medium text-white transition-all duration-300 hover:border-white hover:bg-white hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
            >
              <Download size={17} />
              Download Resume
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-10 flex flex-wrap gap-x-5 gap-y-3 text-[10px] tracking-[0.2em] text-neutral-500"
          >
            {technologies.map((item) => (
              <span key={item} className="flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-blue-400" />
                {item}
              </span>
            ))}
          </motion.div>

          <div className="mt-12 flex gap-6 border-t border-white/10 pt-6 text-sm text-neutral-400">
            <a
              href="https://github.com/hackerxanshuman"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 transition hover:text-white"
            >
              <span className="text-lg font-bold">GH</span>
              GitHub ↗
            </a>

            <a
              href="https://www.linkedin.com/in/anshuman-gudhewar-38a88b382/"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 transition hover:text-white"
            >
              <span className="text-sm font-bold">in</span>
              LinkedIn ↗
            </a>
          </div>
        </div>

        {/* Animated AI visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.3 }}
          className="relative mx-auto flex aspect-square w-full max-w-[490px] items-center justify-center"
        >
          <div className="absolute inset-[5%] rounded-full border border-white/[0.08]" />

          <div className="absolute inset-[13%] animate-[spin_45s_linear_infinite] rounded-full border border-dashed border-blue-400/20" />

          <div className="absolute inset-[23%] rounded-full border border-violet-400/20" />

          <div className="absolute inset-[13%] animate-[spin_18s_linear_infinite]">
            <span className="absolute left-1/2 top-0 h-3 w-3 rounded-full bg-blue-400 shadow-[0_0_25px_#60a5fa]" />
            <span className="absolute bottom-[10%] right-[5%] h-2 w-2 rounded-full bg-violet-400 shadow-[0_0_20px_#a78bfa]" />
          </div>

          <div className="absolute inset-[23%] animate-[spin_25s_linear_infinite_reverse]">
            <span className="absolute right-0 top-1/2 h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_20px_#67e8f9]" />
          </div>

          <motion.div
            animate={{ y: [0, -12, 0], scale: [1, 1.035, 1] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="relative flex h-[48%] w-[48%] items-center justify-center rounded-full border border-blue-300/20 bg-gradient-to-br from-blue-500/20 via-violet-500/10 to-black shadow-[0_0_80px_rgba(59,130,246,0.18)]"
          >
            <div className="absolute inset-3 rounded-full border border-white/10" />
            <div className="absolute inset-7 rounded-full bg-blue-400/10 blur-2xl" />

            <div className="relative text-center">
              <Sparkles size={48} strokeWidth={1} className="mx-auto text-blue-200" />
              <p className="mt-4 text-xs font-semibold tracking-[0.35em] text-white">
                AI
              </p>
              <p className="mt-1 text-[9px] tracking-[0.2em] text-neutral-400">
                DATA · MODELS · INTELLIGENCE
              </p>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, -9, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute left-0 top-[20%] rounded-lg border border-white/10 bg-[#111]/90 p-4 shadow-xl backdrop-blur-xl"
          >
            <p className="text-[9px] tracking-widest text-neutral-500">
              CORE INTEREST
            </p>
            <p className="mt-2 text-sm text-white">Machine Learning</p>
            <div className="mt-2 h-1 w-24 overflow-hidden rounded-full bg-white/10">
              <div className="h-full w-2/3 rounded-full bg-blue-400" />
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-[18%] right-0 rounded-lg border border-white/10 bg-[#111]/90 p-4 shadow-xl backdrop-blur-xl"
          >
            <p className="text-[9px] tracking-widest text-neutral-500">
              TECHNOLOGY
            </p>
            <p className="mt-2 text-sm text-white">Python · Data · AI</p>
            <p className="mt-1 text-[10px] text-blue-300">
              Building & learning ↗
            </p>
          </motion.div>

          <div className="absolute bottom-[2%] left-1/2 -translate-x-1/2 text-[9px] tracking-[0.35em] text-neutral-600">
            EXPLORING WHAT'S NEXT
          </div>
        </motion.div>
      </div>

      <a
        href="#about"
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-[10px] tracking-[0.25em] text-neutral-500 transition hover:text-white md:flex"
      >
        SCROLL TO EXPLORE <ArrowDown size={14} />
      </a>
    </section>
  );
}
