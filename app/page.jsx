"use client";
import React, { useEffect, useRef } from "react";
import GSAPProvider, { useGSAP } from "./components/GSAPProvider";
import { SplitSection } from "./components/Section";
import RecentWorks from "./components/RecentWorks";
import SkillsGrid from "./components/SkillsGrid";
import Footer from "./components/Footer";
import { motion } from "motion/react";

function Hero() {
  const containerRef = useRef(null);
  const { gsap } = useGSAP();
  const createdRef = useRef(null);
  const collectedRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const split = (el) => {
        if (!el) return [];
        const text = el.textContent || "";
        el.textContent = "";
        const chars = [];
        for (const ch of text.split("")) {
          const span = document.createElement("span");
          span.className = "inline-block will-change-transform";
          span.textContent = ch;
          el.appendChild(span);
          chars.push(span);
        }
        return chars;
      };

      const createdChars = split(createdRef.current);
      const collectedChars = split(collectedRef.current);

      gsap.set([createdChars, collectedChars].flat(), { opacity: 0, y: 24 });

      const tl = gsap.timeline();
      tl.to(createdChars, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.02 })
        .to(collectedChars, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.02 }, "<+0.15");
    }, containerRef);
    return () => ctx.revert();
  }, [gsap]);

  return (
    <section ref={containerRef} className="min-h-screen bg-black text-neutral-100 flex items-center justify-center">
      <div className="w-full px-6">
        <div className="leading-none select-none">
          <div ref={createdRef} className="text-[18vw] md:text-[14vw] font-semibold tracking-tight">Created</div>
          <div ref={collectedRef} className="text-[18vw] md:text-[14vw] font-semibold tracking-tight text-right">Developedccl</div>
        </div>
      </div>
    </section>
  );
}

function About() {
  const sectionRef = useRef(null);
  const { gsap } = useGSAP();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".about-copy", {
        scrollTrigger: { trigger: sectionRef.current, start: "top 80%" },
        opacity: 0,
        y: 24,
        duration: 0.6,
        ease: "power2.out",
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [gsap]);

  return (
    <section ref={sectionRef} className="bg-black text-neutral-300 py-28">
      <div className="max-w-3xl mx-auto px-6 about-copy">
        <h2 className="text-xl uppercase tracking-widest text-neutral-400 mb-4">About</h2>
        <p className="text-lg leading-relaxed text-neutral-200">
          I build calm, performant web experiences with React, Next.js, and tasteful motion. 
          Exploring premium, editorial aesthetics with restraint—less noise, more clarity.
        </p>
      </div>
    </section>
  );
}

export default function Page() {
  return (
    <GSAPProvider>
      <main className="bg-black">
        <Hero />
        <About />
        <SplitSection label="Services" headline={"Thoughtful structure. Precise deadlines."}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="space-y-5 text-base leading-relaxed"
          >
            <p>
              I design and build sites with a focus on hierarchy, readability and clean motion. 
              Landing pages, promo sites, and small stores—delivered with accuracy.
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-neutral-300">
              <li>— UX/UI for marketing sites</li>
              <li>— Next.js development</li>
              <li>— Component systems</li>
              <li>— Subtle GSAP animations</li>
            </ul>
          </motion.div>
        </SplitSection>
        <SplitSection label="Experience" headline={"Reliable delivery. Measurable results."}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.05 }}
            className="space-y-5 text-base leading-relaxed"
          >
            <p>
              Previously worked across freelancing agencies. I enjoy collaborating with founders and small teams
              to turn ideas into clear, elegant interfaces.
            </p>
            <div className="grid grid-cols-1 gap-3 text-neutral-300">
              <div>— Freelancer Frontend + Backend</div>
            </div>
          </motion.div>
        </SplitSection>
        <RecentWorks />
        <SkillsGrid />
        <Footer />
      </main>
    </GSAPProvider>
  );
}
