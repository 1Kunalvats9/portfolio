"use client";
import React, { useEffect, useRef } from "react";
import { useGSAP } from "./GSAPProvider";
import {
  SiNextdotjs,
  SiReact,
  SiTailwindcss,
  SiPrisma,
  SiMysql,
  SiGreensock,
  SiNodedotjs,
  SiExpress,
  SiJavascript,
  SiPython,
  SiTypescript,
  SiReact as SiReactNative,
} from "react-icons/si";

const skills = [
  { name: "Next.js", Icon: SiNextdotjs },
  { name: "React", Icon: SiReact },
  { name: "React Native", Icon: SiReactNative },
  { name: "Tailwind CSS", Icon: SiTailwindcss },
  { name: "TypeScript", Icon: SiTypescript },
  { name: "JavaScript", Icon: SiJavascript },
  { name: "GSAP", Icon: SiGreensock },
  { name: "Prisma", Icon: SiPrisma },
  { name: "SQL", Icon: SiMysql },
  { name: "Node.js", Icon: SiNodedotjs },
  { name: "Express", Icon: SiExpress },
  { name: "Python", Icon: SiPython },
];

export default function SkillsGrid() {
  const { gsap } = useGSAP();
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".skill-pill", {
        scrollTrigger: { trigger: ref.current, start: "top 80%" },
        opacity: 0,
        y: 16,
        duration: 0.5,
        ease: "power2.out",
        stagger: { each: 0.04, from: "random" },
      });
    }, ref);
    return () => ctx.revert();
  }, [gsap]);

  return (
    <section ref={ref} className="relative bg-black text-white py-20 md:py-28">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none opacity-25">
        <div className="text-[30vw] md:text-[18vw] font-extrabold text-fuchsia-500/60 mix-blend-screen">
          skills
        </div>
      </div>
      <div className="relative max-w-7xl mx-auto px-6">
        <div className="text-sm uppercase tracking-widest text-neutral-400 mb-6">Skills</div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 md:gap-4">
          {skills.map(({ name, Icon }) => (
            <div
              key={name}
              className="skill-pill group relative flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 backdrop-blur-md px-4 py-3 text-sm text-neutral-100"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/10">
                <Icon className="text-neutral-100" />
              </span>
              <span>{name}</span>
              <span className="pointer-events-none absolute -inset-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[radial-gradient(200px_200px_at_50%_120%,rgba(255,0,150,0.25),transparent_60%)] rounded-2xl" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


