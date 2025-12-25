import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

/* ---------------------------------------------
   Reusable Per-Word Staggered Text Component
--------------------------------------------- */

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.045,
    },
  },
};

const wordVariants = {
  hidden: {
    opacity: 0,
    y: 20,
    filter: "blur(6px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.4,
      ease: "easeOut",
    },
  },
};

const StaggeredText = ({ text, highlight = [] }) => {
  return (
    <motion.span
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="inline-block"
    >
      {text.split(" ").map((word, i) => {
        const cleanWord = word.replace(/[^\w$]+/g, "");
        const isHighlighted = highlight.includes(cleanWord);

        return (
          <motion.span
            key={i}
            variants={wordVariants}
            className={`inline-block mr-2 ${
              isHighlighted ? "text-[#c5ef48]" : ""
            }`}
          >
            {word}
          </motion.span>
        );
      })}
    </motion.span>
  );
};

/* ---------------------------------------------
   Main Scroll Section
--------------------------------------------- */

const ScrollSection = () => {
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  /* -------- Text 1 -------- */
  const opacity1 = useTransform(smoothProgress, [0, 0.15, 0.22], [1, 1, 0]);
  const y1 = useTransform(smoothProgress, [0, 0.15, 0.22], [0, 0, -60]);
  const blur1 = useTransform(
    smoothProgress,
    [0.15, 0.22],
    ["blur(0px)", "blur(12px)"]
  );

  /* -------- Text 2 -------- */
  const opacity2 = useTransform(
    smoothProgress,
    [0.3, 0.38, 0.55, 0.63],
    [0, 1, 1, 0]
  );
  const y2 = useTransform(
    smoothProgress,
    [0.3, 0.38, 0.55, 0.63],
    [60, 0, 0, -60]
  );
  const blur2 = useTransform(
    smoothProgress,
    [0.3, 0.38, 0.55, 0.63],
    ["blur(12px)", "blur(0px)", "blur(0px)", "blur(12px)"]
  );

  /* -------- Text 3 -------- */
  const opacity3 = useTransform(smoothProgress, [0.75, 0.83, 1], [0, 1, 1]);
  const y3 = useTransform(smoothProgress, [0.75, 0.83], [60, 0]);
  const blur3 = useTransform(
    smoothProgress,
    [0.75, 0.83],
    ["blur(12px)", "blur(0px)"]
  );

  return (
    <section ref={sectionRef} className="relative h-[500vh] bg-black">
      {/* Sticky Container */}
      <div className="sticky top-0 flex h-screen w-full flex-col items-center justify-center overflow-hidden">
        {/* Top Label */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="absolute top-36 text-white text-[16px] tracking-[0.4em] uppercase font-bold"
        >
          The unfair advantage
        </motion.p>

        {/* Central Swapping Content */}
        <div className="relative flex w-full max-w-6xl items-center justify-center px-6">
          {/* -------- Text 1 -------- */}
          <motion.div
            style={{ opacity: opacity1, y: y1, filter: blur1 }}
            className="absolute text-center w-full"
          >
            <h2 className="md:text-[45px] text-[25px] font-medium text-white leading-[1.05] tracking-tight">
              <StaggeredText
                text="Big companies and venture-funded startups get elegant custom systems."
                highlight={["elegant", "custom", "systems"]}
              />
            </h2>
          </motion.div>

          {/* -------- Text 2 -------- */}
          <motion.div
            style={{ opacity: opacity2, y: y2, filter: blur2 }}
            className="absolute text-center w-full"
          >
            <h2 className="md:text-[45px] text-[25px] font-medium text-white leading-[1.05] tracking-tight">
              <StaggeredText
                text="Everyone else? Stuck with messy spreadsheets, chaotic Slack threads, and $150K dev shop quotes."
                highlight={["$150K", "dev", "shop", "quotes"]}
              />
            </h2>
          </motion.div>

          {/* -------- Text 3 -------- */}
          <motion.div
            style={{ opacity: opacity3, y: y3, filter: blur3 }}
            className="absolute text-center w-full"
          >
            <h2 className="md:text-[45px] text-[25px] font-medium text-white leading-[1.05] tracking-tight">
              <StaggeredText
                text="The gap is real. We are here to close it."
                highlight={["close"]}
              />
            </h2>
          </motion.div>
        </div>

        {/* Bottom Stats */}
        <div className="absolute bottom-20 w-full max-w-5xl md:px-10">
          <div className="grid grid-cols-3 gap-4 py-10 ">
            <div className="text-center group">
              <div className="text-[25px] md:text-6xl font-black text-white mb-2">
                350 <span className="text-[#c5ef48]">+</span>
              </div>
              <div className="text-zinc-500 text-xs uppercase tracking-widest md:font-bold font-medium group-hover:text-[#c5ef48] transition-colors">
                Projects
              </div>
            </div>

            <div className="text-center border-x border-zinc-800 group">
              <div className="text-[25px] md:text-6xl font-black text-white mb-2">
                90 <span className="text-[#c5ef48]">%</span>
              </div>
              <div className="text-zinc-500 text-xs uppercase tracking-widest md:font-bold font-medium group-hover:text-[#c5ef48] transition-colors">
                Long Term Clients
              </div>
            </div>

            <div className="text-center group">
              <div className="text-[25px] md:text-6xl font-black text-white mb-2">
                20 <span className="text-[#c5ef48]">+</span>
              </div>
              <div className="text-zinc-500 text-xs uppercase tracking-widest md:font-bold font-medium group-hover:text-[#c5ef48] transition-colors">
                Industries
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ScrollSection;
