"use client";
import React, { createContext, useContext, useEffect, useMemo } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

const GSAPContext = createContext({ gsap });

export function useGSAP() {
  return useContext(GSAPContext);
}

export default function GSAPProvider({ children }) {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.defaults({ markers: false });
    // ensure layout is measured after mount/content load
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    const onResize = () => ScrollTrigger.refresh();
    window.addEventListener("resize", onResize);
    window.addEventListener("load", onResize);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("load", onResize);
    };
  }, []);

  const value = useMemo(() => ({ gsap }), []);
  return <GSAPContext.Provider value={value}>{children}</GSAPContext.Provider>;
}


