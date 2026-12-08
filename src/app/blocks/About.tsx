"use client";
import { motion } from "framer-motion";
import Socials from "../components/social-icons/Socials";
import { REVEAL_VIEWPORT } from "@/lib/motion";

const floatingNodes = [
  { top: "28%", left: "71%" },
  { top: "32%", left: "49%" },
  { top: "51%", left: "55%" },
  { top: "33%", left: "64%" },
  { top: "61%", left: "31%" },
  { top: "54%", left: "52%" },
];

const About = () => {
  return (
    <section
      id="about"
      className="py-20 relative overflow-hidden surface-gradient"
    >
      <div className="container max-w-7xl mx-auto px-6 relative z-10 text-center">
        <div className="flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={REVEAL_VIEWPORT}
            transition={{ duration: 0.5 }}
            className="mb-12"
          >
            <h2 className="font-game-body text-blue-400 font-semibold mb-4 uppercase tracking-[0.3em] text-sm">
              AI-Native Engineering
            </h2>
            <h3 className="font-game text-4xl lg:text-6xl font-black uppercase text-white mb-8 leading-[1.05]">
              System <br />
              <span className="text-blue-500 [text-shadow:0_0_24px_rgba(59,130,246,0.65)]">
                Architect.
              </span>
            </h3>
            <p className="text-white/85 text-xl leading-relaxed max-w-3xl mx-auto font-medium">
              UK-based Full Stack Engineer with 6+ years building scalable,
              high-performance web applications deployed on AWS and GCP.
            </p>
          </motion.div>

          {/* 3D Logic Core Visualization Area */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={REVEAL_VIEWPORT}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative w-full max-w-[500px] h-[400px] flex items-center justify-center group"
          >
            {/* The Background Core Glow */}
            <div className="absolute w-64 h-64 glow-blue-10 animate-pulse" />

            {/* 3D Logic Core Visualization */}
            <div className="relative w-72 h-72 perspective-1000">
              {/* Inner Core */}
              <motion.div
                animate={{
                  rotateY: 360,
                  rotateX: [0, 10, -10, 0],
                }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 border border-blue-500/20 rounded-full flex items-center justify-center p-8 shadow-[0_0_50px_rgba(37,99,235,0.1)]"
              >
                <div className="w-full h-full border border-white/5 rounded-full animate-spin-slow opacity-30" />
              </motion.div>

              {/* Orbital Rings */}
              <motion.div
                animate={{ rotateZ: 360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                className="absolute inset-x-0 inset-y-12 border border-blue-400/10 rounded-[100%] border-dashed"
              />
              <motion.div
                animate={{ rotateZ: -360 }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                className="absolute inset-y-0 inset-x-12 border border-indigo-500/10 rounded-[100%] border-dashed"
              />

              {/* Floating Nodes */}
              {floatingNodes.map((node, i) => (
                <motion.div
                  key={i}
                  animate={{
                    y: [0, -20, 0],
                    x: [0, Math.sin(i) * 20, 0],
                    opacity: [0.3, 0.6, 0.3],
                  }}
                  transition={{
                    duration: 4 + i,
                    repeat: Infinity,
                    delay: i * 0.5,
                  }}
                  className="absolute w-3 h-3 bg-blue-500 rounded-full shadow-[0_0_15px_#3b82f6]"
                  style={{
                    top: node.top,
                    left: node.left,
                  }}
                />
              ))}

              {/* Center Logo/Icon */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 bg-blue-600/10 rounded-2xl flex items-center justify-center border border-blue-500/30 backdrop-blur-md group-hover:scale-110 transition-transform duration-500">
                  <div className="font-game text-blue-400 font-black text-xl">
                    SA
                  </div>
                </div>
              </div>
            </div>

            {/* Tech Specs Badge */}
            <div className="absolute -bottom-4 right-0 lg:right-10 p-6 glass-dark rounded-3xl border border-white/5 backdrop-blur-3xl shadow-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-ping" />
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/70">
                    AI Systems
                  </span>
                </div>
                <div className="h-px w-full bg-white/5" />
                <div className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/70">
                    Full-Stack Engineer
                  </span>
                </div>
                <div className="h-px w-full bg-white/5" />
                <div className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-cyan-500" />
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/70">
                    OAuth2 / OIDC · AWS
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REVEAL_VIEWPORT}
            className="mt-16 max-w-5xl grid md:grid-cols-2 gap-12 text-left"
          >
            <div className="space-y-6 text-white/85 text-lg leading-relaxed">
              <p>
                Currently a{" "}
                <span className="text-white font-bold">
                  Full Stack Engineer at Keystone Education Group
                </span>
                , I lead full-stack development of a global ed-tech platform
                with an AI-first mindset. I specialize in architecting
                accessible, high-performance web applications that consistently
                hit{" "}
                <span className="text-blue-400">
                  &quot;Good&quot; Core Web Vitals
                </span>{" "}
                thresholds (LCP, CLS, INP) for tens of thousands of concurrent
                users.
              </p>
              <p>
                I work across the whole stack, from React, Next.js, and
                TypeScript to Node.js and{" "}
                <span className="text-white">Python (FastAPI)</span>, designing
                complex{" "}
                <span className="text-white">
                  Sanity CMS schemas with GraphQL/GROQ
                </span>{" "}
                to building <span className="text-white">OAuth2 and OIDC</span>{" "}
                identity flows on{" "}
                <span className="text-white">
                  AWS (Cognito, Lambda, DynamoDB)
                </span>
                , and engineering automated CI/CD pipelines via{" "}
                <span className="text-white">GitHub Actions</span> for
                zero-downtime production deployments on Vercel and GCP Cloud
                Run.
              </p>
            </div>

            <div className="space-y-6 text-white/85 text-lg leading-relaxed">
              <p>
                I am a strong advocate for{" "}
                <span className="text-blue-400 font-bold">
                  AI-Assisted Development
                </span>
                , using Claude, Cursor, and Copilot with clear guardrails
                (mandatory code review, automated tests, and security checks) to
                ship faster without compromising quality, and I mentor engineers
                through structured code reviews.
              </p>
              <p>
                With a{" "}
                <span className="text-white">
                  First Class BSc in Computer Science
                </span>{" "}
                and an{" "}
                <span className="text-white">
                  MSc in Computer Technology from Xiamen University
                </span>
                , I bridge the gap between deep academic principles and modern,
                production-grade engineering excellence.
              </p>

              <div className="pt-6 flex flex-col items-start gap-4">
                <div className="flex gap-4">
                  <Socials />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
