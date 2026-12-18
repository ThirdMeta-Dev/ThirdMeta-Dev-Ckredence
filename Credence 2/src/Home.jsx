import { SectionTitle } from "./SectionTitle.jsx";
import { useState, useEffect, useLayoutEffect, useRef } from "react";
import { Label, Icon, Roll, site, contact } from "./ui.jsx";
import { Navigation, HouseFooter, CompactFooter } from "./HomeNavigation.jsx";
import { Reviews, ReviewReel, Support } from "./Investor.jsx";
import { FirstCallDeal } from "./FirstCallDeal.jsx";
import {
  Link,
  Newsletter,
  PreviewProvider,
  paths as p,
  book,
  latest,
  descriptor,
  risk,
} from "./homeLinks.jsx";
import content from "./content.json";
import questions from "./questions.json";
import investment from "./waysToInvest.json";

function IntroMessage({ split = false }) {
  return (
    <>
      <Label>{descriptor}</Label>
      <SectionTitle as="h1">
        We grow it,
        <br />
        and <span className="title-accent">stay</span>{split ? <br /> : " "}to prove it.
      </SectionTitle>
      <p>
        Portfolio management, investment advice, mutual funds and shares. Four
        routes, one house, and people who stay.
      </p>
      <Link to="fit" className="action">
        Find your fit
      </Link>
      <small>3 quick questions · no contact details needed</small>
    </>
  );
}

function Intro() {
  return (
    <section className="ck-intro">
      <img
        src="./media/mumbai-bay.png"
        fetchPriority="high"
        alt=""
        width="2172"
        height="724"
      />
      <div className="wrap">
        <IntroMessage />
        <Link to="#nri">Living abroad? Start at the NRI desk</Link>
      </div>
      <small>{risk}</small>
    </section>
  );
}

function PortraitIntro() {
  return (
    <section className="wrap ck-portrait-intro">
      <div className="ck-portrait-copy">
        <IntroMessage split />
      </div>
      <div className="ck-portrait-visual">
        <div className="ck-portrait-frame">
          <img src="./media/relationship-lead-placeholder.png" alt="" fetchPriority="high" />
        </div>
        <a href="#routes" className="ck-portrait-routes">
          <strong>{investment.label} <Icon name="external" size={18} /></strong>
          {routes.map(({ id, icon, title }) => (
            <span key={id}><Icon name={icon} size={16} />{title}</span>
          ))}
        </a>
        <a href="#nri" className="ck-portrait-nri">
          <span>Living abroad?</span>
          <strong>Start at the NRI desk <Icon name="arrow" size={18} /></strong>
        </a>
      </div>
      <ClientStrip />
      <small>{risk}</small>
    </section>
  );
}

// Illustrative wordmarks for layout review, pending the actual client list.
const sampleClients = [
  ["Avenlo", "M1 28 15 3h5L7 28zm10 0 10-18 10 18h-7l-3-6-3 6z"],
  ["Lunora", "M17 2a14 14 0 1 0 13 18A15 15 0 0 1 17 2ZM25 3l1.8 5.2L32 10l-5.2 1.8L25 17l-1.8-5.2L18 10l5.2-1.8Z"],
  ["Crestvale", "M1 24 12 5l5 9-4 7-1-2-3 5zm11 3L23 8l9 19h-7l-2.5-6-3.5 6z"],
  ["Orvian", "M16 1a15 15 0 1 0 15 15A15 15 0 0 0 16 1Zm0 6a9 9 0 1 1-9 9 9 9 0 0 1 9-9Zm0 4a5 5 0 1 0 5 5 5 5 0 0 0-5-5Z"],
  ["Nivaro", "M2 29V3l7 7v19zm2-26h10l14 26H18zm19 0h7v26l-7-7z"],
  ["Solenne", "M2 17a14 14 0 0 1 28 0ZM2 20h28v3H2zm4 6h20v3H6z"],
  ["Trevia", "M16 1 1 28h8L20 8zm1 17 6-10 9 20H14l3-6h6l-2-4z"],
  ["Kovara", "M2 3h7v26H2zm9 13L22 3h9L20 16l11 13h-9z"],
];

function ClientStrip() {
  const [paused, setPaused] = useState(false);
  return (
    <section className="wrap ck-client-strip" id="client-list" aria-label="Sample clients">
      <Label>Sample clients</Label>
      <div className="ck-client-window">
        <div className="ck-client-track" data-paused={paused}>
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1}>
              {sampleClients.map(([name, mark]) => (
                <li key={name}>
                  <svg viewBox="0 0 32 32" width="32" height="32" fill="currentColor" aria-hidden="true">
                    <path d={mark} fillRule="evenodd" />
                  </svg>
                  {name}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <button
        type="button"
        aria-label={paused ? "Resume client list" : "Pause client list"}
        onClick={() => setPaused((value) => !value)}
      >
        <Icon name={paused ? "play" : "pause"} />
      </button>
    </section>
  );
}

function TrustWithVerification() {
  return <Trust highlighted />;
}

function Trust({ highlighted = false }) {
  const facts = useStaggeredEntrance("a");
  const registrations = [
    ["SEBI PMS", "INP000007164", p.sebi],
    ["SEBI Investment Adviser", "INA000020846", p.sebi],
    ["AMFI · valid to Sep 2027", "ARN-52902", p.amfi],
  ];
  const offices = ["Surat", "Mumbai", "Vadodara"];
  return (
    <section ref={facts} className={highlighted ? "ck-trust wrap" : "ck-trust ck-trust-classic wrap"} aria-label="Key facts">
      <div className="ck-facts">
        <a href="#since-1987" aria-label="Since 1987">
          <strong>1987</strong>
          <span>Year founded</span>
        </a>
        <a href="#evidence" className={highlighted ? "ck-fact-performance" : undefined}>
          <strong>PMS assets{highlighted && <Icon name="arrow" size={24} />}</strong>
          <span>Dated on our Performance page</span>
        </a>
        <a href="#registrations">
          <strong>{registrations.length}</strong>
          <span>SEBI and AMFI registrations</span>
        </a>
        <a href="#offices">
          <strong>{offices.length} offices</strong>
          <span>{offices.join(", ")}</span>
        </a>
      </div>
      <div className={highlighted ? "ck-verification" : "ck-registration-links"} role="group" aria-label="Verify registrations">
        {highlighted && <strong><Icon name="shield" size={24} />Verify registrations</strong>}
        {registrations.map(([name, value, url]) => (
          <a key={value} href={url} aria-label={`Verify ${name} · ${value}`}>
            <span>{name}</span>
            <b>{value} <Icon name="external" size={highlighted ? 16 : 14} /></b>
          </a>
        ))}
      </div>
    </section>
  );
}

const concerns = [
  {
    topic: "Scattered investments",
    icon: "layers",
    photo: "papers",
    quote: "My money is in five places and nobody looks at the whole.",
    action: "Compare ways to invest",
    to: "#routes",
  },
  {
    topic: "Manager performance",
    icon: "chart",
    photo: "charts",
    quote: "I can't tell if my manager is any good.",
    action: "Check performance and fees",
    to: "#evidence",
  },
  {
    topic: "Advice without a sales pitch",
    omitFromL3: true,
    icon: "chat",
    photo: "meeting",
    quote: "I want advice, not a product to buy.",
    action: "Explore investment advice",
    to: p.advice,
  },
  {
    topic: "Investing from abroad",
    icon: "compass",
    photo: "flight",
    quote: "I live abroad and the rules keep changing.",
    action: "Visit the NRI desk",
    to: "#nri",
  },
  {
    topic: "Support when markets fall",
    icon: "shield",
    photo: "call",
    quote: "Everyone calls when they want to sell. Nobody calls when markets fall.",
    action: "Meet the investment team",
    to: "#people",
  },
];

export function Voices() {
  return (
    <section className="wrap section ck-current ck-split ck-voices">
      <div>
        <Label>We hear you</Label>
        <SectionTitle>What people tell us when they first call</SectionTitle>
      </div>
      <div>
        {concerns.map(({ quote }) => (
          <blockquote key={quote}>{quote}</blockquote>
        ))}
        <p>Different starting points. Each has a route.</p>
      </div>
    </section>
  );
}

function useVisibleTopics() {
  const [visible, setVisible] = useState(false);
  const [entered, setEntered] = useState(false);
  const topics = useRef(null);

  useEffect(() => {
    let inView = false;
    const syncVisibility = () => setVisible(inView && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      // Start the entrance at the viewport edge; keep autoplay at 35% visibility.
      setEntered(entry.isIntersecting);
      inView = entry.intersectionRatio >= 0.35;
      syncVisibility();
    }, { threshold: [0, 0.35] });
    observer.observe(topics.current);
    document.addEventListener("visibilitychange", syncVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", syncVisibility);
    };
  }, []);

  return { topics, visible, entered };
}

function useTopicRotation(count = concerns.length, controls = "concern-topics") {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(
    () => !matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [reading, setReading] = useState(false);
  const { topics, visible } = useVisibleTopics();

  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const stopForReducedMotion = () => {
      if (motion.matches) setPlaying(false);
    };
    motion.addEventListener("change", stopForReducedMotion);
    return () => motion.removeEventListener("change", stopForReducedMotion);
  }, []);

  useEffect(() => {
    if (!playing || !visible || reading) return;
    const timer = setTimeout(() => setActive((active + 1) % count), 6000);
    return () => clearTimeout(timer);
  }, [active, count, playing, visible, reading]);

  const playback = (
    <button
      className="ck-topic-playback"
      aria-label={playing ? "Pause topic rotation" : "Play topic rotation"}
      aria-controls={controls}
      onClick={() => {
        if (active === null) setActive(0);
        setPlaying(!playing);
      }}
    >
      <Icon name={playing ? "pause" : "play"} size={16} />
      {playing ? "Pause" : "Play"}
    </button>
  );
  return { active, setActive, setPlaying, setReading, topics, playback };
}

function TopicPhotos({ active, items, prefix }) {
  const frame = useRef(null);
  const layer = useRef(0);

  useEffect(() => {
    const photo = frame.current.children[active];
    function reveal() {
      // Let the previous dissolve finish underneath during rapid pointer movement.
      photo.style.zIndex = ++layer.current;
      if (layer.current === 1 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      photo.animate(
        [
          { maskPosition: "0% 100%", opacity: 0.4 },
          { maskPosition: "0% 0%", opacity: 1 },
        ],
        { duration: 640, easing: "cubic-bezier(.35, 0, .2, 1)" },
      );
    }
    if (photo.complete && photo.naturalWidth) reveal();
    else photo.addEventListener("load", reveal, { once: true });
    return () => photo.removeEventListener("load", reveal);
  }, [active]);

  return (
    <div className="ck-calls-frame" ref={frame}>
      {items.map(({ photo }) => (
        <img key={photo} src={`./media/${prefix}-${photo}.webp`} alt="" loading="lazy" />
      ))}
    </div>
  );
}

const firstCallTopics = concerns.filter((item) => !item.omitFromL3);

function FirstCallsDealt() {
  return <FirstCallDeal topics={firstCallTopics} />;
}

function FirstCallsScroll() {
  const story = useRef(null);
  const scene = useRef(null);
  const track = useRef(null);

  useLayoutEffect(() => {
    const root = story.current;
    // Measure the moving edge, since the section itself is pinned during the reveal.
    const reveal = root.parentElement;
    const stage = scene.current;
    const row = track.current;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let distance = 0;
    let pin = 0;
    let frame = 0;

    // Each pixel scrolled through the sticky scene moves the photos one pixel.
    function paint() {
      frame = 0;
      if (!distance) return;
      const offset = Math.min(distance, Math.max(0, pin - reveal.getBoundingClientRect().top));
      row.style.transform = `translate3d(${-offset}px, 0, 0)`;
    }

    function schedule() {
      if (distance && !frame) frame = requestAnimationFrame(paint);
    }

    function measure() {
      // Measure a single row before deciding whether it fits in the viewport.
      root.toggleAttribute("data-pinned", !reduced.matches);
      const room = window.innerHeight - stage.offsetHeight;
      const last = row.lastElementChild;
      distance = reduced.matches || room < 0 ? 0
        : Math.max(0, last.offsetLeft + last.offsetWidth - row.clientWidth);
      // Leave the label clear of the navigation when scrolling back up.
      const navHeight = document.querySelector(".ck-nav")?.offsetHeight ?? 0;
      const headerClearance = navHeight + 12 - parseFloat(getComputedStyle(stage).paddingTop);
      pin = Math.max(0, Math.min(room, Math.max(Math.round(room / 2), headerClearance)));
      root.toggleAttribute("data-pinned", distance > 0);
      root.style.setProperty("--call-travel", distance + "px");
      stage.style.top = pin + "px";
      if (!distance) row.style.removeProperty("transform");
      schedule();
    }

    function revealFocus(event) {
      if (!distance || !event.target.matches(":focus-visible")) return;
      const card = event.target.closest("article");
      const left = card.getBoundingClientRect().left - stage.getBoundingClientRect().left;
      if (left >= 0 && left + card.offsetWidth <= stage.clientWidth) return;
      const offset = Math.min(card.offsetLeft, distance);
      window.scrollBy({ top: reveal.getBoundingClientRect().top - pin + offset, behavior: "instant" });
      schedule();
    }

    const resize = new ResizeObserver(measure);
    resize.observe(stage);
    resize.observe(row);
    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", measure);
    reduced.addEventListener("change", measure);
    row.addEventListener("focusin", revealFocus);
    return () => {
      resize.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", measure);
      reduced.removeEventListener("change", measure);
      row.removeEventListener("focusin", revealFocus);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section className="ck-call-story" ref={story} aria-labelledby="calls-title">
      <div className="ck-call-scene" ref={scene}>
        <header className="wrap">
          <div>
            <Label>We hear you</Label>
            <SectionTitle id="calls-title">What people tell us <span className="title-break">when they first call</span></SectionTitle>
          </div>
          <p>Different starting points. <span>Each has a route.</span></p>
        </header>
        <div className="wrap ck-call-track" ref={track}>
          {firstCallTopics.map(({ topic, photo, quote, action, to }) => (
            <article key={topic}>
              <img src={`./media/calls-${photo}.webp`} alt="" />
              <h3>{topic}</h3>
              <blockquote>“{quote}”</blockquote>
              <Link to={to} className="action light">{action}</Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function FirstCallsTextOnly() {
  return <FirstCalls textOnly />;
}

function FirstCalls({ textOnly = false }) {
  const [active, setActive] = useState(0);
  const { topics, visible, entered } = useVisibleTopics();
  const lead = <p className="ck-calls-lead">Different starting points. Each has a route.</p>;

  return (
    <section
      className={textOnly ? "ck-calls ck-calls-text" : "ck-calls ck-calls-visual"}
      aria-labelledby="calls-title"
    >
      <div className="wrap">
        <div className="ck-calls-intro">
          <Label>We hear you</Label>
          <SectionTitle id="calls-title">What people tell us <span className="title-break">when they first call</span></SectionTitle>
          {textOnly && lead}
        </div>
        {!textOnly && (
          <div className="ck-calls-photo" aria-hidden="true">
            <TopicPhotos active={active} items={firstCallTopics} prefix="calls" />
          </div>
        )}
        <div className="ck-calls-body">
          {!textOnly && lead}
          <ul id="concern-topics" ref={topics} data-visible={visible} data-entered={entered}>
            {firstCallTopics.map(({ topic, icon, quote, action, to }, index) => {
              const selected = active === index;
              return (
                <li key={topic} style={{ "--topic-index": index }}>
                  <Link
                    to={to}
                    className="ck-call"
                    arrow={false}
                    data-active={selected}
                    onPointerEnter={(event) => {
                      if (event.pointerType !== "touch") setActive(index);
                    }}
                    onFocus={(event) => {
                      if (event.target.matches(":focus-visible")) setActive(index);
                    }}
                    onClick={(event) => {
                      // On touch screens the first tap reveals the destination.
                      if (!selected && !event.ctrlKey && !event.metaKey && !event.shiftKey) {
                        event.preventDefault();
                        setActive(index);
                      }
                    }}
                  >
                    <span className="ck-call-icon">
                      <Icon name={icon} size={20} />
                      {selected && (
                        <svg className="ck-call-ring" viewBox="0 0 46 46" aria-hidden="true">
                          <circle
                            cx="23" cy="23" r="22" pathLength="100"
                            onAnimationEnd={() => setActive((index + 1) % firstCallTopics.length)}
                          />
                        </svg>
                      )}
                    </span>
                    <strong>{topic}</strong>
                    {selected && (
                      <>
                        <span className="ck-call-quote">&ldquo;{quote}&rdquo;</span>
                        <span className="ck-link">
                          <Roll>{action}</Roll>
                          <Icon name={to.startsWith("#") ? "arrow" : "external"} size={16} />
                        </span>
                      </>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Concerns() {
  const { active, setActive, setPlaying, setReading, topics, playback } = useTopicRotation();
  const [stacked, setStacked] = useState(() => matchMedia("(max-width: 767px)").matches);

  useEffect(() => {
    const media = matchMedia("(max-width: 767px)");
    function resize() {
      setStacked(media.matches);
      if (!media.matches) setActive((index) => index ?? 0);
    }
    media.addEventListener("change", resize);
    return () => media.removeEventListener("change", resize);
  }, []);

  return (
    <section className="section ck-concerns" aria-labelledby="concerns-title">
      <Label>We hear you</Label>
      <SectionTitle id="concerns-title">What people tell us when they first call</SectionTitle>
      {playback}
      <div
        className="ck-topics"
        id="concern-topics"
        ref={topics}
        onFocus={(event) => {
          if (event.target.matches("a, :focus-visible")) setPlaying(false);
        }}
      >
        {concerns.map(({ topic, quote, action, to }, index) => {
          const selected = active === index;
          return (
            <div className="ck-topic" key={topic}>
              <button
                id={`topic-${index}`}
                aria-expanded={selected}
                aria-disabled={selected && !stacked}
                aria-controls={`concern-${index}`}
                onClick={() => {
                  const collapse = selected && stacked;
                  if (collapse) setPlaying(false);
                  setActive(collapse ? null : index);
                }}
              >
                {topic}
                <Icon name="chevron" size={17} />
              </button>
              <div
                id={`concern-${index}`}
                role="region"
                aria-labelledby={`topic-${index}`}
                hidden={!selected}
              >
                <blockquote>“{quote}”</blockquote>
                <Link
                  to={to}
                  onPointerEnter={(event) => {
                    if (event.pointerType === "mouse") setReading(true);
                  }}
                  onPointerLeave={() => setReading(false)}
                >
                  {action}
                </Link>
              </div>
            </div>
          );
        })}
      </div>
      <p>Different starting points. Each has a route.</p>
    </section>
  );
}

// Extracted from CKW_Home_IA_V2.html, section 4. Keep both views on the same copy.
const destinations = {
  pms: { icon: "layers", url: p.pms + "#investment-approaches", fees: "fees" },
  advisory: { icon: "compass", url: p.advice + "#investment-approaches", fees: "advisoryFees" },
  funds: { icon: "chart", url: p.funds, fees: "fundFees" },
  equity: { icon: "equity", url: p.shares, fees: p.shares },
};
const routes = investment.routes.map((route) => ({
  ...route,
  ...destinations[route.id],
  photo: route.id,
}));

function RouteFees({ route, preview }) {
  if (preview && route.pendingFee) return route.pendingFee;
  return (
    <Link
      to={route.fees}
      aria-label={`See fees for ${route.title.toLowerCase()}`}
    >
      See fees
    </Link>
  );
}

function RouteActions({ route, preview }) {
  return (
    <div className="ck-route-links">
      <Link to={route.url}>{route.action}</Link>
      {preview && route.pendingReview && (
        <Link to={contact}>{route.pendingReview}</Link>
      )}
      {route.direct && (
        <Link to={site + "/direct-pms-onboarding"}>{route.direct}</Link>
      )}
    </div>
  );
}

function PendingNotice() {
  return (
    <p className="ck-pending" role="status">
      Preview only · Includes amounts and wording pending confirmation.
    </p>
  );
}

function RouteTerms({ route, preview }) {
  return (
    <div className="ck-route-terms">
      <div>
        <small>{route.startingPoint}</small>
        <strong>{preview && route.pendingAmount ? route.pendingAmount : route.amount}</strong>
      </div>
      <div>
        {route.feeLabel && <small>{route.feeLabel}</small>}
        <RouteFees route={route} preview={preview} />
      </div>
    </div>
  );
}

function RouteHelp({ preview, children }) {
  return (
    <>
      <div className="ck-route-help">
        <div>
          <Link to="fit">{investment.fit}</Link>
          <p>{investment.fitDetail}</p>
        </div>
        <div>
          <Link to="#nri">{investment.nri}</Link>
          <p>{investment.nriDetail}</p>
        </div>
      </div>
      {children}
      {preview && <p className="ck-route-note">{investment.pendingNote}</p>}
    </>
  );
}

function RouteGuide({ preview }) {
  const { active, setActive, setPlaying, setReading, topics, playback } =
    useTopicRotation(routes.length, "invest-options");
  const [expanded, setExpanded] = useState(null);

  useEffect(() => {
    function openLinkedRoute() {
      const index = routes.findIndex((route) => location.hash === `#route-panel-${route.id}`);
      if (index < 0) return;
      setExpanded(index);
      setActive(index);
      setPlaying(false);
    }
    openLinkedRoute();
    window.addEventListener("hashchange", openLinkedRoute);
    return () => window.removeEventListener("hashchange", openLinkedRoute);
  }, [setActive, setPlaying]);

  return (
    <section className="ck-calls ck-invest" aria-labelledby="routes-title">
      <div className="wrap">
        <div className="ck-calls-intro">
          <Label>{investment.label}</Label>
          <SectionTitle id="routes-title">{investment.heading}</SectionTitle>
        </div>
        <div className="ck-calls-photo" aria-hidden="true">
          <TopicPhotos active={active} items={routes} prefix="invest" />
        </div>
        <div className="ck-calls-body">
          <div className="ck-calls-lead">
            <p>{investment.intro}</p>
            {playback}
          </div>
          {preview && <PendingNotice />}
          <ul
            id="invest-options"
            ref={topics}
            onPointerLeave={() => setReading(false)}
          >
            {routes.map((route, index) => {
              const isOpen = expanded === index;
              return (
                <li
                  key={route.id}
                  id={`route-panel-${route.id}`}
                  onPointerEnter={(event) => {
                    if (event.pointerType === "touch") return;
                    setReading(true);
                    setActive(index);
                  }}
                  onFocus={() => {
                    setActive(index);
                    setPlaying(false);
                  }}
                >
                  <button
                    type="button"
                    className="ck-call"
                    id={`route-tab-${route.id}`}
                    aria-expanded={isOpen}
                    aria-controls={`route-details-${route.id}`}
                    data-active={active === index}
                    onClick={() => {
                      setPlaying(false);
                      setActive(index);
                      setExpanded(isOpen ? null : index);
                    }}
                  >
                    <span className="ck-call-icon"><Icon name={route.icon} size={20} /></span>
                    <strong>{route.title}</strong>
                    <span className="ck-call-quote">{route.choice}</span>
                    <span className="ck-link">
                      <span className="ck-invest-hint">{isOpen ? "Close" : "Details"}</span>
                      <Icon name={isOpen ? "minus" : "plus"} size={18} />
                    </span>
                  </button>
                  <div
                    className="ck-invest-details"
                    id={`route-details-${route.id}`}
                    role="region"
                    aria-labelledby={`route-tab-${route.id}`}
                    hidden={!isOpen}
                  >
                    <small>{route.number} · {route.registration}</small>
                    <p>{route.description}</p>
                    <RouteTerms route={route} preview={preview} />
                    <RouteActions route={route} preview={preview} />
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
        <RouteHelp preview={preview} />
      </div>
    </section>
  );
}

// Adapted from Cycloto's Scroll Gradient Reveal. Each column samples the
// same soft colour band at a different height along the bell curve.
const routeWaveStops = [
  [0, "#fff"], [0.29, "#dfedf5"], [0.43, "#99dcff"],
  [0.57, "#17688f"], [0.71, "#173868"], [1, "#101b45"],
];

function drawRouteWave(canvas, progress, toWhite = false) {
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    if (!toWhite) canvas.style.backgroundColor = `rgb(16 27 69 / ${progress})`;
    return;
  }

  // The band is deliberately soft, so a small raster scales to any screen.
  const aspect = innerWidth / innerHeight;
  const width = Math.min(640, Math.round(480 * aspect));
  const height = Math.round(width / aspect);
  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width;
    canvas.height = height;
  }
  const band = 0.38;
  const gradient = ctx.createLinearGradient(0, 0, 0, height * band);
  for (const [position, color] of routeWaveStops) {
    gradient.addColorStop(toWhite ? 1 - position : position, color);
  }
  ctx.fillStyle = gradient;

  const grow = 1 - Math.max(0, 1 - 2 * progress) ** 2;
  const rise = (progress ** 2 * (3 - 2 * progress)) ** 1.35;
  const spread = 0.25 * Math.min(1.9, Math.max(1, 1.6 / aspect));
  for (let x = 0; x < width; x++) {
    const distance = ((x + 0.5) / width - 0.5) / spread;
    const curve = grow * Math.exp(-distance * distance);
    // The return wave must always meet navy at its top and white at its base.
    const edge = toWhite
      ? band + (1 - band) * (0.35 * rise + 0.65 * curve)
      : rise * (1 + band + 0.02) + 0.6 * curve;
    const top = height * (1 - edge);
    ctx.setTransform(1, 0, 0, 1, x, top);
    ctx.fillRect(0, -top, 1, height);
  }
}

export function Routes({ preview }) {
  const [selected, setSelected] = useState(-1);
  const tabs = useRef([]);
  const heading = useRef(null);
  const wave = useRef(null);
  const returnWave = useRef(null);
  const track = useRef(null);
  const stack = useRef(null);

  useEffect(() => {
    const rail = track.current;
    const intro = heading.current;
    const cards = [...stack.current.children];
    const row = tabs.current[0].parentElement;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let active = -1;
    let outside = 0;

    const stage = intro.parentElement;
    const canvas = wave.current;
    const whiteCanvas = returnWave.current;
    const easeReturn = createScrollEase();
    let progress = null;
    let lastFrame = 0;
    const clamp = (value) => Math.max(0, Math.min(1, value));

    function update(time) {
      frame = 0;
      const bounds = rail.getBoundingClientRect();
      const start = stage.getBoundingClientRect().top;
      const end = whiteCanvas.getBoundingClientRect();
      const side = (motion.matches ? bounds.bottom : end.bottom) < 0 ? -1 : start > innerHeight ? 1 : 0;
      if (side && side === outside) return;
      outside = side;
      const tops = cards.map((card) => card.getBoundingClientRect().top);
      const pin = row.getBoundingClientRect().bottom;
      const cardHeight = cards[0].offsetHeight;
      const threshold = Math.min(innerHeight * 0.58, pin + cardHeight / 2);
      const inset = parseFloat(getComputedStyle(row).top);
      const dock = inset + row.offsetHeight;
      const center = start + intro.offsetHeight / 2;

      // Keep all four tabs neutral until the tab row reaches the top.
      const next = bounds.top > inset + 24
        ? -1
        : Math.max(0, tops.findLastIndex((top) => top <= threshold));
      if (next !== active) {
        active = next;
        setSelected(next);
      }

      // Track the unpinned stage for the outward fade after the title reveal.
      const exit = clamp((0.34 - center / innerHeight) / 0.2);
      intro.style.opacity = motion.matches ? "" : 1 - exit;
      intro.style.setProperty("--spread", (motion.matches ? 0 : exit * 20) + "%");

      // Use the existing intro travel, without extending the pinned cards.
      const target = motion.matches ? 0 : clamp((0.30 - center / innerHeight) / 0.41);
      const elapsed = Math.min(32, time - lastFrame);
      lastFrame = time;
      if (progress === null || side || motion.matches || next >= 0 || Math.abs(target - progress) < 0.001) {
        progress = target;
      } else {
        // Soften wheel steps, but keep the navy clear of the returning title.
        progress += (target - progress) * (1 - Math.exp(-elapsed / 58));
        if (exit < 1) progress = Math.min(progress, target + 0.04);
        schedule();
      }
      const rising = progress > 0 && progress < 1;
      rail.toggleAttribute("data-shaded", progress === 1);
      if (canvas.hidden === rising) canvas.hidden = !rising;
      if (rising) {
        // Anchor the wave to the viewport while the intro travels past it.
        canvas.style.top = -start + "px";
        canvas.style.height = innerHeight + "px";
        drawRouteWave(canvas, progress);
      }

      if (!motion.matches && end.top < innerHeight && end.bottom > 0) {
        const pull = clamp((innerHeight - end.top) / (innerHeight * 0.65));
        const eased = easeReturn(pull, time);
        drawRouteWave(whiteCanvas, eased, true);
        if (eased !== pull) schedule();
      }

      // The top edge is the scale origin, so measuring it never feeds back into the animation.
      const travel = Math.max(1, innerHeight - dock);
      cards.forEach((card, i) => {
        const entry = clamp((innerHeight - tops[i]) / (travel * 0.9));
        const overlap = i === cards.length - 1 ? 0
          : clamp(1 - (tops[i + 1] - tops[i]) / cardHeight);
        const scale = 1 - (i === 0 ? 0.5 : 0.3) * (1 - entry) - 0.12 * overlap;
        card.style.scale = motion.matches ? "" : String(scale);
        card.style.opacity = motion.matches ? "" : 1 - overlap ** 2;
        card.style.setProperty("--art-zoom", motion.matches ? "1" : 1 + 0.8 * (1 - entry));
        // A tall card can extend behind the sticky tabs even after its links are covered.
        const covered = i + 1 < cards.length && tops[i + 1] <= Math.max(pin, tops[i]) + 2;
        card.inert = !motion.matches && covered;
      });
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    function measure() {
      outside = 0;
      intro.style.setProperty("--intro-height", intro.offsetHeight + "px");
      rail.style.setProperty("--tabs-height", row.offsetHeight + "px");
      rail.style.setProperty("--card-height", cards[0].offsetHeight + "px");
      schedule();
    }
    const observer = new ResizeObserver(measure);
    observer.observe(row);
    observer.observe(cards[0]);
    observer.observe(intro);
    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", measure);
    row.addEventListener("transitionend", schedule);
    motion.addEventListener("change", measure);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", measure);
      row.removeEventListener("transitionend", schedule);
      motion.removeEventListener("change", measure);
    };
  }, []);

  function choose(index) {
    const tab = tabs.current[index];
    tab.focus({ preventScroll: true });
    const deck = stack.current;
    // Use each card's natural grid position, even when several cards are pinned together.
    const stride = deck.firstElementChild.offsetHeight + parseFloat(getComputedStyle(deck).rowGap);
    const distance = deck.getBoundingClientRect().top + stride * index - tab.parentElement.offsetHeight;
    const nav = document.querySelector(".ck-nav");
    const inset = nav ? (distance < 0 || nav.matches(":focus-within") ? nav.offsetHeight : 0) : 112;
    window.scrollBy({ top: distance - inset, behavior: "auto" });
  }

  function navigate(event) {
    const focused = tabs.current.indexOf(event.target);
    const positions = {
      ArrowLeft: (focused + routes.length - 1) % routes.length,
      ArrowRight: (focused + 1) % routes.length,
      Home: 0,
      End: routes.length - 1,
    };
    if (!Object.hasOwn(positions, event.key)) return;
    event.preventDefault();
    choose(positions[event.key]);
  }

  return (
    <section className="wrap section ck-routes" aria-labelledby="routes-title">
      <div className="ck-route-stage">
        <div className="ck-route-wave" aria-hidden="true">
          <canvas ref={wave} hidden />
        </div>
        <header className="ck-route-heading" ref={heading}>
          <Label>{investment.label}</Label>
          <SectionTitle id="routes-title" aria-label={investment.heading}>
            {investment.heading.split(/ (?=or )/).map((line, i) => (
              <span key={line} className="ck-route-line" aria-hidden="true">
                {i > 0 && " "}
                {line}
              </span>
            ))}
          </SectionTitle>
          <p>{investment.intro}</p>
          {preview && <PendingNotice />}
        </header>
      </div>
      <div className="ck-route-track" ref={track}>
        <nav className="ck-route-tabs" aria-label="Investment routes" onKeyDown={navigate}>
          {routes.map((route, index) => (
            <a
              key={route.id}
              ref={(node) => { tabs.current[index] = node; }}
              href={`#route-panel-${route.id}`}
              id={`route-tab-${route.id}`}
              aria-controls={`route-panel-${route.id}`}
              aria-current={selected === index ? "location" : undefined}
              onClick={(event) => {
                if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
                event.preventDefault();
                choose(index);
              }}
            >
              <Icon name={route.icon} size={20} />
              {route.title}
            </a>
          ))}
        </nav>
        <div className="ck-route-stack" ref={stack}>
          {routes.map((route) => (
            <article
              className="ck-route-panel"
              key={route.id}
              id={`route-panel-${route.id}`}
              aria-labelledby={`route-tab-${route.id}`}
            >
              <div className="ck-route-copy">
                <small>{route.number} · {route.registration}</small>
                <h3>{route.choice}</h3>
                <p>{route.description}</p>
                <RouteTerms route={route} preview={preview} />
                <RouteActions route={route} preview={preview} />
              </div>
              <div className="ck-route-art">
                <img
                  src={`./media/${route.id}-cover.webp`}
                  alt=""
                  loading="lazy"
                />
              </div>
            </article>
          ))}
        </div>
      </div>
      <RouteHelp preview={preview}>
        <canvas className="ck-route-return" ref={returnWave} aria-hidden="true" />
      </RouteHelp>
    </section>
  );
}

const evidenceItems = [
  [
    "chart",
    "Updated monthly · as on the latest published date",
    "Performance",
    "Every PMS strategy, after fees, against its benchmark.",
    "See performance",
    p.disclosure,
  ],
  [
    "rupee",
    "Worked example on ₹50 lakh",
    "Fees",
    "What you pay, in rupees, before you sign anything.",
    "See the fees",
    "fees",
  ],
  [
    "layers",
    <><span>{content.strategies.length}</span> PMS strategies</>,
    "Strategies",
    "What each one holds and why, side by side.",
    "Compare strategies",
    p.pms + "#investment-approaches",
  ],
];

function EvidenceCards() {
  return (
    <div className="ck-three">
      {evidenceItems.map(([icon, detail, title, info, label, to]) => (
        <article className="ck-evidence-card" key={title}>
          <span className="ck-evidence-icon"><Icon name={icon} size={28} /></span>
          <h3>{title}</h3>
          <p>{info}</p>
          <small>{detail}</small>
          <Link to={to}>{label}</Link>
        </article>
      ))}
    </div>
  );
}

function FeeWave() {
  return (
    <svg className="ck-fee-wave" viewBox="0 0 460 160" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="fee-surface" x2="0.9" y2="0.4">
          <stop stopColor="#49b2d3" />
          <stop offset=".55" stopColor="#abe3f1" />
          <stop offset="1" stopColor="#acaeda" />
        </linearGradient>
      </defs>
      <path fill="url(#fee-surface)" d="M0 148 C160 18 318 154 460 32 V160 H0Z" />
      {Array.from({ length: 30 }, (_, i) => (
        <path
          key={i}
          d={`M0 ${70 + i * 3.3} C170 ${176 - i * 4} 290 ${-82 + i * 5.8} 460 ${67 + i * 3.8}`}
          fill="none"
          stroke="#0a346f"
          strokeWidth={1.8 - i * 0.04}
          opacity={0.95 - i * 0.02}
        />
      ))}
    </svg>
  );
}

function EvidencePanels({ story = false }) {
  return (
    <div className="ck-evidence-panels">
      {evidenceItems.map(([icon, detail, title, info, label, to]) => {
        const panel = (
          <article className={`ck-evidence-panel ck-evidence-${icon}`} key={title}>
            {icon === "rupee" && <FeeWave />}
            <small>{detail}</small>
            <h3>{title}</h3>
            <p>{info}</p>
            <Link to={to}>{label}</Link>
          </article>
        );
        return story ? (
          <div className="ck-chain-step" key={title}>
            <span className="ck-chain-node" aria-hidden="true"><Icon name={icon} size={23} /></span>
            {panel}
          </div>
        ) : panel;
      })}
    </div>
  );
}

// The heading enters fully visible. Keep the original lead-in and card travel in svh.
const evidenceTravel = 22 + 250;
const introEnd = 22 / evidenceTravel;
const clampStory = (value) => Math.min(1, Math.max(0, value));

function EvidenceStage({ children }) {
  const story = useRef(null);

  useLayoutEffect(() => {
    const root = story.current;
    const stage = root.firstElementChild;
    const heading = stage.querySelector("header");
    const steps = [...stage.querySelectorAll(".ck-chain-step")];
    const navigation = document.querySelector(".ck-nav");
    const compact = matchMedia("(max-width: 989px)");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const segment = (1 - introEnd) / steps.length;
    let tight = false;
    let frame = 0;
    let lastProgress = -1;

    function paint() {
      frame = 0;
      if (!root.hasAttribute("data-pinned")) return;
      const bounds = root.getBoundingClientRect();
      const progress = clampStory(-bounds.top / (bounds.height - stage.offsetHeight));
      if (progress === lastProgress) return;
      lastProgress = progress;

      // Dock the heading over the same scroll distance as the first card enters.
      const shift = clampStory((progress * evidenceTravel - 11) / 52.9);
      // On short screens the returning navigation would cover the docked title.
      root.toggleAttribute("data-tight", tight && progress > 0 && progress < 1);
      heading.style.setProperty("--dock", shift);
      stage.style.setProperty("--chain-progress", clampStory((progress - introEnd) / (1 - introEnd) * 1.25));

      steps.forEach((step, i) => {
        const phase = (progress - introEnd) / segment - i - 0.5;
        const enter = compact.matches ? clampStory((phase + 0.62) / 0.42) : clampStory((phase + 0.75) / 0.6);
        const exit = compact.matches && i < steps.length - 1 ? clampStory((phase - 0.2) / 0.42) : 0;
        step.style.setProperty("--enter", enter);
        step.style.setProperty("--exit", exit);
        step.toggleAttribute("data-lit", phase >= -0.15);
        step.toggleAttribute("data-active", Math.abs(phase) < 0.5);
        step.style.pointerEvents = enter - exit > 0.5 ? "" : "none";
      });
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(paint);
    }

    function measure() {
      // Let the space reserved above the heading shrink before disabling pinning.
      root.toggleAttribute("data-pinned", !reduced.matches);
      const style = getComputedStyle(stage);
      const intro = compact.matches ? 0 : heading.offsetHeight + parseFloat(style.rowGap);
      const headroom = stage.clientHeight - intro - parseFloat(style.paddingBottom)
        - Math.max(...steps.map((step) => step.offsetHeight));
      const pinned = !reduced.matches && headroom >= (compact.matches ? parseFloat(style.paddingTop) : 8);
      stage.style.setProperty("--headroom", Math.max(8, headroom) + "px");
      if (!pinned) root.removeAttribute("data-pinned");
      lastProgress = -1;
      if (pinned) {
        tight = !compact.matches && heading.offsetTop < (navigation?.offsetHeight ?? 0);
        const offset = (stage.offsetHeight - heading.offsetHeight) / 2 - heading.offsetTop;
        heading.style.setProperty("--center-offset", offset + "px");
        paint();
      } else {
        root.removeAttribute("data-tight");
        stage.style.removeProperty("--chain-progress");
        steps.forEach((step) => step.style.removeProperty("pointer-events"));
      }
    }

    // Tab navigation must bring the corresponding step into view, even before it appears.
    function focusStep(event) {
      const index = steps.indexOf(event.target.closest(".ck-chain-step"));
      if (index < 0 || !root.hasAttribute("data-pinned") || !event.target.matches(":focus-visible")) return;
      const bounds = root.getBoundingClientRect();
      const target = introEnd + (index + 0.5) * segment;
      window.scrollBy({ top: bounds.top + target * (bounds.height - stage.offsetHeight), behavior: "instant" });
      paint();
    }

    const observer = new ResizeObserver(measure);
    observer.observe(heading);
    steps.forEach((step) => observer.observe(step));
    measure();
    root.addEventListener("focusin", focusStep);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", measure);
    reduced.addEventListener("change", measure);
    return () => {
      observer.disconnect();
      root.removeEventListener("focusin", focusStep);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", measure);
      reduced.removeEventListener("change", measure);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="ck-chain" ref={story} style={{ "--story-height": (100 + evidenceTravel) + "svh" }}>
      <div className="ck-chain-stage">{children}</div>
    </div>
  );
}

function EvidenceStory() {
  return <Evidence story />;
}

export function Evidence({ classic = false, story = false }) {
  const disclaimer = <small>Past performance does not indicate future returns.</small>;
  const heading = (
    <>
      <Label>Evidence in the open</Label>
      <SectionTitle id="evidence-title" manual={story}>See our numbers <span className="title-break">before you speak to us.</span></SectionTitle>
    </>
  );
  return (
    <section id="approaches" className="section ck-current ck-evidence" aria-labelledby="evidence-title">
      <div className="wrap">
        {story ? (
          <EvidenceStage>
            <header>{heading}</header>
            <EvidencePanels story />
          </EvidenceStage>
        ) : (
          <>
            {heading}
            {classic ? <EvidenceCards /> : <EvidencePanels />}
          </>
        )}
        <div className="ck-strategies">
          <strong>Strategies</strong>
          {content.strategies.map((s) => (
            <Link key={s.label} to={s.link}>
              {s.label}
            </Link>
          ))}
          {story && disclaimer}
        </div>
        {!story && disclaimer}
      </div>
    </section>
  );
}

export function PeopleHeading() {
  return (
    <>
      <Label>People</Label>
      <SectionTitle>National-grade thinking. People you can reach.</SectionTitle>
    </>
  );
}

function Leadership() {
  return (
    <aside>
      <img loading="lazy" src="./media/chirag-shah.png" alt="Chirag Shah" />
      <div>
        <h3>Chirag Shah</h3>
        <p>Leadership</p>
      </div>
    </aside>
  );
}

function TeamContact() {
  return (
    <div className="ck-between">
      <p>Your first call is with a member of our investment team.</p>
      <Link to={p.team}>Meet the team</Link>
    </div>
  );
}

export function PeopleWide({ children }) {
  return (
    <section className="ck-people-wide">
      {children}
      <div className="section ck-people-band">
        <div className="wrap ck-current ck-people-details">
          <article className="ck-people-letter">
            <SectionTitle as="h3">Chief Investment Officer</SectionTitle>
            <p>
              Kartik Mehta has years of experience in markets, including at a
              national fund house. He writes our monthly letter in plain words.
            </p>
            <Link className="action" to={p.letter}>
              <Icon name="book" size={18} />
              <Roll>Read his latest letter</Roll>
            </Link>
          </article>
          <div className="ck-people-team">
            <Leadership />
            <TeamContact />
          </div>
        </div>
      </div>
    </section>
  );
}

function People() {
  return (
    <section className="section wrap ck-people">
      <PeopleHeading />
      <div>
        <article>
          <div>
            <small>Chief Investment Officer</small>
            <h3>Kartik Mehta</h3>
            <p>
              Years in markets, including at a national fund house. He writes
              our monthly letter, in plain words.
            </p>
            <Link className="action light" to={p.letter}>
              Read his latest letter
            </Link>
          </div>
          <img
            loading="lazy"
            src="./media/kartik-mehta-cutout.webp"
            alt="Kartik Mehta"
          />
        </article>
        <Leadership />
      </div>
      <TeamContact />
    </section>
  );
}

function PeopleProfiles() {
  const profiles = [
    {
      name: "Kartik Mehta",
      role: "Chief Investment Officer",
      portrait: "./media/kartik-mehta.webp",
      description: "Years in markets, including at a national fund house. He writes our monthly letter, in plain words.",
      action: "Read his latest letter",
      to: p.letter,
    },
    {
      name: "Chirag Shah",
      role: "Leadership",
      portrait: "./media/chirag-shah.png",
      description: "Your first call is with a member of our investment team.",
      action: "Meet the team",
      to: p.team,
    },
  ];

  return (
    <section className="section wrap ck-profiles">
      <PeopleHeading />
      <div className="ck-profile-pair">
        {profiles.map(({ name, role, portrait, description, action, to }) => (
          <article key={name}>
            <header>
              <img loading="lazy" src={portrait} alt="" />
              <h3>{name}</h3>
              <p>{role}</p>
            </header>
            <p>{description}</p>
            <Link className="action" to={to}>{action}</Link>
          </article>
        ))}
      </div>
    </section>
  );
}

const peopleProfiles = [
  {
    name: "Kartik Mehta",
    role: "Desk of Fund Manager",
    detail: "22+ years of experience",
    description: "Read the fund manager’s monthly perspective on the markets and current portfolio holdings.",
    action: "View articles",
    to: content.manager.links[0].url,
    portrait: "./media/fund-manager-placeholder.webp",
    alt: "Illustrative portrait of a fund manager",
  },
  {
    name: "Chirag Shah",
    role: "CEO and Director",
    detail: "26 years of experience",
    description: "Chirag leads Ckredence Wealth and develops investment strategies around clients’ needs.",
    action: "Meet the team",
    to: p.team,
    portrait: "./media/chirag-shah.png",
    cutout: true,
    alt: "Chirag Shah",
  },
  {
    name: "Relationship Lead",
    role: "Client relationships",
    detail: "Offices in Surat, Mumbai and Vadodara",
    description: "Tell us what you need. Your first call is with a member of our investment team.",
    action: "Get in touch",
    to: contact,
    portrait: "./media/relationship-lead-placeholder.png",
    alt: "Illustrative portrait of a relationship lead",
  },
];

// Clip the grey studio backdrop in this layout only, preserving the original photo.
function ChiragPortrait({ profile, active }) {
  return (
    <svg className="ck-chirag" viewBox="300 85 604 695" preserveAspectRatio="xMidYMax meet"
      aria-hidden={!active} role="img" aria-label={profile.alt}>
      <defs>
        <clipPath id="ck-chirag-outline">
          <path d="M322 780 C315 742 325 700 325 664 L326 574 Q328 540 352 526 Q381 496 443 468 L464 457 L476 438 Q435 382 429 358 Q425 334 429 296 L421 234 L416 191 Q440 130 490 111 Q540 80 601 111 Q637 105 665 157 Q694 201 673 235 L672 252 Q687 255 673 318 Q669 349 645 350 L645 372 Q665 380 683 408 L705 434 L760 472 L789 485 Q825 501 849 523 L889 554 V780Z" />
        </clipPath>
      </defs>
      <g transform="scale(1.017 1)" clipPath="url(#ck-chirag-outline)">
        <image href={profile.portrait} width="889" height="780" preserveAspectRatio="none" />
      </g>
    </svg>
  );
}

function PeopleCarousel() {
  const { topics: copy, visible } = useVisibleTopics();
  const [active, setActive] = useState(0);
  const count = peopleProfiles.length;

  function changeProfile(by) {
    setActive((current) => (current + by + count) % count);
  }

  return (
    <div className="ck-people-wide">
      <div className="ck-people-carousel" data-playing={visible}>
        <section className="manager-section" aria-label="People" aria-roledescription="carousel"
          tabIndex={0} onKeyDown={(event) => {
            if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
            event.preventDefault();
            changeProfile(event.key === "ArrowRight" ? 1 : -1);
          }}>
          <div className="wrap manager">
            <div>
              <PeopleHeading />
              <div className="ck-person-copy" ref={copy} aria-live="off">
                {peopleProfiles.map((profile, index) => (
                  <article key={profile.name} inert={index !== active}>
                    <h3>{profile.name}</h3>
                    <div className="experience">
                      <span>{profile.role}</span>
                      <span>{profile.detail}</span>
                    </div>
                    <p>{profile.description}</p>
                    <Link className="action light" to={profile.to}>{profile.action}</Link>
                  </article>
                ))}
              </div>
              <div className="ck-profile-lines" role="group" aria-label="Choose a profile">
                {peopleProfiles.map((profile, index) => (
                  <button
                    key={profile.name}
                    type="button"
                    aria-label={profile.name}
                    aria-current={index === active ? "true" : undefined}
                    onClick={() => setActive(index)}
                  >
                    {index === active && <span onAnimationEnd={() => changeProfile(1)} />}
                  </button>
                ))}
              </div>
            </div>
            {peopleProfiles.map((profile, index) => profile.cutout ? (
              <ChiragPortrait key={profile.name} profile={profile} active={index === active} />
            ) : (
              <img key={profile.name} src={profile.portrait} alt={profile.alt}
                aria-hidden={index !== active} loading="lazy" />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

const milestones = [
  ["1987", ["The house begins"]],
  ["2001", ["Ckredence Wealth Management is incorporated"]],
  ["2007", ["AMFI-registered, ARN-52902"]],
  ["SEBI", ["Portfolio manager registration", "Investment adviser registration"]],
  ["Today", ["Surat, Mumbai and Vadodara"]],
];

const recognitions = [
  { name: "BSE", period: "2022–23", start: "2022", detail: "Recognition for mutual fund distribution" },
  { name: "CAMS", period: "2022–23", start: "2022", detail: "Recognition for mutual fund distribution" },
  { name: "BSE StAR MF", period: "2020–21", start: "2020", detail: "Platform recognition" },
  { name: "PMS AIF World", period: "Mar 2024", start: "2024-03", detail: "Top 10, Diversified strategy", pending: true },
  { name: "PMS AIF World", period: "Jun 2024", start: "2024-06", detail: "Top 15, Diversified strategy", pending: true },
  { name: "NFO certificates", period: "FY 2023–24", start: "2023", detail: "Fund house certificates of participation" },
];

function StoryHeading() {
  return (
    <>
      <Label>Since 1987</Label>
      <SectionTitle id="story-title">Since 1987, we've stayed.</SectionTitle>
      <p>Families who started with us still call the same house.</p>
    </>
  );
}

function Recognition({ preview, groupName }) {
  // The two rankings need supporting citations before publication.
  const entries = recognitions.filter((item) => preview || !item.pending);
  const { controls, layout } = useLayoutSwitch("recognition", "Recognised by", [1, 2, 3, 4], preview);
  const Selected = [RecognitionClassic, RecognitionIndex, RecognitionTimeline, RecognitionMedals][layout - 1];
  return (
    <div id="recognition">
      {controls}
      <Selected entries={entries} preview={preview} groupName={groupName} />
    </div>
  );
}

function groupRecognitions(entries) {
  // Combine issuers only when the date, distinction and review status all match.
  const groups = [];
  for (const entry of [...entries].sort((a, b) => a.start.localeCompare(b.start))) {
    const match = groups.find(item => item.period === entry.period &&
      item.detail === entry.detail && item.pending === entry.pending);
    if (match) match.names.push(entry.name);
    else groups.push({ ...entry, names: [entry.name] });
  }
  return groups;
}

// Soften wheel steps without running a separate timed animation.
function createScrollEase() {
  let value = null;
  let last = 0;
  return (target, now) => {
    const elapsed = Math.min(32, now - last);
    last = now;
    if (value === null || Math.abs(target - value) < 0.001) value = target;
    else value += (target - value) * (1 - Math.exp(-elapsed / 65));
    return value;
  };
}

function RecognitionMedals({ entries, preview }) {
  const groups = groupRecognitions(entries);
  const awards = useRef(null);

  useLayoutEffect(() => {
    const row = awards.current;
    const title = row.parentElement.querySelector("#recognition-title");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const ease = createScrollEase();
    let frame = 0;
    let visible = false;

    function paint(now = performance.now()) {
      frame = 0;
      if (reduced.matches) return;
      // Start 60% up from the bottom. Keep the awards settled past the top edge.
      const { top, height } = title.getBoundingClientRect();
      const distance = innerHeight * 0.4 - (top + height / 2);
      const travel = Math.min(innerHeight * 0.4, 360);
      const target = clampStory(distance / travel);
      const progress = ease(target, now);
      row.style.setProperty("--seal-time", progress * 1400 + "ms");
      if (progress !== target) schedule();
    }

    function schedule() {
      if (visible && !frame && !reduced.matches) frame = requestAnimationFrame(paint);
    }

    // Keep the starting point centered, including after a horizontal swipe.
    function measure() {
      const bounds = row.getBoundingClientRect();
      const center = bounds.left + bounds.width / 2;
      for (const target of row.children) {
        const { left, width } = target.getBoundingClientRect();
        const offset = center - (left + width / 2);
        const steps = Math.min(2, Math.abs(offset) / width);
        target.style.setProperty("--seal-x", offset + "px");
        // Give the outer seals a head start so they don't cross the inner pair.
        target.style.setProperty("--seal-delay", (2 - steps) * 80 + "ms");
      }
      schedule();
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    }, { rootMargin: "100px 0px" });
    const resize = new ResizeObserver(measure);
    measure();
    paint();
    observer.observe(row);
    resize.observe(row);
    resize.observe(title);
    row.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    reduced.addEventListener("change", schedule);
    return () => {
      observer.disconnect();
      resize.disconnect();
      cancelAnimationFrame(frame);
      row.removeEventListener("scroll", measure);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reduced.removeEventListener("change", schedule);
    };
  }, []);

  return (
    <section className="ck-medals" aria-labelledby="recognition-title">
      <header>
        <div>
          <Label>Recognised by</Label>
          {preview && <span className="review-pending">Sources to verify</span>}
        </div>
        <SectionTitle as="h3" id="recognition-title">
          The industry we work in <span className="title-accent">has noticed.</span>
        </SectionTitle>
      </header>
      <dl ref={awards} aria-label="Awards by year" tabIndex={0}>
        {groups.map(({ names, period, detail, pending }) => (
          <div key={period + detail}>
            <dt>
              <strong>
                <svg viewBox="0 0 200 200" aria-hidden="true">
                  <use href="./media/recognition-seal.svg#medal" />
                </svg>
                <span>{names.join(" & ")}</span>
              </strong>
            </dt>
            <dd>
              <span className="ck-medal-date">{period}</span>
              <p>{detail}</p>
              {pending && <span className="review-pending">To confirm</span>}
            </dd>
          </div>
        ))}
      </dl>
      <Link className="action" to="#registrations">View registrations</Link>
    </section>
  );
}

function RecognitionTimeline({ entries, preview }) {
  const groups = groupRecognitions(entries);
  return (
    <section className="ck-recognition-timeline" aria-labelledby="recognition-title">
      <header>
        <div>
          <Label>Recognised by</Label>
          {preview && <span className="review-pending">Sources to verify</span>}
        </div>
        <SectionTitle as="h3" id="recognition-title">
          The industry we work in <span className="title-accent">has noticed.</span>
        </SectionTitle>
      </header>
      <dl>
        {groups.map(({ names, period, detail, pending }) => (
          <div key={period + detail}>
            <dt>{period}</dt>
            <dd>
              <strong>{names.join(" & ")}</strong>
              <p>{detail}</p>
              {pending && <span className="review-pending">To confirm</span>}
            </dd>
          </div>
        ))}
      </dl>
      <Link className="action" to="#registrations">View registrations</Link>
    </section>
  );
}

function RecognitionIndex({ entries, preview }) {
  return (
    <section className="ck-recognition-index" aria-labelledby="recognition-title">
      <header>
        <Label>Recognised by</Label>
        <SectionTitle as="h3" id="recognition-title">
          The industry we work in <span className="title-accent">has noticed.</span>
        </SectionTitle>
        {preview && <span className="review-pending">Sources to verify</span>}
      </header>
      <dl>
        {entries.map(({ name, period, detail, pending }) => (
          <div key={name + period}>
            <dt>{name}</dt>
            <dd>
              {detail}
              {pending && <span className="review-pending">To confirm</span>}
            </dd>
            <dd>{period}</dd>
          </div>
        ))}
      </dl>
      <Link to="#registrations">View registrations</Link>
    </section>
  );
}

function RecognitionClassic({ entries, preview, groupName }) {
  return (
    <section className="ck-history-awards" aria-labelledby="recognition-title">
      <div>
        <Label>Recognised by</Label>
        <SectionTitle as="h3" id="recognition-title">The industry we work in has noticed.</SectionTitle>
        {preview && <span className="review-pending">Sources to verify</span>}
      </div>
      <div className="ck-recognitions">
        {entries.map(({ name, period, detail, pending }) => (
          <details key={name + period} name={groupName}>
            <summary>
              <span>{name}</span>
              <small>
                {period}
                {pending && <span className="review-pending">To confirm</span>}
              </small>
              <Icon name="plus" size={18} />
            </summary>
            <p>{detail}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

const storyUrl = p.team + "#journey-title";

export function Story({ preview }) {
  return (
    <section className="wrap section ck-story" aria-labelledby="story-title">
      <StoryHeading />
      <ol>
        {milestones.flatMap(([year, events]) => events.map((event) => (
          <li key={event}>
            <strong>{year}</strong>
            {event}
          </li>
        )))}
      </ol>
      <Recognition preview={preview} />
      <Link to={storyUrl}>Our story</Link>
    </section>
  );
}

function useMilestoneReveal(listRef) {
  useLayoutEffect(() => {
    const list = listRef.current;
    const rows = Array.from(list.children);
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    function paint() {
      frame = 0;
      if (reduced.matches) return;

      // Measure the natural positions, independent of the animated translations.
      const top = list.getBoundingClientRect().top;
      const offsets = rows.map(row => row.offsetTop);
      const start = (innerHeight - offsets[1]) * 2 / 3;
      const spacing = innerHeight / 30;
      const padding = parseFloat(getComputedStyle(rows[0]).paddingBottom);

      for (let i = 1; i < rows.length; i++) {
        const previous = rows[i - 1];
        const distance = offsets[i] - offsets[i - 1];
        const travel = start - top - offsets[i - 1] - (i - 1) * spacing;
        const progress = clampStory(travel / (distance + spacing));
        const shift = distance * (1 - progress) ** 3;

        // Each row slides out from under its predecessor. Fade in over the first 75%.
        rows[i].style.setProperty("--shift", -shift + "px");
        rows[i].style.setProperty("--reveal", clampStory(progress / 0.75));
        rows[i].style.setProperty("--cover", Math.max(0, shift - padding) + "px");
        previous.style.setProperty("--connector", 1 - shift / distance);
      }
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(paint);
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) window.addEventListener("scroll", schedule, { passive: true });
      else window.removeEventListener("scroll", schedule);
      schedule();
    });
    const resize = new ResizeObserver(schedule);
    observer.observe(list);
    resize.observe(list);
    reduced.addEventListener("change", schedule);
    window.addEventListener("resize", schedule);
    paint();
    return () => {
      observer.disconnect();
      resize.disconnect();
      reduced.removeEventListener("change", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("scroll", schedule);
      cancelAnimationFrame(frame);
    };
  }, [listRef]);
}

function History({ preview }) {
  const timeline = useRef(null);
  useMilestoneReveal(timeline);

  return (
    <section className="wrap section ck-history" aria-labelledby="story-title">
      <div className="ck-history-overview">
        <header>
          <StoryHeading />
          <Link className="action" to={storyUrl}>Our story</Link>
          <img src="./media/mumbai-bay.png" width="2172" height="724" loading="lazy" alt="" />
        </header>
        <ol ref={timeline} aria-label="Company milestones">
          {milestones.map(([label, events]) => (
            <li key={label}>
              <strong>{label}</strong>
              <div>
                {events.map((event) => <p key={event}>{event}</p>)}
              </div>
            </li>
          ))}
        </ol>
      </div>
      <Recognition preview={preview} groupName="history-recognitions" />
    </section>
  );
}

// L3 separates the two registrations grouped under SEBI in L1 and L2.
// The IA's 2022 date awaits confirmation for the current adviser registration.
const journeyMilestones = milestones.flatMap(([year, events]) =>
  year === "SEBI"
    ? [
        { year: "2021", text: "SEBI portfolio manager registration" },
        { year: "2022", text: "SEBI investment adviser registration", pending: true },
      ]
    : [{ year, text: events[0] }]
);

// The path uses a 1000-unit horizontal scale and a fixed 240px depth.
const storyStops = [
  [60, 138, 74], [214, 124, 98], [368, 196, 142],
  [632, 178, 134], [786, 174, 106], [940, 212, 172],
];

const storyCurve = "M60 138 Q145 122 214 124 C376 127 186 197 368 196 C490 196 560 182 632 178 Q720 170 786 174 Q875 178 940 212";

// Each marker's x coordinate occurs once, even where the path bends back.
function journeyProgress(path, x) {
  const length = path.getTotalLength();
  let start = 0, end = length;
  while (end - start > 0.1) {
    const mid = (start + end) / 2;
    if (path.getPointAtLength(mid).x < x) start = mid;
    else end = mid;
  }
  return start / length;
}

function useJourneyEntrance(mapRef) {
  useLayoutEffect(() => {
    const map = mapRef.current;
    const journey = map.parentElement;
    const title = journey.querySelector("#story-title");
    const path = map.querySelector(".ck-journey-progress");
    const rows = Array.from(map.querySelectorAll("li"));
    const logo = map.querySelector(".ck-journey-beacon");
    const mobile = matchMedia("(max-width: 999px)");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const ease = createScrollEase();
    let frame = 0;
    let stops = [];
    let logoStop = 0;

    function paint(now) {
      frame = 0;
      if (reduced.matches) return;
      const heading = title.getBoundingClientRect();
      const center = heading.top + heading.height / 2;
      const bounds = map.getBoundingClientRect();
      // Start 70% up the viewport, but never draw the first point below the fold.
      const first = mobile.matches ? bounds.top : bounds.bottom - (240 - storyStops[0][1]);
      const distance = Math.min(innerHeight * 0.3 - center, innerHeight - first - 16);
      // Keep the horizontal line in view through the last stop. On phones
      // follow the vertical timeline until the final row reaches mid-screen.
      const remaining = mobile.matches ? bounds.bottom - innerHeight * 0.5 : bounds.top - 36;
      const target = clampStory(distance / Math.max(1, distance + remaining));
      const progress = ease(target, now);
      map.style.setProperty("--journey-progress", progress);
      if (progress !== target) schedule();
      logo.toggleAttribute("data-arrived", progress >= logoStop);
      rows.forEach((row, index) => {
        // Let each count finish at its real year even if scrolling pauses.
        row.toggleAttribute("data-arrived", progress > 0 && progress >= stops[index]);
        if (mobile.matches && index < rows.length - 1) {
          const segment = (progress - stops[index]) / (stops[index + 1] - stops[index]);
          row.style.setProperty("--segment-fill", Math.max(0, Math.min(1, segment)) * 100 + "%");
        }
      });
    }

    function schedule() {
      if (!frame && !reduced.matches) frame = requestAnimationFrame(paint);
    }

    function measure() {
      map.toggleAttribute("data-scroll", !reduced.matches);
      if (reduced.matches) return;
      if (mobile.matches) {
        const start = rows[0].offsetTop;
        const distance = rows.at(-1).offsetTop - start;
        stops = rows.map(row => (row.offsetTop - start) / distance);
      } else {
        stops = storyStops.map(([x]) => journeyProgress(path, x));
        logoStop = journeyProgress(path, 500);
      }
      schedule();
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) window.addEventListener("scroll", schedule, { passive: true });
      else window.removeEventListener("scroll", schedule);
      schedule();
    });
    const resize = new ResizeObserver(measure);
    measure();
    observer.observe(journey);
    resize.observe(journey);
    resize.observe(map);
    window.addEventListener("resize", schedule);
    mobile.addEventListener("change", measure);
    reduced.addEventListener("change", measure);
    return () => {
      observer.disconnect();
      resize.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      mobile.removeEventListener("change", measure);
      reduced.removeEventListener("change", measure);
    };
  }, [mapRef]);
}

function HistoryPath({ preview }) {
  const map = useRef(null);
  useJourneyEntrance(map);

  return (
    <section className="wrap section" aria-labelledby="story-title">
      <div className="ck-journey">
        <header>
          <div>
            <StoryHeading />
          </div>
          <Link className="action" to={storyUrl}>Our story</Link>
        </header>
        <div className="ck-journey-map" ref={map}>
          <svg aria-hidden="true" viewBox="0 0 1000 240" preserveAspectRatio="none" fill="none" strokeWidth="1.4">
            <path d={storyCurve} stroke="var(--tint)" />
            <path className="ck-journey-progress" d={storyCurve} pathLength="1" stroke="currentColor" />
          </svg>
          <span className="ck-journey-beacon" aria-hidden="true"><i /></span>
          <ol aria-label="Company milestones">
            {journeyMilestones.map(({ year, text, pending }, index) => {
              const [x, y, height] = storyStops[index];
              const label = pending && !preview ? "SEBI" : year;
              const isYear = /^\d{4}$/.test(label);
              return (
                <li key={year} style={{"--x": x / 10 + "%", "--base": 240 - y + "px", "--stem": height + "px"}}>
                  <strong
                    className={isYear ? "ck-journey-year" : undefined}
                    style={isYear ? { "--year": label } : undefined}
                  >
                    {label}
                  </strong>
                  <p>{text}</p>
                  {pending && preview && <small className="review-pending">To confirm</small>}
                  <span aria-hidden="true" />
                </li>
              );
            })}
          </ol>
        </div>
      </div>
      <Recognition preview={preview} groupName="history-recognitions" />
    </section>
  );
}

const safeguards = [
  {
    icon: "people",
    photo: "invest-pms",
    title: "In your name.",
    text: "Your shares sit in your own demat account.",
  },
  {
    icon: "layers",
    photo: "calls-meeting",
    title: "Held independently.",
    text: "Assets are held with an independent custodian.",
  },
  {
    icon: "shield",
    photo: "calls-papers",
    title: "Checked payments.",
    text: "Pay only to the accounts listed on our Verify page.",
  },
  {
    icon: "book",
    photo: "calls-call",
    title: "Complaints in the open.",
    text: "Complaints data, updated monthly.",
    url: site + "/complaint-dashboard",
  },
];

const safetyPromises = [
  "We never promise returns.",
  "We never ask for your OTP or password.",
  "We never ask you to pay a personal account.",
];

const shortSafetyPromises = [
  "Promise returns",
  "Ask for OTPs or passwords",
  "Ask you to pay a personal account",
];

function SafetyPromises({ compact = false, showIcons = compact }) {
  const lines = compact ? shortSafetyPromises : safetyPromises;
  return (
    <>
      <h3>What we won't do</h3>
      <ul className="ck-safety-promises">
        {lines.map((line) => (
          <li key={line}>
            {showIcons && <Icon name="circleX" size={17} />}
            {line}
          </li>
        ))}
      </ul>
    </>
  );
}

function useStaggeredEntrance(selector = ":scope > *") {
  const list = useRef(null);

  useLayoutEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const items = list.current.querySelectorAll(selector);
    let nextStart = 0;
    // Rows can stack on smaller screens. Wait for each item to actually enter.
    const observer = new IntersectionObserver((entries) => {
      const now = performance.now();
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        const start = Math.max(now, nextStart);
        target.style.setProperty("--entry-delay", `${start - now}ms`);
        target.dataset.entered = "true";
        nextStart = start + 140;
      }
    }, { rootMargin: "0px 0px -24px 0px" });
    for (const item of items) {
      item.dataset.entered = "false";
      observer.observe(item);
    }
    return () => {
      observer.disconnect();
      for (const item of items) {
        delete item.dataset.entered;
        item.style.removeProperty("--entry-delay");
      }
    };
  }, [selector]);

  return list;
}

function SafetyHeading({ staticTitle = false }) {
  return (
    <>
      <Label>Safety</Label>
      <SectionTitle id="safety-title" manual={staticTitle}>
        How we keep <span className="title-accent">your money safe.</span>
      </SectionTitle>
    </>
  );
}

function SafetyFacts({ photos = false }) {
  return safeguards.map(({ icon, photo, title, text, url }) => (
    <div key={title}>
      {photos ? (
        <img src={`./media/${photo}.webp`} width="160" height="160" loading="lazy" alt="" />
      ) : (
        <Icon name={icon} size={22} />
      )}
      <div>
        <h3>{title}</h3>
        <p>{text}</p>
        {url && <Link to={url}>See the data</Link>}
      </div>
    </div>
  ));
}

export function SafetyClassic() {
  return (
    <section className="wrap section ck-split ck-safety" aria-labelledby="safety-title">
      <div className="ck-safety-guide">
        <SafetyHeading />
        <Link to="verify" className="action">Verify an official channel</Link>
        <SafetyPromises showIcons />
      </div>
      <div className="ck-safety-facts"><SafetyFacts /></div>
    </section>
  );
}

function Safety() {
  const facts = useStaggeredEntrance();
  return (
    <section className="section ck-safety-feature" aria-labelledby="safety-title">
      <header className="wrap ck-safety-intro">
        <SafetyHeading staticTitle />
        <Link to="verify" className="action">Verify an official channel</Link>
      </header>
      <div className="ck-safety-band">
        <div ref={facts} className="wrap ck-safeguards"><SafetyFacts photos /></div>
        <div className="wrap ck-safety-warnings"><SafetyPromises showIcons /></div>
      </div>
    </section>
  );
}

function NumberedSafeguards() {
  return (
    <ol>
      {safeguards.slice(0, 3).map(({ title, text }, index) => (
        <li key={title}>
          <h3>
            <span aria-hidden="true">{String(index + 1).padStart(2, "0")}.</span>
            {title}
          </h3>
          <p>{text}</p>
        </li>
      ))}
    </ol>
  );
}

function SafetyNumbered() {
  return (
    <section className="section ck-safety-numbered" aria-labelledby="safety-title">
      <div className="wrap">
        <header>
          <div>
            <Label>Safety</Label>
            <SectionTitle id="safety-title" aria-label="How we keep your money safe.">
              How we<br />keep <span className="title-break">your<br />money safe.</span>
            </SectionTitle>
          </div>
          <Link to="verify" className="action">
            Verify an official channel
          </Link>
        </header>
        <NumberedSafeguards />
        <div className="ck-safety-limits">
          <SafetyPromises compact />
        </div>
      </div>
    </section>
  );
}

function SafetyCentered() {
  return (
    <section className="section ck-safety-centered" aria-labelledby="safety-title">
      <div className="wrap">
        <header>
          <Label>Safety</Label>
          <SectionTitle id="safety-title">
            How we keep <span className="title-accent">your money safe.</span>
          </SectionTitle>
          <Link to="verify" className="action">
            Verify an official channel
          </Link>
        </header>
        <NumberedSafeguards />
        <div className="ck-safety-summary">
          <SafetyPromises compact />
        </div>
      </div>
    </section>
  );
}

function Nri() {
  const points = useStaggeredEntrance();
  return (
    <section className="ck-nri" aria-labelledby="nri-title">
      <div className="wrap section ck-split">
        <header>
          <Label>NRI desk</Label>
          <SectionTitle id="nri-title">Living abroad?</SectionTitle>
          <p className="ck-nri-prompt">Start with what's possible from your country.</p>
          <Link className="action light" to="eligibility">
            Check NRI eligibility
          </Link>
        </header>
        <ol ref={points}>
          <li>Which routes are open to you, by country.</li>
          <li>NRE, NRO and repatriation, explained plainly.</li>
          <li>
            Call the desk, we'll find a time that works for you.
            <Link to={p.nri + "#nri-mail"}>Talk to the NRI desk</Link>
          </li>
        </ol>
      </div>
    </section>
  );
}

const published = [
  [
    "Wealth Management for Returning NRIs: The RNOR Window",
    "December 11, 2026",
    "wealth-management-for-returning-nri",
  ],
  [
    "Accredited Investor in India: What It Changes for PMS",
    "December 8, 2026",
    "accredited-investor-india-pms",
  ],
  [
    "Minimum Investment for Wealth Management in India",
    "December 4, 2026",
    "minimum-investment-for-wealth-management-india",
  ],
].map(([title, date, slug]) => ({ title, date, url: p.blogs + "/" + slug }));

function Insights() {
  const [posts, setPosts] = useState(published);
  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/articles", { signal: controller.signal })
      .then((r) => r.json())
      .then((items) => {
        if (
          items.length >= 3 &&
          Date.parse(items[0].date) >= Date.parse(published[0].date)
        )
          setPosts(items.slice(0, 3));
      })
      .catch(() => {
        /* Keep the last dated set if the feed is unavailable. */
      });
    return () => controller.abort();
  }, []);
  return (
    <section className="wrap section ck-insights">
      <Label>Insights</Label>
      <div className="ck-between">
        <SectionTitle>Read how we think before you invest.</SectionTitle>
        <Link to={p.insights}>All insights</Link>
      </div>
      <div className="ck-split">
        <article>
          <small>
            <span className="ck-mobile">What's new · </span>
            {latest}
          </small>
          <h3>Desk of Fund Manager February’25</h3>
          <p>Kartik Mehta</p>
          <Link className="action" to={p.letter}>
            Read the letter
          </Link>
        </article>
        <div>
          {posts.map(({ url, title, date }) => (
            <a key={url} href={url}>
              <div>
                <small>{date}</small>
                <h3>{title}</h3>
              </div>
              <Icon name="external" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Question({ title, open, focusRef, children }) {
  return (
    <details name="ck-home-faq" open={open}>
      <summary ref={focusRef}>
        {title}
        <span className="round-icon"><Icon name="plus" size={18} /></span>
      </summary>
      <div className="ck-answer">{children}</div>
    </details>
  );
}

function Questions() {
  const [all, setAll] = useState(false);
  const extra = useRef(null);
  const toggle = useRef(null);
  useEffect(() => {
    if (all) extra.current?.focus();
  }, [all]);
  return (
    <section className="section ck-questions" aria-labelledby="questions-title">
      <div className="wrap ck-questions-layout">
        <header>
          <Label>FAQs</Label>
          <SectionTitle id="questions-title">Questions, answered</SectionTitle>
        </header>
        <div className="ck-question-list">
          {questions.map(([title, answer, label, to], i) => (
            <Question key={title} title={title} open={i === 0}>
              <p>{answer}</p>
              {to && <Link to={to}>{label}</Link>}
            </Question>
          ))}
          <div id="ck-all-faqs" hidden={!all}>
            {content.faq.map(({ q, a, detail }, i) => (
              <Question key={q} title={q} focusRef={i === 0 ? extra : null}>
                {a ? (
                  <p>{a}</p>
                ) : (
                  <Link to={site + "/#:~:text=What%20are%20the%20various%20securities"}>
                    See eligible securities
                  </Link>
                )}
                {detail && <p>{detail}</p>}
              </Question>
            ))}
          </div>
          <button
            ref={toggle}
            aria-expanded={all}
            aria-controls="ck-all-faqs"
            className="ck-link"
            onClick={() => {
              setAll(!all);
              if (all)
                requestAnimationFrame(() =>
                  toggle.current?.scrollIntoView({ block: "center" }),
                );
            }}
          >
            <Roll>{all ? "Show fewer FAQs" : "See all FAQs"}</Roll>
            <Icon name="arrow" />
          </button>
        </div>
      </div>
    </section>
  );
}

function Share() {
  const [status, setStatus] = useState("");
  async function share() {
    const url = location.origin + location.pathname;
    try {
      if (navigator.share)
        await navigator.share({ title: "Ckredence Wealth", url });
      else {
        await navigator.clipboard.writeText(url);
        setStatus("Link copied");
      }
    } catch (error) {
      if (error.name !== "AbortError") setStatus("Copy this link · " + url);
    }
  }
  return (
    <>
      <button onClick={share} className="ck-link">
        <Roll>Share with your CA or family</Roll>
        <Icon name="external" size={16} />
      </button>
      <small role="status">{status}</small>
    </>
  );
}

export function NextStepsClassic() {
  return <NextSteps classic />;
}

function NextSteps({ classic = false }) {
  const booking = <Link to="booking" className="action">{book}</Link>;
  const reassurance = (
    <p>With a member of our investment team · <span>A short call</span> · <span>Nothing to sign</span></p>
  );
  const content = (
    <>
      <div className={classic ? "ck-split" : "ck-next-plan"}>
        {classic ? (
          <div>
            <Label>Next steps</Label>
            <SectionTitle id="next-steps-title">
              See which route{" "}<br />fits you.
            </SectionTitle>
            {booking}
            <Share />
          </div>
        ) : (
          <header>
            <div>
              <Label>Next steps</Label>
              <SectionTitle id="next-steps-title">
                See which <span className="title-accent">route fits you.</span>
              </SectionTitle>
              {reassurance}
            </div>
            <div className="ck-next-actions">
              {booking}
              <Share />
            </div>
          </header>
        )}
        <ol>
          {[
            ["Book a time.", "Four details, and pick a slot."],
            ["A short call.", "We listen first and ask about your goals."],
            [
              "A plain answer.",
              "We say which route fits, or tell you if none does.",
            ],
            ["You decide.", "Nothing to sign on the call."],
          ].map(([title, line]) => (
            <li key={title}>
              <strong>{title}</strong>
              <p>{line}</p>
            </li>
          ))}
        </ol>
      </div>
      <div className={classic ? "ck-between ck-split" : "ck-between"}>
        <div>
          <SectionTitle as="h3" manual={!classic}>Not ready yet? Get the monthly CIO letter.</SectionTitle>
          <p>One letter a month. No spam, unsubscribe any time.</p>
        </div>
        <Newsletter />
      </div>
    </>
  );
  return (
    <section className={classic ? "ck-next ck-next-classic" : "wrap ck-next ck-next-guide"} aria-labelledby="next-steps-title">
      {classic ? <div className="wrap">{content}</div> : content}
    </section>
  );
}

// Client destinations from Ckredence's login portal.
const clientLogins = [
  ["PMS reports", "https://www.orbisonline.in/portal/Account/Login.aspx", "book"],
  ["Mutual fund app", "https://ckredence.investwell.app/app/#/login", "layers"],
  ["Trading", "https://itrading.sushilfinance.com/Aero/login", "chart"],
];

function ClientUpdates() {
  return (
    <div className="ck-client-updates">
      <div>
        <h3>Updates on WhatsApp <span className="review-pending">To confirm</span></h3>
        <p>Market notes for Equity, IPO, MF and PMS clients.</p>
      </div>
      <details>
        <summary className="ck-link">Join <Icon name="arrow" size={16} /></summary>
        <div className="ck-client-links">
          {content.communities.map(({ url }, i) => (
            <Link key={url} to={url}>{["Equity", "IPO", "Mutual Fund", "Portfolio Management"][i]}</Link>
          ))}
        </div>
      </details>
    </div>
  );
}

function ClientApp({ preview }) {
  return (
    <div className="ck-client-app">
      <img
        src="./media/app-0.webp"
        loading="lazy"
        alt="Ckredence app portfolio overview"
      />
      <h3>The Ckredence app</h3>
      <p>Your funds, shares and PMS in one place.</p>
      {preview && (
        <a className="ck-app-rating" href={content.stores[0].url}>
          <span className="ck-rating-stars" aria-hidden="true">
            {[1, 2, 3, 4, 5].map(n => <Icon key={n} name="star" size={14} />)}
          </span>
          <strong>4.9 on the App Store</strong>
          <span>1,000+ users · as on Dec 2026</span>
          <span className="review-pending">To confirm</span>
        </a>
      )}
      <div className="ck-stores">
        {content.stores.map(({ url }, i) => (
          <a key={url} className="ck-store" href={url}>
            <small>{i ? "Get it on" : "Download on the"}</small>
            <Roll>{i ? "Google Play" : "App Store"}</Roll>
          </a>
        ))}
      </div>
    </div>
  );
}

function ClientsClassic({ preview }) {
  return (
    <section className="wrap section ck-split ck-clients" aria-labelledby="client-heading">
      <div>
        <Label>Already with us?</Label>
        <SectionTitle id="client-heading">Log in, get the app, or follow our updates.</SectionTitle>
        <nav className="ck-client-links" aria-label="Client login">
          <Link to={p.login} className="outline" aria-label="Log in to the client portal">Log in</Link>
          {clientLogins.map(([label, url]) => (
            <Link key={label} to={url}>{label}</Link>
          ))}
        </nav>
        {preview && <ClientUpdates />}
      </div>
      <ClientApp preview={preview} />
    </section>
  );
}

function ClientHeading() {
  return (
    <div>
      <Label>Already with us?</Label>
      <SectionTitle id="client-heading">
        <span className="title-accent">Log in,</span> get the app, or follow our updates.
      </SectionTitle>
    </div>
  );
}

function ClientPortal({ className = "action" }) {
  return <Link to={p.login} className={className} aria-label="Log in to the client portal">Log in</Link>;
}

function Clients({ preview }) {
  return (
    <section className="wrap section ck-client-access" aria-labelledby="client-heading">
      <header>
        <ClientHeading />
        <ClientPortal />
      </header>
      <nav aria-label="Client login">
        {clientLogins.map(([label, url, icon]) => (
          <Link key={label} to={url}>
            <Icon name={icon} size={22} />
            <Roll>{label}</Roll>
          </Link>
        ))}
      </nav>
      <ClientApp preview={preview} />
      {preview && <ClientUpdates />}
    </section>
  );
}

function ClientHub({ preview }) {
  return (
    <section className="wrap section ck-client-hub" aria-labelledby="client-heading">
      <ClientHeading />
      <div className="ck-client-band">
        <nav aria-label="Client login">
          <ClientPortal className="action light" />
          {clientLogins.map(([label, url]) => (
            <Link key={label} to={url}>{label}</Link>
          ))}
        </nav>
        <div className="ck-client-tools">
          <ClientApp preview={preview} />
          {preview && <ClientUpdates />}
        </div>
      </div>
    </section>
  );
}

// Group previous components by purpose. Only the active component mounts.
const sections = [
  ["header", "Navigation", Navigation],
  ["top", "Hero", Intro, null, PortraitIntro],
  ["trust", "Key facts", Trust, "pms-metrics", TrustWithVerification],
  ["we-hear", "We hear you", Concerns, null, FirstCalls, FirstCallsTextOnly, FirstCallsScroll, FirstCallsDealt],
  ["testimonials", "Testimonials", Reviews],
  ["routes", "Ways to invest", RouteGuide, "services"],
  ["evidence", "Evidence in the open", Evidence, null, EvidenceStory],
  ["people", "People", People, "fund-manager", PeopleProfiles, PeopleCarousel],
  ["since-1987", "Since 1987", History, "awards", HistoryPath],
  ["safety", "Safety", Safety, null, SafetyNumbered, SafetyCentered],
  ["nri", "NRI desk", Nri],
  ["insights", "Insights", Insights, "blogs"],
  ["questions", "FAQs", Questions, "faqs"],
  ["talk-to-us", "Next steps", NextSteps, "expert-support", <Support />],
  ["clients", "Existing clients", Clients, "app", ClientHub],
  ["footer", "Footer", HouseFooter, null, CompactFooter],
];

// Sections without an override keep L2, including the header and NRI desk.
const defaultLayouts = {
  "we-hear": 3,
  testimonials: 1,
  routes: 1,
  evidence: 3,
  people: 4,
  "since-1987": 3,
  recognition: 4,
  insights: 1,
  "talk-to-us": 1,
  clients: 4,
};

function useLayoutSwitch(id, label, layouts, review, hasOriginal = true) {
  // Vercel hosts design comparisons, but unpublished copy stays local.
  const selectable = hasOriginal && (review || (layouts.length > 1 && location.hostname.endsWith(".vercel.app")));
  const [pendingCopy, setPendingCopy] = useState(false);
  const defaultLayout = defaultLayouts[id] ?? 2;
  // Start the new flow without restoring selections from the previous review.
  const key = "ck-home-review:v2:" + id;
  const [preferredLayout, setLayout] = useState(() => {
    if (!selectable) return defaultLayout;
    try {
      const saved = Number(sessionStorage.getItem(key));
      return layouts.includes(saved) ? saved : defaultLayout;
    } catch {
      return defaultLayout;
    }
  });
  // Fall back to the first available layout when a saved or default layout is retired.
  const layout = layouts.includes(preferredLayout) ? preferredLayout : layouts[0];
  const controls = selectable && (
    <div className="ck-switch" role="group" aria-label={label}>
      <span>{label}</span>
      {layouts.map((n) => (
        <button
          key={n}
          disabled={layouts.length === 1}
          aria-pressed={layout === n}
          onClick={() => {
            setLayout(n);
            try {
              sessionStorage.setItem(key, String(n));
            } catch {
              /* Session storage can be disabled. */
            }
          }}
        >
          L{n}
        </button>
      ))}
      {review && id === "routes" && (
        <label className="ck-preview-toggle">
          <input
            type="checkbox"
            checked={pendingCopy}
            onChange={(event) => setPendingCopy(event.target.checked)}
          />
          Preview pending copy
        </label>
      )}
    </div>
  );
  return { controls, layout, pendingCopy };
}

const availableLayouts = {
  "we-hear": [3, 4, 5, 6],
  testimonials: [1, 2, 3, 4],
  routes: [1],
};

function FirstCallReveal({ Section }) {
  const frame = useRef(null);
  useLayoutEffect(() => {
    const root = frame.current;
    const observer = new ResizeObserver(([entry]) => {
      // On tall screens a short panel should meet the next section without a gap.
      root.style.setProperty("--call-height", entry.borderBoxSize[0].blockSize + "px");
    });
    observer.observe(root.firstElementChild, { box: "border-box" });
    return () => observer.disconnect();
  }, [Section]);
  return <div className="ck-call-reveal" ref={frame}><Section /></div>;
}

function Variation({ section, original, review }) {
  const [id, label, Current, alias, ...alternatives] = section;
  const variants = id === "clients"
    ? [ClientsClassic, Current, original, ...alternatives]
    : [original, Current, ...alternatives];
  const layouts = availableLayouts[id] ?? variants.map((_, index) => index + 1);
  const { controls, layout, pendingCopy } = useLayoutSwitch(id, label, layouts, review, Boolean(original) || id === "testimonials");
  const old = layout === 1;
  if (id === "testimonials") {
    return layout >= 3
      ? <ReviewReel preview={review} horizontal={layout === 4} layoutControls={controls} />
      : <Current preview={review} split={!old} layoutControls={controls} />;
  }
  const Selected = variants[layout - 1];
  const legacy = typeof Selected !== "function";
  if (id === "we-hear") {
    return (
      <div id={id} className="ck-current">
        {controls}
        <FirstCallReveal Section={Selected} />
      </div>
    );
  }
  if (id === "header")
    return (
      <>
        {controls}
        {old ? <div className="ck-old-header">{original}</div> : <Current />}
      </>
    );
  return (
    <div id={id} className={legacy ? "ck-original" : "ck-current"}>
      {controls}
      {!legacy && alias && <div id={alias} />}
      {old && id === "footer" && (
        <>
          <div id="registrations" />
          <div id="offices" />
          <div id="protection" />
        </>
      )}
      {legacy ? Selected : <Selected preview={review && (id === "since-1987" || id === "clients" || pendingCopy)} />}
      {id === "top" && Selected !== PortraitIntro && <ClientStrip />}
    </div>
  );
}

export default function Home({ originals }) {
  const review =
    import.meta.env.DEV ||
    ["localhost", "127.0.0.1", "[::1]"].includes(location.hostname);
  useEffect(() => {
    // Old review bookmarks now open the same local homepage.
    const url = new URL(location.href);
    if (url.searchParams.has("review")) {
      url.searchParams.delete("review");
      history.replaceState(history.state, "", url);
    }
    function jump(event) {
      const target = document.getElementById(location.hash.slice(1));
      if (target?.tagName === "DETAILS") target.open = true;
      if (target && !event) target.scrollIntoView({ behavior: "instant" });
    }
    jump();
    window.addEventListener("hashchange", jump);
    return () => window.removeEventListener("hashchange", jump);
  }, []);
  const render = (section) => (
    <Variation
      key={section[0]}
      section={section}
      original={originals[section[0]]}
      review={review}
    />
  );
  return (
    <PreviewProvider>
      {render(sections[0])}
      <main id="main">{sections.slice(1, -1).map(render)}</main>
      {render(sections.at(-1))}
    </PreviewProvider>
  );
}
