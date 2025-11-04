"use client";
import React, { useEffect, useRef } from "react";
import { useGSAP } from "./GSAPProvider";

const cards = [
  {
    title: "Design only",
    chips: ["Figma", "PS", "AI"],
  },
  {
    title: "Turnkey website",
    chips: ["Next.js", "Tilda", "Taptop"],
  },
  {
    title: "3D illustration",
    chips: ["Blender", "Spline 3D"],
  },
  {
    title: "Web & mobile app",
    chips: ["Design system", "Glide"],
  },
];

function GlassCard({ title, chips }) {
  const ref = useRef(null);
  const { gsap } = useGSAP();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // subtle float
    const hover = () => gsap.to(el, { y: -6, duration: 0.35, ease: "power2.out" });
    const leave = () => gsap.to(el, { y: 0, duration: 0.5, ease: "power2.out" });
    el.addEventListener("mouseenter", hover);
    el.addEventListener("mouseleave", leave);

    // liquid cursor glow following mouse
    const move = (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      el.style.setProperty("--mx", `${x}px`);
      el.style.setProperty("--my", `${y}px`);
    };
    el.addEventListener("mousemove", move);
    return () => {
      el.removeEventListener("mouseenter", hover);
      el.removeEventListener("mouseleave", leave);
      el.removeEventListener("mousemove", move);
    };
  }, [gsap]);

  return (
    <div
      ref={ref}
      className="relative rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md p-6 md:p-7 text-white overflow-hidden group"
      style={{
        WebkitMaskImage:
          "radial-gradient(220px 220px at var(--mx, -100px) var(--my, -100px), rgba(255,255,255,1), transparent 60%)",
        maskImage:
          "radial-gradient(220px 220px at var(--mx, -100px) var(--my, -100px), rgba(255,255,255,1), transparent 60%)",
      }}
    >
      <div className="pointer-events-none absolute -inset-20 bg-[radial-gradient(200px_200px_at_var(--mx,_-100px)_var(--my,_-100px),rgba(255,0,150,0.25),transparent_60%)] transition-opacity duration-300 opacity-0 group-hover:opacity-100" />
      <div className="relative">
        <div className="text-sm uppercase tracking-widest text-neutral-300">{title}</div>
        <div className="mt-4 flex flex-wrap gap-2">
          {chips.map((c) => (
            <span key={c} className="text-xs px-2.5 py-1 rounded-full bg-white/10 border border-white/10 text-neutral-200">
              {c}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ServicesSection() {
  const { gsap } = useGSAP();
  const ref = useRef(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".services-head", {
        scrollTrigger: { trigger: ref.current, start: "top 80%" },
        y: 20,
        opacity: 0,
        duration: 0.6,
        ease: "power2.out",
      });
      gsap.from(".services-card", {
        scrollTrigger: { trigger: ref.current, start: "top 75%" },
        y: 18,
        opacity: 0,
        duration: 0.5,
        ease: "power2.out",
        stagger: 0.08,
      });
    }, ref);
    return () => ctx.revert();
  }, [gsap]);

  return (
    <section ref={ref} className="relative bg-black text-white py-24 md:py-32">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none opacity-30">
        <div className="text-[22vw] md:text-[16vw] font-extrabold text-fuchsia-500/60 mix-blend-screen">
          services
        </div>
      </div>
      <div className="relative max-w-7xl mx-auto px-6">
        <div className="services-head text-sm uppercase tracking-widest text-neutral-400 mb-8">Services</div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
          {cards.map((c) => (
            <div key={c.title} className="services-card">
              <GlassCard title={c.title} chips={c.chips} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


