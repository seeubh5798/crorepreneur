"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type TypeOnViewProps = {
  lines: readonly string[];
  /** Words in the text set apart while they type (bold, glowing), e.g. "in-house AI". */
  highlight?: string;
  /** Time per typed character, in ms (a little varied, like a person typing). */
  type?: number;
  /** Rest at the end of each line, in ms. */
  rest?: number;
};

/**
 * Lines that type themselves out when they come into view: on arrival from the menu, and
 * again each time the visitor scrolls away and comes back. Uses the same markup and caret as
 * TypeLines (the cover headline), so every character keeps its place and nothing reflows.
 * For visitors who prefer reduced motion, and without script, the text is simply there.
 * Hidden from assistive tech: pair it with a plain copy of the text.
 */
export function TypeOnView({ lines, highlight, type = 46, rest = 420 }: TypeOnViewProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const chars = useMemo(() => lines.map((line) => Array.from(line)), [lines]);
  const total = chars.reduce((sum, line) => sum + line.length, 0);
  const lineEnds = useMemo(() => chars.map((_, i) => chars.slice(0, i + 1).flat().length), [chars]);
  // Which characters belong to the highlighted words, counted across all lines.
  const marked = useMemo(() => {
    const flat = lines.join("");
    const set = new Set<number>();
    if (!highlight) return set;
    let at = flat.indexOf(highlight);
    while (at >= 0) {
      for (let i = 0; i < Array.from(highlight).length; i++) set.add(at + i);
      at = flat.indexOf(highlight, at + highlight.length);
    }
    return set;
  }, [lines, highlight]);
  const [shown, setShown] = useState(total);
  const [done, setDone] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    if (!el) return;
    let timer = 0;
    let running = false;
    let away = true;
    const typeOut = () => {
      running = true;
      setDone(false);
      let count = 0;
      setShown(0);
      const tick = () => {
        count += 1;
        setShown(count);
        if (count >= total) {
          running = false;
          setDone(true);
          return;
        }
        const jitter = ((count * 37) % 23) - 8;
        timer = window.setTimeout(tick, lineEnds.includes(count) ? rest : type + jitter);
      };
      timer = window.setTimeout(tick, 260);
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        if (!entry.isIntersecting) {
          away = true;
          return;
        }
        if (away && !running) {
          away = false;
          typeOut();
        }
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearTimeout(timer);
    };
  }, [total, lineEnds, type, rest]);

  return (
    <span ref={ref} aria-hidden="true" className="type-lines" data-holding={done || undefined}>
      {chars.map((line, lineIndex) => (
        <span key={lineIndex} className="type-line">
          {line.map((char, charIndex) => {
            const i = (lineIndex === 0 ? 0 : lineEnds[lineIndex - 1]) + charIndex;
            const caret = shown === 0 ? (i === 0 ? "before" : undefined) : i === shown - 1 ? "after" : undefined;
            return (
              <span key={i} className="type-char" data-on={i < shown || undefined} data-caret={caret} data-hl={marked.has(i) || undefined}>
                {char}
              </span>
            );
          })}
        </span>
      ))}
    </span>
  );
}
