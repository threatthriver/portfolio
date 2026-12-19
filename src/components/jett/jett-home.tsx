import { useRef, useState, type MouseEvent } from "react";
import { Link } from "@tanstack/react-router";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { articlePreviews } from "@/data/articles";
import { profile } from "@/data/profile";
import { highlightedProjects } from "@/data/projects";

const EASE = [0.16, 1, 0.3, 1] as const;
const FIG = "/articles/oxpid-1-1b";
const PHOTOS = [
  `${FIG}/figure-3-pretraining-loss-trajectory.png`,
  `${FIG}/figure-1-budget-derived-model-selection.png`,
  `${FIG}/figure-2-loss-head-memory-optimization.png`,
  `${FIG}/figure-4-post-sft-evaluation.png`,
  `${FIG}/figure-5-wall-clock-breakdown.png`,
];
const photoFor = (i: number) => PHOTOS[i % PHOTOS.length];

/* Full-bleed wrapper: breaks out of the centred site container. */
const BLEED = "relative left-1/2 w-screen -translate-x-1/2";

/* ───────────── 1. Hero: pinned name that inverts over a drifting photo ───────────── */
export function JettHero() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const photoY = useTransform(scrollYProgress, [0, 1], ["35%", "-55%"]);
  const photoScale = useTransform(scrollYProgress, [0, 1], [1.08, 1]);

  const cx = useMotionValue(-200);
  const cy = useMotionValue(-200);
  const sx = useSpring(cx, { stiffness: 400, damping: 40 });
  const sy = useSpring(cy, { stiffness: 400, damping: 40 });
  const [hover, setHover] = useState(false);
  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    cx.set(e.clientX - r.left);
    cy.set(e.clientY - r.top);
  };

  return (
    <section
      ref={ref}
      className={`${BLEED} h-[190vh] cursor-none`}
      onMouseMove={onMove}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <div className="sticky top-0 h-screen overflow-hidden">
        <motion.div
          style={reduce ? undefined : { y: photoY, scale: photoScale }}
          className="absolute inset-x-[8vw] top-[18vh] h-[78vh] overflow-hidden sm:inset-x-[22vw]"
        >
          <img
            src={photoFor(0)}
            alt=""
            className="h-full w-full object-cover grayscale invert brightness-90 contrast-125"
          />
          <div className="absolute inset-0 bg-accent/20 mix-blend-multiply" />
        </motion.div>

        {/* mix-blend-difference makes the name invert where the photo passes under it */}
        <div className="pointer-events-none absolute inset-0 flex flex-col justify-between px-[3vw] pb-[4vh] pt-[10vh] text-white mix-blend-difference">
          <div className="flex justify-between font-mono-tag text-[11px] uppercase tracking-[0.16em]">
            <span>[ {profile.org} ]</span>
            <span>{profile.location}</span>
          </div>
          <motion.h1
            initial={reduce ? false : { y: "40%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.1, ease: EASE }}
            className="font-display text-[19.5vw] leading-[0.78] tracking-[-0.02em]"
          >
            Aniket Kumar
          </motion.h1>
        </div>

        <motion.div
          aria-hidden
          style={{ x: sx, y: sy }}
          animate={{ scale: hover && !reduce ? 1 : 0 }}
          transition={{ duration: 0.25 }}
          className="pointer-events-none absolute left-0 top-0 -ml-11 -mt-11 grid h-[5.5rem] w-[5.5rem] place-items-center rounded-full bg-accent p-6 font-mono-tag text-[10px] uppercase tracking-[0.16em] text-white"
        >
          Scroll
        </motion.div>
      </div>
    </section>
  );
}

/* ───────────── 2. Intro statement that lights up as you read ───────────── */
const INTRO =
  `${profile.name}. Engineer and founder of ${profile.org}, working out of ${profile.location}. I train language models on tight budgets, write the reinforcement-learning code that makes small models reason, and turn the results into products people open every day. Six years in, I still care most about one thing: does it ship, and does it help.`;

export function JettIntro() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
  const words = INTRO.split(" ");

  return (
    <section className="grid gap-8 py-[18vh] md:grid-cols-12">
      <p className="font-mono-tag text-[11px] uppercase tracking-[0.16em] text-ink-faint md:col-span-3">
        [ Intro ]
      </p>
      <p
        ref={ref}
        className="font-grotesk text-[clamp(1.75rem,3.6vw,3.4rem)] font-medium leading-[1.08] md:col-span-9"
      >
        {words.map((w, i) => (
          <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
            {w}
          </Word>
        ))}
      </p>
    </section>
  );
}

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const reduce = useReducedMotion();
  const opacity = useTransform(progress, range, [0.15, 1]);
  return (
    <motion.span style={reduce ? undefined : { opacity }} className="mr-[0.25em] inline-block">
      {children}
    </motion.span>
  );
}

/* ───────────── 3. Selected work: hover a title, its photo fills the screen ───────────── */
export function JettWork() {
  const [active, setActive] = useState<number | null>(null);
  const reduce = useReducedMotion();

  return (
    <section className={`${BLEED} relative overflow-hidden py-[14vh]`} onMouseLeave={() => setActive(null)}>
      <AnimatePresence>
        {active !== null && !reduce && (
          <motion.img
            key={active}
            src={photoFor(active)}
            alt=""
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 0.35, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover grayscale invert"
          />
        )}
      </AnimatePresence>

      <div className="site-container relative">
        <div className="mb-10 flex items-end justify-between">
          <h2 className="font-display text-[clamp(3.5rem,11vw,10rem)] leading-[0.8]">Selected work</h2>
          <span className="hidden font-mono-tag text-[11px] uppercase tracking-[0.16em] text-ink-faint sm:block">
            [ {String(highlightedProjects.length).padStart(2, "0")} ]
          </span>
        </div>

        <ul className="border-t border-foreground/20">
          {highlightedProjects.map((p, i) => (
            <li key={p.name}>
              <a
                href={p.url}
                target="_blank"
                rel="noreferrer"
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className="group flex items-baseline justify-between gap-6 border-b border-foreground/20 py-5 transition-[padding] duration-500 hover:pl-4"
              >
                <span
                  className={`min-w-0 transition-opacity duration-300 ${
                    active === null || active === i ? "opacity-100" : "opacity-25"
                  }`}
                >
                  <span className="block break-words font-display text-[clamp(2.2rem,6vw,5.5rem)] leading-[0.9] group-hover:text-accent">
                    {p.name}
                  </span>
                  <span className="mt-2 hidden max-w-xl text-sm leading-relaxed text-ink-soft md:block">
                    {p.description}
                  </span>
                </span>
                <span className="shrink-0 font-mono-tag text-[11px] uppercase tracking-[0.14em] text-ink-soft">
                  {p.language} ▪ {p.year}
                </span>
              </a>
            </li>
          ))}
        </ul>

        <Link
          to="/projects"
          className="mt-10 inline-flex items-center gap-2 font-mono-tag text-[11px] uppercase tracking-[0.16em] hover:text-accent"
        >
          View all projects <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}

/* ───────────── 4. Scroll-driven marquee ───────────── */
export function JettMarquee({ text }: { text: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["5%", "-55%"]);

  return (
    <div ref={ref} className={`${BLEED} overflow-hidden border-y border-foreground/15 py-8`}>
      <motion.p
        style={reduce ? undefined : { x }}
        className="whitespace-nowrap font-display text-[clamp(5rem,16vw,15rem)] leading-[0.85]"
      >
        {Array.from({ length: 4 }, () => text).join("  ✦  ")}
      </motion.p>
    </div>
  );
}

/* ───────────── 5. Clients / collaborators grid ───────────── */
const CLIENTS = [
  { name: "SenderWire", tag: "Founder ▪ 2024" },
  { name: "OXPID", tag: "Model ▪ 2026" },
  { name: "slm-rl", tag: "Research ▪ 2026" },
  { name: "Odysee", tag: "Framework ▪ 2025" },
  { name: "XenArcAI", tag: "Model ▪ 2025" },
  { name: "x64 Browser", tag: "Engine ▪ 2026" },
  { name: "WorkWire", tag: "Product ▪ 2026" },
  { name: "TermBench", tag: "Benchmark ▪ 2026" },
];

export function JettClients() {
  return (
    <section className="py-[14vh]">
      <p className="mb-10 font-mono-tag text-[11px] uppercase tracking-[0.16em] text-ink-faint">
        [ Built ▪ 2020 – 2026 ]
      </p>
      <ul className="grid grid-cols-2 border-l border-t border-foreground/15 md:grid-cols-4">
        {CLIENTS.map((c) => (
          <li
            key={c.name}
            className="group flex aspect-[4/3] flex-col justify-between border-b border-r border-foreground/15 p-5 transition-colors hover:bg-foreground hover:text-background"
          >
            <span className="font-display text-[clamp(1.4rem,2.6vw,2.4rem)] leading-none">{c.name}</span>
            <span className="font-mono-tag text-[10px] uppercase tracking-[0.14em] opacity-60">{c.tag}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ───────────── 6. From the journal (light block) ───────────── */
export function JettJournal() {
  return (
    <section className={`${BLEED} bg-signal py-[14vh] text-signal-ink`}>
      <div className="site-container">
        <div className="grid gap-8 md:grid-cols-12">
          <h2 className="font-display text-[clamp(3.5rem,10vw,9rem)] leading-[0.8] md:col-span-8">
            From the journal
          </h2>
          <p className="self-end text-base leading-relaxed opacity-70 md:col-span-4">
            Long-form write-ups of my research: budgets, loss curves, failed runs and the
            engineering behind each result.
          </p>
        </div>

        <ul className="mt-14 border-t border-signal-ink/20">
          {articlePreviews.map((a) => {
            const row = (
              <span className="group grid grid-cols-12 items-baseline gap-4 border-b border-signal-ink/20 py-6">
                <span className="col-span-12 font-display text-[clamp(1.6rem,3.4vw,3rem)] leading-[0.95] transition-colors group-hover:text-accent md:col-span-8">
                  {a.title}
                </span>
                <span className="col-span-6 font-mono-tag text-[10px] uppercase tracking-[0.14em] opacity-60 md:col-span-2">
                  {a.topics[0]}
                </span>
                <span className="col-span-6 text-right font-mono-tag text-[10px] uppercase tracking-[0.14em] opacity-60 md:col-span-2">
                  {a.readTime ?? a.stage}
                </span>
              </span>
            );
            return <li key={a.index}>{a.to ? <Link to={a.to}>{row}</Link> : row}</li>;
          })}
        </ul>
      </div>
    </section>
  );
}

/* ───────────── 7. "Let's talk" panel that rises at the end ───────────── */
export function JettTalk() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const y = useTransform(scrollYProgress, [0, 1], ["35%", "0%"]);
  const radius = useTransform(scrollYProgress, [0, 1], [48, 0]);

  return (
    <div ref={ref} className={`${BLEED} overflow-hidden`}>
      <motion.section
        style={reduce ? undefined : { y, borderTopLeftRadius: radius, borderTopRightRadius: radius }}
        className="flex min-h-[90vh] flex-col justify-between bg-accent px-[3vw] py-[6vh] text-white"
      >
        <div className="flex justify-between font-mono-tag text-[11px] uppercase tracking-[0.16em]">
          <span>[ Contact ]</span>
          <span>Available for 2027</span>
        </div>
        <Link to="/contact" className="group block">
          <h2 className="font-display text-[22vw] leading-[0.78] tracking-[-0.02em] transition-transform duration-700 group-hover:translate-x-[2vw]">
            Let’s talk
          </h2>
        </Link>
        <div className="flex flex-col justify-end gap-4 font-mono-tag text-[11px] uppercase tracking-[0.16em] sm:flex-row">
          <span>© {new Date().getFullYear()} {profile.name}</span>
        </div>
      </motion.section>
    </div>
  );
}
