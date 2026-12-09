"use client";

// 滚动进入视口时触发动画
// 用法：<Reveal>...</Reveal>  或 <Reveal delay={1}>...</Reveal>
import { useEffect, useRef, type ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  delay?: 0 | 1 | 2 | 3 | 4 | 5; // delay 0-5
  className?: string;
  as?: "div" | "section" | "article" | "li" | "span";
  /** 只触发一次（默认 true） */
  once?: boolean;
}

export function Reveal({ children, delay = 0, className = "", as = "div", once = true }: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.classList.toggle("awaiting-reveal", el.getBoundingClientRect().top >= window.innerHeight);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.classList.remove("awaiting-reveal");
            if (once) observer.disconnect();
          } else if (!once) {
            el.classList.add("awaiting-reveal");
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    observer.observe(el);
    return () => { observer.disconnect(); el.classList.remove("awaiting-reveal"); };
  }, [once]);

  const Tag = as;
  const classes = [
    "reveal",
    delay > 0 ? `reveal-delay-${delay}` : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <Tag ref={(element: HTMLElement | null) => { ref.current = element; }} className={classes}>
      {children}
    </Tag>
  );
}
