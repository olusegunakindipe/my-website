"use client";
import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { education, experience, stats } from "../data";
import { REVEAL_VIEWPORT } from "@/lib/motion";

const Experience = () => {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 60%"],
  });
  const lineFill = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <section
      id="experience"
      className="py-24 lg:py-32 relative overflow-hidden mesh-gradient"
    >
      <div className="container max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={REVEAL_VIEWPORT}
          className="max-w-2xl mb-14 lg:mb-16"
        >
          <h2 className="font-game-body text-blue-400 font-semibold mb-4 uppercase tracking-[0.3em] text-sm">
            Career
          </h2>
          <h3 className="font-game text-3xl lg:text-[2.75rem] font-black uppercase leading-tight text-white mb-5">
            Experience
          </h3>
          <p className="text-white/70 text-lg leading-relaxed">
            6+ years building scalable, high-performance web applications across
            ed-tech, logistics, IoT, and Web3.
          </p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-20 lg:mb-24">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={REVEAL_VIEWPORT}
              transition={{ delay: i * 0.1 }}
              className="glass-dark relative overflow-hidden rounded-3xl border border-white/5 p-6 lg:p-8"
            >
              <div className="absolute -top-10 -right-10 h-28 w-28 glow-blue-10" />
              <div className="font-game text-4xl lg:text-5xl font-black text-blue-400 [text-shadow:0_0_24px_rgba(59,130,246,0.45)] mb-3">
                {stat.value}
              </div>
              <div className="font-game-body text-sm lg:text-base font-semibold uppercase tracking-[0.12em] text-white/70 leading-snug">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Timeline */}
        <div ref={timelineRef} className="relative">
          <div className="absolute left-[7px] lg:left-[calc(14rem+7px)] top-2 bottom-2 w-[2px] bg-white/10 rounded-full" />
          <motion.div
            style={{ scaleY: lineFill }}
            className="absolute left-[7px] lg:left-[calc(14rem+7px)] top-2 bottom-2 w-[2px] origin-top rounded-full bg-gradient-to-b from-blue-500 via-cyan-400 to-blue-600 shadow-[0_0_12px_rgba(59,130,246,0.8)]"
          />

          <ol className="space-y-10 lg:space-y-12">
            {experience.map((job, i) => (
              <motion.li
                key={`${job.company}-${job.period}`}
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={REVEAL_VIEWPORT}
                transition={{ duration: 0.6, delay: 0.05 * i }}
                className="relative grid lg:grid-cols-[14rem_1fr] gap-3 lg:gap-0 pl-10 lg:pl-0"
              >
                {/* Period (desktop: left rail) */}
                <div className="lg:pr-9 lg:pt-7 lg:text-right">
                  <span className="font-game-body whitespace-nowrap text-sm lg:text-[0.95rem] font-semibold uppercase tracking-[0.1em] text-blue-400">
                    {job.period}
                  </span>
                </div>

                {/* Node */}
                <span className="absolute left-0 top-1.5 lg:left-[14rem] lg:top-8 flex h-4 w-4 items-center justify-center">
                  {job.current && (
                    <span className="absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-60 animate-ping" />
                  )}
                  <span
                    className={`relative inline-flex h-4 w-4 rounded-full border-2 ${
                      job.current
                        ? "border-blue-300 bg-blue-500 shadow-[0_0_14px_#3b82f6]"
                        : "border-blue-400/70 bg-[#14151c]"
                    }`}
                  />
                </span>

                {/* Card */}
                <div className="lg:pl-12">
                  <div className="group glass-dark rounded-3xl border border-white/5 p-6 lg:p-8 transition-colors duration-300 hover:border-blue-400/30 hover:bg-white/[0.03]">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-2">
                      <h4 className="font-game-body text-2xl lg:text-[1.75rem] font-bold uppercase tracking-wide leading-tight text-white">
                        {job.role}
                      </h4>
                      {job.current && (
                        <span className="font-game-body rounded-full border border-blue-400/40 bg-blue-500/15 px-3 py-0.5 text-xs font-bold uppercase tracking-[0.2em] text-blue-300">
                          Now
                        </span>
                      )}
                    </div>
                    <p className="font-game-body text-lg font-semibold tracking-wide text-white/80 mb-3">
                      {job.company}
                    </p>
                    <p className="text-white/60 italic leading-relaxed mb-5">
                      {job.summary}
                    </p>
                    <ul className="space-y-2.5 mb-6">
                      {job.highlights.map((point) => (
                        <li
                          key={point}
                          className="relative pl-5 text-white/75 leading-relaxed"
                        >
                          <span className="absolute left-0 top-[0.6em] h-1.5 w-1.5 rotate-45 bg-blue-400" />
                          {point}
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-2">
                      {job.tech.map((t) => (
                        <span
                          key={t}
                          className="font-game-body rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-white/70"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>

        {/* Education */}
        <div className="mt-24 lg:mt-28">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REVEAL_VIEWPORT}
            className="font-game text-2xl lg:text-3xl font-black uppercase text-white mb-8"
          >
            Education
          </motion.h3>
          <div className="grid md:grid-cols-2 gap-6">
            {education.map((edu, i) => (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={REVEAL_VIEWPORT}
                transition={{ delay: i * 0.1 }}
                className="glass-dark rounded-3xl border border-white/5 p-6 lg:p-8 flex gap-5 items-start"
              >
                <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-400">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.8}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-7 h-7"
                    aria-hidden="true"
                  >
                    <path d="M22 10 12 5 2 10l10 5 10-5Z" />
                    <path d="M6 12v5c3 2 9 2 12 0v-5" />
                  </svg>
                </div>
                <div>
                  <span className="font-game-body text-sm font-semibold uppercase tracking-[0.12em] text-blue-400">
                    {edu.period}
                  </span>
                  <h4 className="font-game-body text-xl lg:text-2xl font-bold tracking-wide text-white mt-1 mb-1">
                    {edu.degree}
                  </h4>
                  <p className="text-white/65">{edu.school}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
