"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

type CursorState = {
  kind: "default" | "hover" | "label";
  label?: string;
};

const INTERACTIVE_SELECTOR =
  "a, button, [role='button'], [data-cursor]";
const FORM_SELECTOR = "input, textarea, select, [contenteditable='true']";

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [cursor, setCursor] = useState<CursorState>({ kind: "default" });
  const shownRef = useRef(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);

  const ringX = useSpring(x, { stiffness: 360, damping: 34, mass: 0.45 });
  const ringY = useSpring(y, { stiffness: 360, damping: 34, mass: 0.45 });
  const dotX = useSpring(x, { stiffness: 900, damping: 52, mass: 0.18 });
  const dotY = useSpring(y, { stiffness: 900, damping: 52, mass: 0.18 });

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.innerWidth < 1024) return;

    setEnabled(true);
    document.documentElement.classList.add("has-custom-cursor");

    const handleMove = (event: MouseEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
      if (!shownRef.current) {
        shownRef.current = true;
        setVisible(true);
      }
    };

    const handleOver = (event: MouseEvent) => {
      const target = event.target as Element | null;
      if (target?.closest?.(FORM_SELECTOR)) {
        shownRef.current = false;
        setVisible(false);
        setCursor((prev) => (prev.kind === "default" ? prev : { kind: "default" }));
        return;
      }
      const interactive = target?.closest?.(INTERACTIVE_SELECTOR);
      if (!interactive) {
        setCursor((prev) => (prev.kind === "default" ? prev : { kind: "default" }));
        return;
      }

      const label = interactive.getAttribute("data-cursor-label");
      if (label) {
        setCursor((prev) =>
          prev.kind === "label" && prev.label === label
            ? prev
            : { kind: "label", label }
        );
      } else {
        setCursor((prev) => (prev.kind === "hover" ? prev : { kind: "hover" }));
      }
    };

    const handleLeave = () => {
      shownRef.current = false;
      setVisible(false);
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    window.addEventListener("mouseover", handleOver, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseover", handleOver);
      document.removeEventListener("mouseleave", handleLeave);
      document.documentElement.classList.remove("has-custom-cursor");
    };
  }, [x, y]);

  if (!enabled) return null;

  const isLabel = cursor.kind === "label";
  const isHover = cursor.kind !== "default";
  const ringSize = isLabel ? 76 : isHover ? 42 : 24;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9998] hidden overflow-hidden lg:block"
    >
      <motion.div className="absolute left-0 top-0" style={{ x: ringX, y: ringY }}>
        <motion.div
          className="flex items-center justify-center rounded-full"
          animate={{
            width: ringSize,
            height: ringSize,
            opacity: visible ? 1 : 0,
            borderColor: isHover ? "#FF4D24" : "#85857D",
            backgroundColor: isLabel ? "#FF4D24" : "transparent",
          }}
          transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
          style={{
            marginLeft: -ringSize / 2,
            marginTop: -ringSize / 2,
            borderWidth: 1,
            borderStyle: "solid",
          }}
        >
          {isLabel && cursor.label ? (
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#101110]">
              {cursor.label}
            </span>
          ) : null}
        </motion.div>
      </motion.div>

      <motion.div className="absolute left-0 top-0" style={{ x: dotX, y: dotY }}>
        <motion.div
          className="h-1.5 w-1.5 rounded-full bg-[#F2EFE6]"
          style={{ marginLeft: -3, marginTop: -3 }}
          animate={{ opacity: visible && !isLabel ? 1 : 0 }}
          transition={{ duration: 0.12 }}
        />
      </motion.div>
    </div>
  );
}
