"use client";
import React, { useEffect, useRef } from "react";
import { useGSAP } from "./GSAPProvider";

export function SplitSection({ label, headline, children }) {
  const sectionRef = useRef(null);
  const { gsap } = useGSAP();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(sectionRef.current.querySelector(".split-left"), {
        scrollTrigger: { trigger: sectionRef.current, start: "top 85%" },
        opacity: 0,
        y: 24,
        duration: 0.6,
        ease: "power2.out",
      });
      gsap.from(sectionRef.current.querySelector(".split-right"), {
        scrollTrigger: { trigger: sectionRef.current, start: "top 80%" },
        opacity: 0,
        y: 24,
        duration: 0.6,
        delay: 0.1,
        ease: "power2.out",
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [gsap]);

  return (
    <section ref={sectionRef} className="bg-black text-neutral-200 border-t border-neutral-900">
      <div className="max-w-7xl mx-auto px-6 py-20 md:py-28 grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-10">
        <div className="split-left md:col-span-6">
          {label && (
            <div className="text-xs uppercase tracking-widest text-neutral-500 mb-4">{label}</div>
          )}
          <h2 className="leading-[0.95] font-semibold text-[10vw] md:text-[5vw] text-white">
            {headline}
          </h2>
        </div>
        <div className="split-right md:col-span-6 text-neutral-300">
          {children}
        </div>
      </div>
    </section>
  );
}


