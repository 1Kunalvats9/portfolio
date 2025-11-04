"use client";
import Link from "next/link";
import Image from "next/image";
import React, { useEffect, useRef } from "react";
import { useGSAP } from "./GSAPProvider";

export default function Footer() {
  const year = new Date().getFullYear();
  const imgRef = useRef(null);
  const containerRef = useRef(null);
  const { gsap } = useGSAP();

  useEffect(() => {
    if (!imgRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        imgRef.current,
        { y: 180, opacity: 0, scale: 0.9 }, // start much lower and slightly smaller
        {
          y: 0,
          opacity: 1,
          scale: 1.08, // slightly scaled up for visual depth
          duration: 1.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current || imgRef.current,
            start: "top bottom", // when footer enters viewport
            once: true,
          },
        }
      );
    });

    return () => ctx.revert();
  }, [gsap]);

  return (
    <footer ref={containerRef} className="relative bg-black text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
          <div className="md:col-span-7">
            <h3 className="text-[#CDDC9C] text-xl md:text-2xl font-semibold leading-snug">
              Do you have any questions or ideas for a website? Write to me — I will
              advise you and help you implement your project.
            </h3>
            <div className="mt-6">
              <Link
                href="#contact"
                className="text-[#CDDC9C] underline underline-offset-4 decoration-white/30 hover:decoration-[#CDDC9C] transition"
              >
                ↳ Discuss project
              </Link>
            </div>
          </div>
          <div className="md:col-span-5 flex md:justify-end gap-6 text-sm text-neutral-300">
            <Link href="https://wa.me/917878117101" target="_blank" className="hover:text-white">
              WhatsApp ↗
            </Link>
            <Link href="https://instagram.com/1kunal_vats9" target="_blank" className="hover:text-white">
              Instagram ↗
            </Link>
            <Link
              href="https://github.com/1Kunalvats9"
              target="_blank"
              className="hover:text-white"
            >
              GitHub ↗
            </Link>
          </div>
        </div>
      </div>

      {/* Animated image */}
      <div
        ref={imgRef}
        className="relative w-full flex justify-center"
        style={{ height: "56vh" }}
      >
        <Image
          src="/footer-date.webp"
          alt="footer graphic"
          fill
          priority
          className="object-contain object-bottom opacity-100"
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 pb-8 flex items-center justify-between text-xs text-neutral-400">
        <div>© {year} Kunal Vats</div>
        <div className="flex gap-6">
          <Link href="#" className="hover:text-white">
            Download brief
          </Link>
          <Link href="#" className="hover:text-white">
            Privacy
          </Link>
        </div>
      </div>
    </footer>
  );
}
