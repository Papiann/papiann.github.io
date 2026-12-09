"use client";

import { useEffect, useRef, useState } from "react";
import { useMedia } from "@/lib/useMedia";

/**
 * YouTube embed in privacy-enhanced mode. The player loads when it nears the viewport and starts
 * muted (browsers block autoplay with sound); under Reduce Motion it waits for the visitor to press play.
 */
export function YouTube({ id, title }: { id: string; title: string }) {
  const reduce = useMedia("(prefers-reduced-motion: reduce)");
  const box = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -20% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const params = new URLSearchParams({ rel: "0", playsinline: "1", ...(reduce ? {} : { autoplay: "1", mute: "1" }) });

  return (
    <div ref={box} className="fig fig-video">
      {near && (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?${params}`}
          title={title}
          allow="autoplay; accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      )}
    </div>
  );
}
