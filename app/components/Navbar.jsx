"use client";
import React from "react";

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-5 text-white">
      <div className="relative w-full max-w-7xl mx-auto flex items-center justify-between px-6 py-6">
        <div className="pointer-events-auto select-none">
          <div className="uppercase font-bold tracking-[0.035em] leading-[.9] text-[12px] sm:text-[14px]">
            <div>Kunal</div>
            <div>Vats</div>
          </div>
        </div>
        <div className="absolute left-1/2 -translate-x-1/2 pointer-events-none">
          <span className="text-[14px] sm:text-[16px] font-medium uppercase leading-none">Portfolio</span>
        </div>
        <div className="pointer-events-auto">
          <div className="rounded-md bg-neutral-100 text-black px-4 py-2 text-[12px] sm:text-[13px] uppercase font-semibold">Created ▪ Developed</div>
        </div>
      </div>
    </header>
  );
};

export default Header;
