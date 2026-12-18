import { useLayoutEffect, useRef } from "react";
import { Icon, Label } from "./ui.jsx";
import { Link } from "./homeLinks.jsx";
import "./firstCallDeal.css";

const clamp = (value) => Math.max(0, Math.min(1, value));
const smooth = (t) => t * t * (3 - 2 * t);
const half = 8;

// Only the flat face has a real link. The curled strips are visual copies.
function Face({ item, live = false }) {
  const { topic, quote, action, to } = item;
  return (
    <div className="ck-deal-face">
      <h3>{topic}</h3>
      <blockquote>“{quote}”</blockquote>
      {live ? <Link to={to}>{action}</Link> : (
        <span className="ck-link">{action}<Icon name="arrow" size={16} /></span>
      )}
    </div>
  );
}

function Surface({ item, live, style }) {
  return (
    <div className="ck-deal-surface" style={style}>
      <Face item={item} live={live} />
    </div>
  );
}

// Hinge each slice to the previous one, working out from the card's spine.
function Slice({ item, right, index = 0 }) {
  const count = half * 2;
  const column = right ? half + index : half - index - 1;
  const edge = right ? "left" : "right";
  const style = {
    [edge]: index ? "100%" : "50%",
    width: index ? "100%" : 100 / count + "%",
    transformOrigin: right ? "left" : "right",
    transform: `rotateY(calc(var(--${right ? "right" : "left"}) * ${index ? 1 : 0.5}deg))`,
  };
  return (
    <div className="ck-deal-slice" style={style}>
      <div className="ck-deal-crop">
        <Surface item={item} style={{ left: -column * 100 + "%", width: count * 100 + "%" }} />
      </div>
      {index + 1 < half && <Slice item={item} right={right} index={index + 1} />}
    </div>
  );
}

// Adapted from the supplied Card Deal motion. Positions are relative to each
// card's natural grid cell so the final layout can size itself to the copy.
function dealCard(card, run, fromBottom, side, width, height) {
  const t = clamp(run);
  const u = (1 - t) ** 1.45;
  const turn = (1 - t) ** 1.5;
  const x = side * width * (0.2 * u * u + 0.06 * u * (1 - u));
  const y = fromBottom * u * u + height * 0.6 * u * (1 - u);
  const z = Math.sin(Math.PI * t) * 140;
  const curl = 100 * (1 - t) ** 1.2;
  const fill = smooth(clamp(t / 0.55)) * (1 - smooth(clamp((run - 0.95) / 0.4)));
  const state = t === 0 ? "waiting" : curl > 0.25 ? "flying" : "landed";
  if (card.dataset.state !== state) card.dataset.state = state;
  card.style.transform = t > 0 && t < 1
    ? `translate3d(${x}px,${y}px,${z}px) rotateX(${28 * turn}deg) rotateY(${-side * 62 * turn ** 1.3}deg) rotateZ(${-side * 58 * turn ** 1.2}deg)`
    : "";
  card.style.setProperty("--left", -curl / half * (side > 0 ? 1 : 0.08));
  card.style.setProperty("--right", curl / half * (side < 0 ? 1 : 0.08));
  card.style.setProperty("--shade", curl / 300);
  card.style.setProperty("--fill", fill);
  return smooth(clamp((t - 0.6) / 0.4));
}

function animateDeal(section) {
  const panel = section.firstElementChild;
  const grid = panel.querySelector(".ck-deal-grid");
  const cards = [...grid.children];
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const flight = 0.76 / (1 + (cards.length - 1) * 0.32);
  const step = flight * 0.32;
  let width, height, overflow, distances, travel;
  let progress = null;
  let frame = 0;
  let last = 0;
  let visible = false;
  let x = 0, y = 0, tx = 0, ty = 0;

  function paint(now) {
    frame = 0;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const target = clamp(-section.getBoundingClientRect().top / travel);
    // Moving the light alone shouldn't repaint the card geometry.
    if (progress !== target) {
      if (progress === null || Math.abs(target - progress) < 0.0001) progress = target;
      else progress += (target - progress) * (1 - Math.exp(-dt * 7));
      const startPan = 0.04 + flight * 0.8;
      const pan = overflow * smooth(clamp((progress - startPan) / (0.95 - startPan)));
      grid.style.translate = `0 ${-pan}px`;
      panel.style.setProperty("--exit", clamp((progress - 0.01) * 11));
      let formed = 0;
      cards.forEach((card, index) => {
        const run = (progress - 0.04 - index * step) / flight;
        const from = distances[index] + pan;
        formed += dealCard(card, run, from, index % 2 ? 1 : -1, width, height);
      });
      panel.style.setProperty("--formed", formed / cards.length);
    }
    x += (tx - x) * (1 - Math.exp(-dt * 6));
    y += (ty - y) * (1 - Math.exp(-dt * 6));
    panel.style.setProperty("--gx", x + "px");
    panel.style.setProperty("--gy", y + "px");
    if (progress !== target || Math.abs(tx - x) + Math.abs(ty - y) > 0.5) wake();
  }

  function wake() {
    if (visible && !frame && !motion.matches) frame = requestAnimationFrame(paint);
  }
  function layout() {
    cancelAnimationFrame(frame);
    frame = 0;
    section.toggleAttribute("data-pinned", !motion.matches);
    if (motion.matches) {
      grid.style.translate = "";
      for (const card of cards) card.style.transform = "";
      return;
    }
    width = panel.clientWidth;
    height = panel.clientHeight;
    tx = x = width / 2;
    ty = y = height / 2;
    const top = Math.max(height * 0.16, (height - grid.offsetHeight) / 2 + height * 0.02);
    overflow = Math.max(0, grid.offsetHeight - height * 0.72);
    // Keep both rows in view when the larger grid still fits the viewport.
    if (grid.offsetHeight <= height) {
      overflow = Math.min(overflow, top - (height - grid.offsetHeight) / 2);
    }
    travel = height * 2.6 + overflow * 1.6;
    section.style.setProperty("--travel", travel + "px");
    grid.style.setProperty("--grid-top", top + "px");
    distances = cards.map(card => height * 1.08 + card.offsetHeight * 0.25 - top - card.offsetTop);
    progress = null;
    paint(performance.now());
  }
  function move(event) {
    if (event.pointerType !== "mouse") return;
    const rect = panel.getBoundingClientRect();
    tx = event.clientX - rect.left;
    ty = event.clientY - rect.top;
    wake();
  }
  function resetLight() {
    tx = width / 2;
    ty = height / 2;
    wake();
  }
  function focus(event) {
    if (motion.matches || !event.target.matches(":focus-visible")) return;
    const index = cards.indexOf(event.target.closest("article"));
    if (index < 0) return;
    // Tab navigation must also bring off-screen cards into view.
    const position = overflow ? 0.04 + flight + index * step + 0.09 : 0.95;
    // Include the part still covered by Key Facts when tabbing into the pinned panel.
    const revealTop = section.parentElement.getBoundingClientRect().top;
    window.scrollBy({ top: revealTop + travel * position, behavior: "instant" });
    cancelAnimationFrame(frame);
    progress = null;
    paint(performance.now());
  }
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) section.setAttribute("data-entered", "");
    wake();
  });
  const resize = new ResizeObserver(layout);
  layout();
  observer.observe(section);
  resize.observe(panel);
  resize.observe(grid);
  window.addEventListener("scroll", wake, { passive: true });
  panel.addEventListener("pointermove", move);
  panel.addEventListener("pointerleave", resetLight);
  grid.addEventListener("focusin", focus);
  motion.addEventListener("change", layout);
  return () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    resize.disconnect();
    window.removeEventListener("scroll", wake);
    panel.removeEventListener("pointermove", move);
    panel.removeEventListener("pointerleave", resetLight);
    grid.removeEventListener("focusin", focus);
    motion.removeEventListener("change", layout);
  };
}

export function FirstCallDeal({ topics }) {
  const section = useRef(null);
  useLayoutEffect(() => animateDeal(section.current), []);
  return (
    <section className="ck-deal" ref={section} aria-labelledby="calls-title">
      <div className="ck-deal-panel">
        <header className="wrap">
          <div>
            <Label>We hear you</Label>
            <h2 id="calls-title">What people tell us <span>when they first call</span></h2>
            <p>Different starting points. Each has a route.</p>
          </div>
        </header>
        <div className="ck-deal-grid wrap">
          {topics.map(item => (
            <article key={item.topic}>
              <Surface item={item} live />
              <div className="ck-deal-bend" aria-hidden="true">
                <Slice item={item} right />
                <Slice item={item} right={false} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
