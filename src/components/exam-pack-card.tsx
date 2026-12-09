"use client";

import { useEffect, useState } from "react";
import { examPackStart, examPackEnd, examPackUrl } from "./exam-pack";

function secondsRemaining() {
  const now = Date.now();
  return now < examPackStart ? 0 : Math.max(0, Math.ceil((examPackEnd - now) / 1000));
}

export function ExamPackCard({ staticHomepage = false }: { staticHomepage?: boolean }) {
  const [seconds, setSeconds] = useState<number | null>(null);
  useEffect(() => {
    let timer: number | undefined;
    function tick() {
      window.clearTimeout(timer);
      setSeconds(secondsRemaining());
      const now = Date.now();
      if (now < examPackEnd && !document.hidden) {
        const delay = now < examPackStart ? examPackStart - now : 1000 - now % 1000;
        timer = window.setTimeout(tick, Math.min(delay, 2_147_483_647));
      }
    }
    tick();
    window.addEventListener("pageshow", tick);
    document.addEventListener("visibilitychange", tick);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("pageshow", tick);
      document.removeEventListener("visibilitychange", tick);
    };
  }, []);
  if (seconds === 0 || (seconds === null && staticHomepage)) return null;

  const days = Math.floor((seconds ?? 0) / 86400);
  const clock = [Math.floor((seconds ?? 0) / 3600) % 24, Math.floor((seconds ?? 0) / 60) % 60, (seconds ?? 0) % 60]
    .map(part => String(part).padStart(2, "0")).join(":");
  return <section id="exam-pack" className="home-appreciation exam-pack" aria-labelledby="exam-pack-title">
    <div className="home-appreciation-copy">
      <div className="exam-pack-date">限时三天 <span aria-hidden="true">·</span> <span role="timer" aria-live="off">{seconds === null ? "12 月 13 日零点截止" : `剩余 ${days} 天 ${clock}`}</span></div>
      <h2 id="exam-pack-title">紧急考前速通包</h2>
      <p>含四六级考前预测卷，先到先得<span className="exam-pack-flames" aria-hidden="true">{seconds === null ? "" : "🔥".repeat(Math.ceil(seconds / 86400))}</span></p>
    </div>
    <a className="appreciation-action exam-pack-buy" href={examPackUrl} target="_blank" rel="noopener noreferrer">去爱发电获取 <span aria-hidden="true">↗</span></a>
  </section>;
}
