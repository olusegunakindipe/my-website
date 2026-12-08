"use client";
import React from "react";
import { motion } from "framer-motion";
import Button from "../components/button/Button";
import { ArrowRight } from "../../../public/assets/icons/ArrowRight";
import { processItems } from "../data";
import ProjectsCarousel from "./ProjectsCarousel";
import { REVEAL_VIEWPORT } from "@/lib/motion";

const Projects = () => {
  const handleClick = (
    e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement, MouseEvent>,
  ) => {
    e.preventDefault();
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="projects"
      className="py-24 lg:py-32 relative overflow-hidden mesh-gradient"
    >
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            rotate: [0, -45, 0],
            x: [0, 80, 0],
            y: [0, -50, 0],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute -top-40 -right-40 w-[600px] h-[600px] glow-cyan-10"
        />
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            rotate: [0, 45, 0],
            x: [0, -40, 0],
            y: [0, 60, 0],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/2 -left-20 w-[400px] h-[400px] glow-blue-5"
        />
      </div>

      <div className="relative z-10">
        <ProjectsCarousel />
      </div>

      <div className="container max-w-7xl mx-auto px-6 relative z-10">
        <div className="mt-28 lg:mt-36 pt-20 lg:pt-28 border-t border-white/10">
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-20 items-start">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={REVEAL_VIEWPORT}
              className="w-full lg:w-1/3 lg:sticky lg:top-28"
            >
              <h2 className="font-game-body text-blue-400 font-semibold mb-4 uppercase tracking-[0.3em] text-sm">
                Workflow
              </h2>
              <h3 className="font-game text-3xl lg:text-[2.75rem] font-black uppercase leading-tight text-white mb-6">
                My Process
              </h3>
              <p className="text-white/75 text-lg leading-relaxed mb-10">
                A structured, AI-augmented approach to building high-quality
                digital products that ship faster and scale with confidence.
              </p>
              <Button variant="primary" size="lg" onClick={handleClick}>
                Let&apos;s Talk{" "}
                <span className="ml-2">
                  <ArrowRight />
                </span>
              </Button>
            </motion.div>

            <div className="w-full lg:w-2/3 grid gap-5">
              {processItems.map((item, index) => (
                <motion.div
                  key={item.heading}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={REVEAL_VIEWPORT}
                  transition={{ delay: index * 0.1 }}
                  className="glass-dark p-7 lg:p-8 rounded-3xl border border-white/5 flex gap-6 lg:gap-8 items-start group hover:bg-white/[0.03] transition-colors"
                >
                  <div className="flex-shrink-0 w-14 h-14 lg:w-16 lg:h-16 rounded-2xl bg-blue-500/10 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                    <div className="text-blue-400 scale-125">{item.icon}</div>
                  </div>
                  <div className="min-w-0 pt-1">
                    <h4 className="font-game-body text-xl lg:text-2xl font-bold text-white mb-2 leading-tight uppercase tracking-wide">
                      {item.heading}
                    </h4>
                    <p className="text-white/70 leading-relaxed text-sm lg:text-base">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
