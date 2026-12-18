import { Children, cloneElement, isValidElement, useLayoutEffect, useRef } from "react";

// Keep the existing line breaks, emphasis and inline images in the heading.
function splitWords(children) {
  return Children.map(children, (child) => {
    if (typeof child === "string") {
      return child.split(/(\s+)/).map((part, i) =>
        /\S/.test(part) ? <span className="title-word" key={i}>{part}</span> : part
      );
    }
    if (!isValidElement(child) || !child.props.children) return child;
    return cloneElement(child, {}, splitWords(child.props.children));
  });
}

const fade = 500;
const stagger = 100;
const initialOpacity = 0.1;

export function SectionTitle({ as: Tag = "h2", manual = false, children, ...props }) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    if (manual) return;
    const title = ref.current;
    const words = title.querySelectorAll(".title-word");
    const duration = fade + stagger * (words.length - 1);
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let animations = [];

    function paint() {
      frame = 0;
      const { top, height } = title.getBoundingClientRect();
      // Start at top 90%, finish at center 50%, regardless of line wrapping.
      const progress = (0.9 * innerHeight - top) / (0.4 * innerHeight + height / 2);
      const time = duration * progress;
      words.forEach((word, index) => {
        const amount = Math.max(0, Math.min(1, (time - stagger * index) / fade));
        word.style.opacity = initialOpacity + (1 - initialOpacity) * amount;
      });
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(paint);
    }

    const visibility = new IntersectionObserver(([entry]) => {
      if (!title.isConnected || reduced.matches) return;
      if (entry.isIntersecting) window.addEventListener("scroll", schedule, { passive: true });
      else window.removeEventListener("scroll", schedule);
      schedule();
    });
    const size = new ResizeObserver(schedule);

    function stop() {
      visibility.disconnect();
      size.disconnect();
      window.removeEventListener("resize", schedule);
      window.removeEventListener("scroll", schedule);
      cancelAnimationFrame(frame);
      frame = 0;
      animations.forEach((animation) => animation.cancel());
      animations = [];
      words.forEach((word) => word.style.removeProperty("opacity"));
    }

    function start() {
      if (reduced.matches) return stop();
      // The hero is already in view on load. Play the same stagger without requiring a scroll.
      if (Tag === "h1") {
        animations = Array.from(words, (word, i) =>
          word.animate([{ opacity: initialOpacity }, { opacity: 1 }], {
            duration: fade, delay: i * stagger, fill: "backwards",
          })
        );
        return;
      }
      paint();
      visibility.observe(title);
      size.observe(title);
      window.addEventListener("resize", schedule);
    }

    start();
    reduced.addEventListener("change", start);
    return () => {
      reduced.removeEventListener("change", start);
      stop();
    };
  }, [Tag, manual]);

  return <Tag ref={ref} {...props}>{splitWords(children)}</Tag>;
}
