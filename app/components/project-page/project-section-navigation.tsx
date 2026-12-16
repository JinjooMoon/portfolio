"use client";

import { useEffect, useRef, useState } from "react";

type SectionItem = { label: string; targetId: string };

export function ProjectSectionNavigation({ items }: { items: SectionItem[] }) {
  const [activeId, setActiveId] = useState(items[0]?.targetId ?? "");
  const navigationRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const updateActiveSection = () => {
      frame = 0;
      const navigation = navigationRef.current;
      if (!navigation || !navigation.getClientRects().length) return;

      const navBottom = navigation.getBoundingClientRect().bottom;
      const readingLine = navBottom + Math.min(96, Math.max(0, window.innerHeight - navBottom) * 0.25);
      let closestId = items[0]?.targetId;
      let closestDistance = Infinity;
      for (const item of items) {
        const section = document.getElementById(item.targetId);
        if (!section) continue;
        const rect = section.getBoundingClientRect();
        const distance = Math.max(rect.top - readingLine, readingLine - rect.bottom, 0);
        if (distance < closestDistance) {
          closestId = item.targetId;
          closestDistance = distance;
        }
      }
      if (closestId) setActiveId(closestId);
    };
    const scheduleUpdate = () => {
      if (!frame) frame = requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      cancelAnimationFrame(frame);
    };
  }, [items]);

  return (
    <div className="project-section-nav" ref={navigationRef}>
      <select
        aria-label="Case study section"
        value={activeId}
        onChange={(event) => {
          const targetId = event.target.value;
          setActiveId(targetId);
          document.getElementById(targetId)?.scrollIntoView({
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
            block: "start",
          });
        }}
      >
        {items.map((item) => <option key={item.targetId} value={item.targetId}>{item.label}</option>)}
      </select>
    </div>
  );
}
