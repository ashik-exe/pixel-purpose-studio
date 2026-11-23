import { useEffect, useRef, useState, type ElementType, type ReactNode, type CSSProperties } from "react";

export function useInView<T extends Element>(options: IntersectionObserverInit = { threshold: 0.15 }) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) {
        setInView(true);
        io.disconnect();
      }
    }, options);
    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return { ref, inView };
}

/** Fades and lifts its children in when scrolled into view. */
export function Reveal({
  children,
  delay = 0,
  as: Tag = "div",
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  as?: ElementType;
  className?: string;
}) {
  const { ref, inView } = useInView<HTMLElement>({ threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  return (
    <Tag ref={ref} data-visible={inView} className={`reveal ${className}`} style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}>
      {children}
    </Tag>
  );
}

/** Splits text into words that rise from a mask when visible. */
export function SplitWords({ text, className = "", baseDelay = 0, step = 70 }: { text: string; className?: string; baseDelay?: number; step?: number }) {
  const { ref, inView } = useInView<HTMLSpanElement>({ threshold: 0.2 });
  return (
    <span ref={ref} className={className} aria-label={text}>
      {text.split(" ").map((w, i) => (
        <span key={i} className="mask-line" aria-hidden>
          <span
            className={inView ? "rise" : "inline-block translate-y-[110%]"}
            style={{ "--d": `${baseDelay + i * step}ms` } as CSSProperties}
          >
            {w}&nbsp;
          </span>
        </span>
      ))}
    </span>
  );
}
