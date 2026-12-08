"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import { ArrowRight } from "../../../public/assets/icons/ArrowRight";
import { projects } from "../data";
import { REVEAL_VIEWPORT } from "@/lib/motion";

type Project = (typeof projects)[number];

/** Gap between cards; must match the `gap-6` class on the track. */
const GAP_REM = 1.5;

const listVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 120, damping: 20 },
  },
};

/** Cards per page, matching the card width breakpoints (sm = 640, lg = 1024). */
const usePerPage = () => {
  const [perPage, setPerPage] = useState(3);
  useEffect(() => {
    const lg = window.matchMedia("(min-width: 1024px)");
    const sm = window.matchMedia("(min-width: 640px)");
    const update = () => setPerPage(lg.matches ? 3 : sm.matches ? 2 : 1);
    update();
    lg.addEventListener("change", update);
    sm.addEventListener("change", update);
    return () => {
      lg.removeEventListener("change", update);
      sm.removeEventListener("change", update);
    };
  }, []);
  return perPage;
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
  isPageStart: boolean;
}

const ProjectCard = ({ project, index, isPageStart }: CardProps) => (
  <motion.div
    variants={cardVariants}
    data-project-card
    className={`shrink-0 w-full sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)] ${
      isPageStart ? "snap-start" : ""
    }`}
  >
    <article
      aria-roledescription="slide"
      aria-label={`${index + 1} of ${projects.length}: ${project.title}`}
      className="group relative h-full flex flex-col rounded-[1.75rem] border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.02] overflow-hidden transition-[transform,border-color,box-shadow] duration-500 ease-out hover:-translate-y-1.5 hover:border-blue-400/40 hover:shadow-[0_30px_60px_-30px_rgba(59,130,246,0.5)]"
    >
      <a
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={-1}
        draggable={false}
        className="relative block aspect-[16/10] w-full overflow-hidden border-b border-white/10 bg-[#0e0f14]"
      >
        <Image
          src={project.imageUrl}
          alt={`${project.title} preview`}
          fill
          draggable={false}
          sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 400px"
          className="object-cover object-top transition-transform duration-[1.2s] ease-out group-hover:scale-[1.06]"
          priority={index === 0}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        <span className="absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-white text-black opacity-0 translate-y-3 scale-75 transition-all duration-500 ease-out group-hover:opacity-100 group-hover:translate-y-0 group-hover:scale-100">
          <ExternalIcon />
        </span>
      </a>

      <div className="flex flex-col flex-grow px-6 pt-6 pb-6">
        <div className="flex items-baseline gap-3 mb-2.5">
          <span className="font-mono text-sm text-blue-400/90 tracking-widest">
            {String(index + 1).padStart(2, "0")}
          </span>
          <h4 className="font-game-body text-[1.5rem] lg:text-[1.65rem] font-bold uppercase leading-none text-white tracking-wide">
            {project.title}
          </h4>
        </div>
        <p className="text-white/65 text-[0.9rem] leading-relaxed mb-5 flex-grow">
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
);

const ProjectsCarousel = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const perPage = usePerPage();
  const pageCount = Math.max(1, Math.ceil(projects.length / perPage));
  // Empty slots on the last page, so it lines up as a full page.
  const missing = (perPage - (projects.length % perPage)) % perPage;

  const [page, setPage] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const drag = useRef({
    active: false,
    moved: false,
    startX: 0,
    startLeft: 0,
    startPage: 0,
  });

  const pageWidth = () => {
    const el = trackRef.current;
    if (!el) return 1;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 24;
    return el.clientWidth + gap;
  };

  const goToPage = useCallback(
    (target: number) => {
      const el = trackRef.current;
      if (!el) return;
      const p = Math.max(0, Math.min(target, pageCount - 1));
      el.scrollTo({ left: p * pageWidth(), behavior: "smooth" });
    },
    [pageCount],
  );

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const onScroll = () =>
      setPage(
        Math.max(
          0,
          Math.min(pageCount - 1, Math.round(el.scrollLeft / pageWidth())),
        ),
      );
    onScroll();
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, [pageCount]);

  // Keep the current page aligned when the layout (cards per page) changes.
  useEffect(() => {
    const el = trackRef.current;
    if (el) el.scrollTo({ left: 0 });
    setPage(0);
  }, [perPage]);

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goToPage(page + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goToPage(page - 1);
    }
  };

  // Mouse drag (touch and trackpads already scroll natively and snap to pages).
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    const el = trackRef.current;
    if (!el) return;
    drag.current = {
      active: true,
      moved: false,
      startX: e.clientX,
      startLeft: el.scrollLeft,
      startPage: page,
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
    // A short flick (60px+) is enough to turn the page.
    const dx = e.clientX - drag.current.startX;
    const { startPage } = drag.current;
    const target =
      Math.abs(dx) > 60 ? startPage + (dx < 0 ? 1 : -1) : startPage;
    requestAnimationFrame(() => goToPage(target));
  };

  // Swallow the click that ends a drag so links don't open.
  const onClickCapture = (e: React.MouseEvent) => {
    if (drag.current.moved) {
      e.preventDefault();
      e.stopPropagation();
      drag.current.moved = false;
    }
  };

  const canPrev = page > 0;
  const canNext = page < pageCount - 1;

  const navButton =
    "w-12 h-12 rounded-full border border-white/15 bg-white/[0.04] text-white flex items-center justify-center transition-all duration-300 hover:bg-white hover:text-black hover:border-white disabled:opacity-30 disabled:pointer-events-none";

  return (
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

        {pageCount > 1 && (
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
              onClick={() => goToPage(page - 1)}
              disabled={!canPrev}
              aria-label="Previous projects"
              className={navButton}
            >
              <Chevron direction="left" />
            </motion.button>
            <motion.button
              type="button"
              whileTap={{ scale: 0.9 }}
              onClick={() => goToPage(page + 1)}
              disabled={!canNext}
              aria-label="Next projects"
              className={navButton}
            >
              <Chevron direction="right" />
            </motion.button>
          </motion.div>
        )}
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
        className={`no-scrollbar flex items-stretch gap-6 overflow-x-auto pt-3 pb-10 outline-none select-none ${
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
            isPageStart={index % perPage === 0}
          />
        ))}
        {missing > 0 && (
          <div
            aria-hidden="true"
            className="shrink-0"
            style={{
              width: `calc(${missing} * (100% - ${(perPage - 1) * GAP_REM}rem) / ${perPage} + ${(missing - 1) * GAP_REM}rem)`,
            }}
          />
        )}
      </motion.div>

      {pageCount > 1 && (
        <div className="flex items-center justify-between gap-6">
          <div className="flex items-center gap-2" role="tablist">
            {Array.from({ length: pageCount }, (_, i) => (
              <button
                key={i}
                type="button"
                role="tab"
                aria-selected={i === page}
                aria-label={`Go to page ${i + 1} of ${pageCount}`}
                onClick={() => goToPage(i)}
                className="group py-2"
              >
                <span
                  className={`block h-1.5 rounded-full transition-all duration-500 ${
                    i === page
                      ? "w-10 bg-gradient-to-r from-blue-500 to-cyan-400 shadow-[0_0_10px_rgba(59,130,246,0.7)]"
                      : "w-4 bg-white/20 group-hover:bg-white/40"
                  }`}
                />
              </button>
            ))}
            <span className="ml-3 font-mono text-sm text-white/40 tabular-nums">
              <span className="text-white">
                {String(page + 1).padStart(2, "0")}
              </span>{" "}
              / {String(pageCount).padStart(2, "0")}
            </span>
          </div>
          <span className="hidden sm:inline text-xs uppercase tracking-[0.25em] text-white/35">
            Drag to explore
          </span>
        </div>
      )}
    </div>
  );
};

export default ProjectsCarousel;
