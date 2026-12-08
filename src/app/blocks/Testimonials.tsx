"use client";
import { motion } from "framer-motion";
import { testimonials } from "../data";
import Image from "next/image";
import { REVEAL_VIEWPORT } from "@/lib/motion";

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-16 surface-gradient">
      <div className="container max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={REVEAL_VIEWPORT}
          className="text-center mb-20"
        >
          <h2 className="font-game-body text-blue-400 font-semibold mb-4 uppercase tracking-[0.3em] text-sm">
            Kind Words
          </h2>
          <h3 className="font-game text-3xl lg:text-[2.75rem] font-black uppercase leading-tight text-white mb-6">
            Praise from Clients
          </h3>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={REVEAL_VIEWPORT}
              transition={{ delay: index * 0.1 }}
              className="glass-dark p-8 rounded-3xl border border-white/5 relative flex flex-col h-full"
            >
              <div className="text-4xl text-blue-500/30 font-serif mb-6">
                &ldquo;
              </div>
              <p className="text-white/70 italic mb-8 flex-grow leading-relaxed italic">
                {testimonial.description}
              </p>

              <div className="flex items-center gap-4 border-t border-white/5 pt-6">
                <div className="w-12 h-12 rounded-full overflow-hidden border border-white/10">
                  <Image
                    src={testimonial.imageSrc}
                    alt={testimonial.name}
                    width={48}
                    height={48}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-game-body text-white font-bold text-base tracking-wide">
                    {testimonial.name}
                  </h4>
                  <p className="text-white/55 text-xs">{testimonial.company}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
