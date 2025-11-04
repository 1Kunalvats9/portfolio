"use client";
import React, { useEffect, useMemo, useRef } from "react";
import Image from "next/image";
import { useGSAP } from "./GSAPProvider";

const demoWorks = [
  {
    title: "Apni Dukan",
    subtitle: "Inventory Management system",
    image:
      "https://images.unsplash.com/photo-1514326640560-7d063ef2aed5?q=80&w=1600&auto=format&fit=crop",
  },
  {
    title: "KIRILL NAGIEV",
    subtitle: "Actor and host",
    image:
      "https://images.unsplash.com/photo-1549924231-f129b911e442?q=80&w=1600&auto=format&fit=crop",
  },
  {
    title: "PRODUCT LAUNCH",
    subtitle: "Landing page",
    image:
      "https://images.unsplash.com/photo-1545235617-9465d2a55698?q=80&w=1600&auto=format&fit=crop",
  },
];

export default function RecentWorks({ items }) {
  const works = useMemo(() => items || demoWorks, [items]);
  const sectionRef = useRef(null);
  const { gsap } = useGSAP();

  useEffect(() => {
    const container = sectionRef.current;
    if (!container) return;

    const ctx = gsap.context(() => {
      gsap.from(container.querySelectorAll(".rw-card"), {
        scrollTrigger: { trigger: container, start: "top 80%" },
        opacity: 0,
        y: 24,
        duration: 0.6,
        ease: "power2.out",
        stagger: 0.12,
      });

      container.querySelectorAll(".rw-card").forEach((el) => {
        el.addEventListener("mouseenter", () => {
          gsap.to(el, { y: -8, scale: 1.01, duration: 0.3, ease: "power2.out" });
        });
        el.addEventListener("mouseleave", () => {
          gsap.to(el, { y: 0, scale: 1, duration: 0.4, ease: "power2.out" });
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [gsap]);

  return (
    <section ref={sectionRef} className="bg-black text-white">
      <div className="max-w-7xl mx-auto px-6 py-16 flex items-center justify-between">
        <h3 className="text-neutral-400 text-sm uppercase tracking-widest">Recent work</h3>
        <div className="text-neutral-400 text-sm">See all →</div>
      </div>
      <div className="max-w-7xl mx-auto px-6 pb-24 grid grid-cols-1 md:grid-cols-2 gap-6">
        {works.map((w, idx) => (
          <article key={idx} className="rw-card relative rounded-2xl overflow-hidden bg-neutral-900/40">
            <div style={{ height: "48vh" }}>
              <Image src={w.image} alt={w.title} fill priority={idx === 0} className="object-cover" />
            </div>
            <div className="absolute inset-0 bg-linear-to-t from-black/40 to-black/10" />
            <div className="absolute left-6 bottom-6 md:left-8 md:bottom-8">
              <div className="inline-block backdrop-blur-md bg-white/10 text-white text-xs px-3 py-1 rounded-full mb-3">
                {w.subtitle}
              </div>
              <div className="text-3xl md:text-5xl font-semibold">{w.title}</div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}


