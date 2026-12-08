"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
  type Variants,
} from "framer-motion";
import { ArrowRight } from "../../../public/assets/icons/ArrowRight";
import { projects } from "../data";
import { REVEAL_VIEWPORT } from "@/lib/motion";

type Project = (typeof projects)[number];

/** Left inset that lines the track up with the max-w-7xl container. */
const GUTTER = "max(1.5rem, calc((100vw - 80rem) / 2 + 1.5rem))";

const listVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, x: 120, rotateY: -8 },
  show: {
    opacity: 1,
    x: 0,
    rotateY: 0,
    transition: { type: "spring", stiffness: 120, damping: 20 },
  },
};

const Chevron = ({ direction }: { direction: "left" | "right" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="w-5 h-5"
    aria-hidden="true"
  >
    {direction === "left" ? (
      <polyline points="15 18 9 12 15 6" />
    ) : (
      <polyline points="9 18 15 12 9 6" />
    )}
  </svg>
);

const ExternalIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="w-4 h-4"
    aria-hidden="true"
  >
    <path d="M7 17 17 7" />
    <path d="M8 7h9v9" />
  </svg>
);

interface CardProps {
  project: Project;
  index: number;
  scrollX: MotionValue<number>;
  trackRef: React.RefObject<HTMLDivElement | null>;
}

/**
 * A card that reacts to its position in the track: full strength while in
 * the reading zone, then dims and recedes as it slides out of view.
 */
const ProjectCard = ({ project, index, scrollX, trackRef }: CardProps) => {
  const slotRef = useRef<HTMLDivElement>(null);
  const metrics = useRef({ left: 0, width: 1, view: 1, pad: 0 });

  useEffect(() => {
    const measure = () => {
      const card = slotRef.current;
      const track = trackRef.current;
      if (!card || !track) return;
      metrics.current = {
        left: card.offsetLeft,
        width: card.offsetWidth,
        view: track.clientWidth,
        pad: parseFloat(getComputedStyle(track).paddingLeft) || 0,
      };
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);
    return () => ro.disconnect();
  }, [trackRef]);

  // Position of the card relative to the visible zone, in card widths:
  // < 0 = leaving on the left, > 0 = past the right edge.
  const offset = useTransform(scrollX, (x) => {
    const { left, width, view, pad } = metrics.current;
    const start = left - x - pad;
    const end = start + width;
    if (start < 0) return start / width;
    if (end > view) return (end - view) / width;
    return 0;
  });

  const scale = useTransform(offset, [-1, 0, 1], [0.9, 1, 0.94]);
  const opacity = useTransform(offset, [-0.8, 0, 0.9], [0.25, 1, 0.45]);
  const brightness = useTransform(offset, [-1, 0, 1], [0.6, 1, 0.7]);
  const filter = useTransform(brightness, (b) => `brightness(${b})`);

  return (
    <motion.div
      ref={slotRef}
      variants={cardVariants}
      data-project-card
      className="snap-start shrink-0 w-[84vw] sm:w-[62vw] lg:w-[min(44vw,600px)] [perspective:1200px]"
    >
      <motion.div
        style={{ scale, opacity, filter }}
        className="h-full origin-left will-change-transform"
      >
        <article
          aria-roledescription="slide"
          aria-label={`${index + 1} of ${projects.length}: ${project.title}`}
          className="group relative h-full flex flex-col rounded-[1.75rem] border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.02] p-3 backdrop-blur-sm transition-[transform,border-color,box-shadow] duration-500 ease-out hover:-translate-y-1.5 hover:border-blue-400/40 hover:shadow-[0_40px_100px_-30px_rgba(59,130,246,0.45)]"
        >
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={-1}
            draggable={false}
            className="relative block aspect-[16/10] w-full overflow-hidden rounded-[1.25rem] bg-[#0e0f14]"
          >
            <Image
              src={project.imageUrl}
              alt={`${project.title} preview`}
              fill
              draggable={false}
              sizes="(max-width: 640px) 84vw, (max-width: 1024px) 62vw, 600px"
              className="object-cover object-top transition-transform duration-[1.2s] ease-out group-hover:scale-[1.06]"
              priority={index === 0}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            <span className="absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-white text-black opacity-0 translate-y-3 scale-75 transition-all duration-500 ease-out group-hover:opacity-100 group-hover:translate-y-0 group-hover:scale-100">
              <ExternalIcon />
            </span>
          </a>

          <div className="flex flex-col flex-grow px-4 pt-6 pb-4 lg:px-5">
            <div className="flex items-baseline gap-4 mb-3">
              <span className="font-mono text-sm text-blue-400/90 tracking-widest">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h4 className="font-game-body text-[1.75rem] lg:text-[2rem] font-bold uppercase leading-none text-white tracking-wide">
                {project.title}
              </h4>
            </div>
            <p className="text-white/65 text-[0.95rem] lg:text-base leading-relaxed mb-6 flex-grow">
              {project.description}
            </p>
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              draggable={false}
              className="self-start inline-flex items-center gap-3 text-sm font-medium uppercase tracking-widest text-white/80 transition-colors duration-300 hover:text-white"
            >
              Visit site
              <span className="transition-transform duration-300 group-hover:translate-x-1.5">
                <ArrowRight />
              </span>
            </a>
          </div>
        </article>
      </motion.div>
    </motion.div>
  );
};

const ProjectsCarousel = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const drag = useRef({
    active: false,
    moved: false,
    startX: 0,
    startLeft: 0,
    startIndex: 0,
  });
  const [isDragging, setIsDragging] = useState(false);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(projects.length > 1);
  const [activeIndex, setActiveIndex] = useState(0);
  const [thumbRatio, setThumbRatio] = useState(0.4);

  const { scrollX, scrollXProgress } = useScroll({ container: trackRef });
  const progress = useSpring(scrollXProgress, {
    stiffness: 160,
    damping: 28,
    restDelta: 0.001,
  });
  const thumbLeft = useTransform(
    progress,
    (v) => `${Math.min(Math.max(v, 0), 1) * (1 - thumbRatio) * 100}%`,
  );

  const getCards = () =>
    Array.from(
      trackRef.current?.querySelectorAll<HTMLElement>("[data-project-card]") ??
        [],
    );

  const closestIndex = useCallback(() => {
    const el = trackRef.current;
    if (!el) return 0;
    const cards = getCards();
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (el.scrollLeft >= maxScroll - 4) return cards.length - 1;
    let closest = 0;
    let best = Infinity;
    cards.forEach((card, i) => {
      const dist = Math.abs(
        card.offsetLeft - cards[0].offsetLeft - el.scrollLeft,
      );
      if (dist < best) {
        best = dist;
        closest = i;
      }
    });
    return closest;
  }, []);

  const updateState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    setThumbRatio(Math.min(1, el.clientWidth / el.scrollWidth));
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft < maxScroll - 4);
    setActiveIndex(closestIndex());
  }, [closestIndex]);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    updateState();
    el.addEventListener("scroll", updateState, { passive: true });
    window.addEventListener("resize", updateState);
    return () => {
      el.removeEventListener("scroll", updateState);
      window.removeEventListener("resize", updateState);
    };
  }, [updateState]);

  const scrollToIndex = (index: number) => {
    const el = trackRef.current;
    const cards = getCards();
    if (!el || !cards.length) return;
    const i = Math.max(0, Math.min(index, cards.length - 1));
    el.scrollTo({
      left: cards[i].offsetLeft - cards[0].offsetLeft,
      behavior: "smooth",
    });
  };

  const step = (dir: 1 | -1) => scrollToIndex(activeIndex + dir);

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      step(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      step(-1);
    }
  };

  // Mouse drag-to-scroll (touch and trackpads already scroll natively).
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    const el = trackRef.current;
    if (!el) return;
    drag.current = {
      active: true,
      moved: false,
      startX: e.clientX,
      startLeft: el.scrollLeft,
      startIndex: activeIndex,
    };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    if (!drag.current.active || !el) return;
    const dx = e.clientX - drag.current.startX;
    if (!drag.current.moved && Math.abs(dx) > 5) {
      drag.current.moved = true;
      setIsDragging(true);
      el.setPointerCapture(e.pointerId);
    }
    if (drag.current.moved) el.scrollLeft = drag.current.startLeft - dx;
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    if (!drag.current.active || !el) return;
    drag.current.active = false;
    if (!drag.current.moved) return;
    if (el.hasPointerCapture(e.pointerId))
      el.releasePointerCapture(e.pointerId);
    setIsDragging(false);
    // Settle on the nearest card, biased in the direction of the drag.
    const dx = e.clientX - drag.current.startX;
    const nearest = closestIndex();
    const { startIndex } = drag.current;
    const target =
      Math.abs(dx) > 60 && nearest === startIndex
        ? startIndex + (dx < 0 ? 1 : -1)
        : nearest;
    requestAnimationFrame(() => scrollToIndex(target));
  };

  // Swallow the click that ends a drag so links don't open.
  const onClickCapture = (e: React.MouseEvent) => {
    if (drag.current.moved) {
      e.preventDefault();
      e.stopPropagation();
      drag.current.moved = false;
    }
  };

  const navButton =
    "w-12 h-12 rounded-full border border-white/15 bg-white/[0.04] text-white flex items-center justify-center backdrop-blur-md transition-all duration-300 hover:bg-white hover:text-black hover:border-white disabled:opacity-30 disabled:pointer-events-none";

  return (
    <div>
      <div className="container max-w-7xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-8 mb-12 lg:mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REVEAL_VIEWPORT}
            className="max-w-2xl"
          >
            <h2 className="font-game-body text-blue-400 font-semibold mb-4 uppercase tracking-[0.3em] text-sm">
              Portfolio
            </h2>
            <h3 className="font-game text-3xl lg:text-[2.75rem] font-black uppercase leading-tight text-white mb-5">
              Featured Projects
            </h3>
            <p className="text-white/70 text-lg leading-relaxed">
              Selected product work across SaaS, Web3, tech consulting, and
              full-stack engineering.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REVEAL_VIEWPORT}
            transition={{ delay: 0.15 }}
            className="flex items-center gap-3 shrink-0"
          >
            <motion.button
              type="button"
              whileTap={{ scale: 0.9 }}
              onClick={() => step(-1)}
              disabled={!canPrev}
              aria-label="Previous project"
              className={navButton}
            >
              <Chevron direction="left" />
            </motion.button>
            <motion.button
              type="button"
              whileTap={{ scale: 0.9 }}
              onClick={() => step(1)}
              disabled={!canNext}
              aria-label="Next project"
              className={navButton}
            >
              <Chevron direction="right" />
            </motion.button>
          </motion.div>
        </div>
      </div>

      <motion.div
        ref={trackRef}
        role="region"
        aria-roledescription="carousel"
        aria-label="Featured projects"
        tabIndex={0}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={endDrag}
        onClickCapture={onClickCapture}
        variants={listVariants}
        initial="hidden"
        whileInView="show"
        viewport={REVEAL_VIEWPORT}
        style={{
          paddingLeft: GUTTER,
          paddingRight: GUTTER,
          scrollPaddingLeft: GUTTER,
        }}
        className={`no-scrollbar relative flex items-stretch gap-6 lg:gap-8 overflow-x-auto pt-4 pb-10 outline-none select-none ${
          isDragging
            ? "cursor-grabbing snap-none"
            : "cursor-grab snap-x snap-mandatory scroll-smooth"
        }`}
      >
        {projects.map((project, index) => (
          <ProjectCard
            key={project.title}
            project={project}
            index={index}
            scrollX={scrollX}
            trackRef={trackRef}
          />
        ))}
      </motion.div>

      <div className="container max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-6">
          <span className="font-mono text-sm text-white/40 tabular-nums shrink-0">
            <span className="text-white">
              {String(activeIndex + 1).padStart(2, "0")}
            </span>{" "}
            / {String(projects.length).padStart(2, "0")}
          </span>
          <div className="relative h-[2px] flex-1 rounded-full bg-white/10 overflow-hidden">
            <motion.div
              style={{ left: thumbLeft, width: `${thumbRatio * 100}%` }}
              className="absolute inset-y-0 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400"
            />
          </div>
          <span className="hidden sm:inline text-xs uppercase tracking-[0.25em] text-white/35 shrink-0">
            Drag to explore
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProjectsCarousel;
