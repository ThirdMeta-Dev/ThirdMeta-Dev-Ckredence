import { SectionTitle } from "./SectionTitle.jsx";
import { useCallback, useEffect, useRef, useState } from "react";
import { Link, paths } from "./homeLinks.jsx";
import data from "./content.json";
import { Icon, Label, Roll, Steps, site, contact } from "./ui.jsx";

export function Community() {
  return (
    <section className="tint section">
      <div className="wrap">
        <header className="community-heading">
          <Label>Join our community</Label>
          <SectionTitle id="whatsapp-community">Regular updates on WhatsApp</SectionTitle>
        </header>
        <div className="communities">
          {data.communities.map((group, i) => (
            <a key={group.url} href={group.url}>
              <Icon name="chat" />
              <span>
                <strong>
                  {["Equity", "IPO", "Mutual Fund", "Portfolio Management"][i]}
                </strong>
                <small>{group.label.split(" - ")[0]}</small>
              </span>
              <Icon name="external" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
export function Faq() {
  const [more, setMore] = useState(false);
  const [active, setActive] = useState(0);
  const firstAdditional = useRef(null);
  const initialCount = 7;
  const questions = more ? data.faq : data.faq.slice(0, initialCount);
  useEffect(() => {
    if (more) firstAdditional.current?.focus();
  }, [more]);
  return (
    <section className="section faq" id="faqs" aria-labelledby="faq-heading">
      <header>
        <Label>Investor information</Label>
        <SectionTitle id="faq-heading">General FAQs</SectionTitle>
      </header>
      <div className="wrap faq-list" id="faq-list">
        {questions.map((item, i) => (
          <article className={active === i ? "faq-row is-open" : "faq-row"} key={i}>
            <h3>
              <button
                ref={i === initialCount ? firstAdditional : null}
                aria-expanded={active === i}
                aria-controls={"answer-" + i}
                onClick={() => setActive(active === i ? -1 : i)}
              >
                <span>{item.q}</span>
                <span className="faq-toggle" aria-hidden="true">{active === i ? "−" : "+"}</span>
              </button>
            </h3>
            <div id={"answer-" + i} hidden={active !== i}>
              {!item.a ? (
                <p>
                  <a
                    href={
                      site + "/#:~:text=What%20are%20the%20various%20securities"
                    }
                  >
                    See eligible securities
                  </a>{" "}
                  or <a href={contact}>ask the team</a>.
                </p>
              ) : (
                <p>{item.a}</p>
              )}
              {item.detail && active === i && (
                <details className="faq-detail">
                  <summary>Full answer</summary>
                  <p>{item.detail}</p>
                </details>
              )}
            </div>
          </article>
        ))}
      </div>
      <div className="faq-actions">
        {data.faq.length > initialCount && <button
          className="outline"
          aria-controls="faq-list"
          aria-expanded={more}
          onClick={() => {
            setMore(!more);
            if (more && active >= initialCount) setActive(-1);
          }}
        >
          <Roll>{more ? "Show fewer questions" : `Show ${data.faq.length - initialCount} more questions`}</Roll>
        </button>}
        <a className="text-link" href={contact}><Roll>Ask a question</Roll> <Icon name="external" size={16} /></a>
      </div>
    </section>
  );
}
// Section 3 of CKW_Home_IA_V2. Pending client consent and compliance approval.
const sampleReviews = [
  {
    name: "R. Desai",
    initials: "RD",
    credit: "Surat · client since 2009",
    quote: "They explain every quarter in plain words, the good and the bad. That's why we've stayed."
  },
  {
    name: "S. Iyer",
    initials: "SI",
    credit: "Dubai · client since 2016",
    quote: "I live in Dubai. The desk still calls at a time that suits me, not them."
  },
  {
    name: "P. Kapadia",
    initials: "PK",
    credit: "Mumbai · client since 2021",
    quote: "My CA checked their registrations before I signed. That made it easy to say yes."
  }
];

const googleReviews = data.reviews.map(({ name, image, text }) => ({
  name,
  image,
  credit: "Google review \u00b7 " + text[0],
  quote: text.slice(1, -2).join(" "),
}));

function useReviewAutoplay(stage, position, move) {
  useEffect(() => {
    const cards = stage.current;
    const carousel = cards.parentElement;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let held = false;
    let timer;

    function schedule() {
      clearTimeout(timer);
      if (visible && !held && !document.hidden && !reduced.matches && !carousel.querySelector(":focus-visible")) {
        timer = setTimeout(() => {
          // The side card widens from 400px to 520px. Ignore transient line wraps
          // until the incoming text and caption have settled.
          cards.animate(
            [{ height: cards.getBoundingClientRect().height + "px" }, { height: "auto" }],
            { delay: 500, duration: 320, easing: "ease-out", fill: "backwards" },
          );
          move(1, true);
        }, 4000);
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    });
    function hold() {
      held = true;
      clearTimeout(timer);
    }
    function release() {
      if (!held) return;
      held = false;
      schedule();
    }

    observer.observe(cards);
    reduced.addEventListener("change", schedule);
    document.addEventListener("visibilitychange", schedule);
    carousel.addEventListener("focusin", schedule);
    carousel.addEventListener("focusout", schedule);
    carousel.addEventListener("pointerdown", hold);
    window.addEventListener("pointerup", release);
    window.addEventListener("pointercancel", release);
    return () => {
      clearTimeout(timer);
      observer.disconnect();
      reduced.removeEventListener("change", schedule);
      document.removeEventListener("visibilitychange", schedule);
      carousel.removeEventListener("focusin", schedule);
      carousel.removeEventListener("focusout", schedule);
      carousel.removeEventListener("pointerdown", hold);
      window.removeEventListener("pointerup", release);
      window.removeEventListener("pointercancel", release);
    };
  }, [stage, position, move]);
}

const reviewScenes = ["invest-pms", "calls-flight", "calls-meeting", "calls-papers", "invest-advisory", "calls-charts"];

function ReviewTile({ item, index, slot, active }) {
  if (!item) {
    // A photograph completes the stagger when the review count is odd.
    return <div className="review-tile" aria-hidden="true"><img src="./media/calls-call.webp" alt="" /></div>;
  }
  const photo = reviewScenes[index % reviewScenes.length];
  return (
    <figure className="review-tile" data-active={active || undefined}
      style={slot === undefined ? undefined : { "--slot": slot }}>
      {slot === undefined && <img src={`./media/${photo}.webp`} alt="" />}
      <div className="review-tile-top">
        <span aria-hidden="true">“</span>
        {item.initials && <span className="review-pending">To confirm</span>}
      </div>
      <blockquote>{item.quote}</blockquote>
      <figcaption>
        {item.image ? <img src={item.image} alt="" /> : <span className="review-initials">{item.initials ?? item.name[0]}</span>}
        <span className="review-credit">
          <strong>{item.name}</strong>
          <small>{item.credit}</small>
        </span>
      </figcaption>
    </figure>
  );
}

export function ReviewReel({ preview, layoutControls, horizontal = false }) {
  const reviews = preview ? sampleReviews : googleReviews;
  const tiles = !horizontal && reviews.length % 2 ? [...reviews, null] : reviews;
  const track = useRef(null);
  const directory = useRef(null);
  const position = useRef(0);
  const [seek, setSeek] = useState(null);
  const [selected, setSelected] = useState(0);
  const [paused, setPaused] = useState(() => matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [reading, setReading] = useState(false);

  useEffect(() => {
    const row = track.current;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const single = matchMedia("(max-width: 580px)");
    let visible = false;
    let frame = 0;
    let last = 0;
    let previous = -1;
    let previousSlot = -1;
    const autoplay = () => !reading && (horizontal ? !motion.matches : !paused);

    function paint(time) {
      const count = single.matches ? reviews.length : tiles.length;
      const elapsed = last ? Math.min(64, time - last) : 0;
      last = time;
      if (seek) {
        // The extra photo can make a wrap equidistant in both directions.
        const turn = (seek.from - seek.index) / count;
        const round = seek.direction > 0 ? Math.ceil : seek.direction < 0 ? Math.floor : Math.round;
        const destination = seek.index + count * round(turn);
        const delta = destination - position.current;
        if (motion.matches || Math.abs(delta) < .001) {
          position.current = destination;
          setSeek(null);
        } else {
          position.current += delta * (1 - Math.exp(-elapsed / 95));
        }
      } else if (autoplay()) {
        // A full card in L4 travels twice as far as a staggered step in L3.
        position.current += elapsed / (single.matches ? 15500 : horizontal ? 19000 : 9500);
      }
      // Three identical sets keep the stagger continuous across either end.
      const phase = ((position.current % count) + count) % count;
      const offset = -(1 + phase / count) * 100 / 3;
      row.style.transform = horizontal
        ? `translate3d(${offset}%, 0, 0)`
        : `translate3d(0, ${offset}%, 0)`;
      const nearest = Math.round(phase) % count;
      if (horizontal && Math.floor(phase) !== previousSlot) {
        // Keep the repeat distance fixed. Make room on each side of the wider
        // review, including when its visible copy belongs to the next set.
        previousSlot = Math.floor(phase);
        row.style.setProperty("--midpoint", count + previousSlot + 0.5);
      }
      if (!seek && nearest !== previous && nearest < reviews.length) setSelected(nearest);
      previous = nearest;
      frame = seek || autoplay() ? requestAnimationFrame(paint) : 0;
    }

    function sync() {
      cancelAnimationFrame(frame);
      last = 0;
      if (visible && !document.hidden) frame = requestAnimationFrame(paint);
    }
    function reduce() {
      if (motion.matches) setPaused(true);
      if (horizontal) sync();
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(row.parentElement);
    motion.addEventListener("change", reduce);
    single.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      motion.removeEventListener("change", reduce);
      single.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [tiles.length, reviews.length, paused, reading, seek, horizontal]);

  useEffect(() => {
    const strip = directory.current;
    const button = strip.children[selected];
    function centerName() {
      strip.scrollLeft = button.offsetLeft - (strip.clientWidth - button.offsetWidth) / 2;
    }
    const resize = new ResizeObserver(centerName);
    resize.observe(strip);
    centerName();
    return () => resize.disconnect();
  }, [selected, horizontal]);

  function choose(index, direction = 0) {
    const next = (index + reviews.length) % reviews.length;
    setSeek({ index: next, from: position.current, direction });
    setSelected(next);
    if (!horizontal) setPaused(true);
  }

  const names = (
    <div className="review-directory" ref={directory} role="group" aria-label="Choose a client review">
      {reviews.map((item, index) => (
        <button key={item.name} aria-pressed={selected === index} onClick={() => choose(index)}>{item.name}</button>
      ))}
    </div>
  );
  const controls = (
    <div className="review-reel-controls">
      <button aria-label="Previous review" onClick={() => choose(selected - 1, -1)}><Icon name="chevron" /></button>
      <button aria-label={paused ? "Play reviews" : "Pause reviews"} onClick={() => setPaused(!paused)}>
        <Icon name={paused ? "play" : "pause"} />
      </button>
      <button aria-label="Next review" onClick={() => choose(selected + 1, 1)}><Icon name="chevron" /></button>
    </div>
  );

  return (
    <section className="client-reviews review-reel" data-horizontal={horizontal || undefined} id="testimonials" aria-labelledby="reviews-heading">
      {layoutControls}
      <div className="wrap review-reel-layout" onKeyDown={(event) => {
        const previous = horizontal ? "ArrowLeft" : "ArrowUp";
        const next = horizontal ? "ArrowRight" : "ArrowDown";
        if (event.key !== previous && event.key !== next) return;
        event.preventDefault();
        const direction = event.key === previous ? -1 : 1;
        choose(selected + direction, direction);
      }}>
        <header>
          <Label>Testimonials</Label>
          <SectionTitle id="reviews-heading">And what <span>clients say,</span> <em>years later</em></SectionTitle>
          {preview && !horizontal && <p className="review-note">Shared with each client's written consent. Their experience of our service; not an indication of returns.</p>}
          <Link to={paths.reviews} className="action">Read all reviews on Google</Link>
          {!horizontal && names}
        </header>
        {!horizontal && controls}
        <div className="review-reel-window"
          onPointerEnter={(event) => { if (event.pointerType === "mouse") setReading(true); }}
          onPointerLeave={() => setReading(false)}>
          <div className="review-reel-track" ref={track}>
            {[0, 1, 2].map(copy => (
              <div key={copy} aria-hidden={copy !== 1}>
                {tiles.map((item, index) => {
                  // Only the middle set and the first tile after it cross the
                  // center. The unexpanded first set keeps long reviews from
                  // changing the height of the reel on selection.
                  const canCenter = copy === 1 || (copy === 2 && index === 0);
                  return (
                    <ReviewTile key={index} item={item} index={index}
                      slot={horizontal ? copy * tiles.length + index : undefined}
                      active={horizontal && canCenter && selected === index} />
                  );
                })}
              </div>
            ))}
          </div>
        </div>
        {horizontal && names}
      </div>
    </section>
  );
}

export function Reviews({ preview, split, layoutControls }) {
  const reviews = preview ? sampleReviews : googleReviews;
  const [{ position, automatic }, setSlide] = useState({ position: 0, automatic: false });
  const stage = useRef(null);
  const rail = useRef(null);
  const touch = useRef(null);
  const count = reviews.length;
  const index = ((position % count) + count) % count;
  const move = useCallback((by, automatic = false) => {
    setSlide((current) => ({ position: current.position + by, automatic }));
  }, []);
  useReviewAutoplay(stage, position, move);
  const half = Math.floor(count / 2);
  const offsetOf = (i) => (i - index + count + half) % count - half;

  useEffect(() => {
    const strip = rail.current;
    const selected = strip.children[index];
    strip.scrollTo({
      left: selected.offsetLeft - (strip.clientWidth - selected.offsetWidth) / 2,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }, [index, split]);

  function onKey(event) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    move(event.key === "ArrowLeft" ? -1 : 1);
  }

  function finishSwipe(event) {
    const start = touch.current;
    touch.current = null;
    if (!start || !event.changedTouches.length) return;
    const end = event.changedTouches[0];
    const dx = end.clientX - start.clientX;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(end.clientY - start.clientY)) {
      move(dx < 0 ? 1 : -1);
    }
  }

  const arrows = (
    <div className="review-controls" onKeyDown={onKey}>
      <Steps label="review" prev={() => move(-1)} next={() => move(1)} />
    </div>
  );

  return (
    <section className="section client-reviews" id="testimonials" aria-labelledby="reviews-heading" aria-roledescription="carousel">
      {layoutControls}
      <div className={split ? "review-wrap wrap review-split" : "review-wrap"}>
        <header className="review-heading">
          {split && <Label>Testimonials</Label>}
          <SectionTitle id="reviews-heading">And what clients say, <em>years later</em></SectionTitle>
          <Link to={paths.reviews}>Read all reviews on Google</Link>
          {split && arrows}
        </header>
        <div className="review-stage" ref={stage} data-auto={automatic || undefined} tabIndex={0} role="group" aria-label="Client reviews. Use left and right arrow keys to browse."
          onKeyDown={onKey}
          onTouchStart={(event) => { touch.current = event.touches.length === 1 ? event.touches[0] : null; }}
          onTouchEnd={finishSwipe} onTouchCancel={() => { touch.current = null; }}>
          {/* Keep an extra card on each side so the three-review preview also loops seamlessly. */}
          {Array.from({ length: Math.max(5, count) }, (_, slot) => {
            const offset = slot - Math.max(2, half);
            const item = reviews[(index + offset + count) % count];
            return (
              <figure className="review-slide" key={position + offset} aria-hidden={offset !== 0}
                data-side={Math.sign(offset)} style={{ "--slide-offset": offset, visibility: Math.abs(offset) > 2 ? "hidden" : undefined }}>
                <span className="review-quote" aria-hidden="true">“</span>
                <blockquote>{item.quote}</blockquote>
                <figcaption>
                  {preview ? (
                    <span className="review-initials" aria-hidden="true">{item.initials}</span>
                  ) : (
                    <>
                      {item.image ? <img src={item.image} alt="" width="48" height="48" loading="lazy" /> : <span>{item.name[0]}</span>}
                      <span className="review-source" aria-hidden="true">G</span>
                    </>
                  )}
                  <span className="review-credit">
                    <strong>{item.name}</strong>
                    <small>{item.credit}</small>
                  </span>
                  {preview && <span className="review-pending">To confirm</span>}
                </figcaption>
              </figure>
            );
          })}
        </div>
        {!split && arrows}
        <p className="review-status" role="status" aria-live={automatic ? "off" : "polite"}>{`Review ${index + 1} of ${count}: ${reviews[index].name}. ${reviews[index].credit}. ${reviews[index].quote}`}</p>
        <div className="review-directory" ref={rail} role="group" aria-label="Choose a client review">
          {reviews.map((item, i) => (
            <button key={item.name} type="button" aria-pressed={i === index} onClick={() => move(offsetOf(i))}>
              {item.name}
            </button>
          ))}
        </div>
        {preview && (
          <p className="review-note">Shared with each client's written consent. Their experience of our service; not an indication of returns.</p>
        )}
      </div>
    </section>
  );
}
export function Support() {
  return (
    <section className="expert-support" id="expert-support" aria-labelledby="expert-heading">
      <div className="support">
        <img loading="lazy" src={data.support.image} alt="" />
        <div className="support-intro">
          <SectionTitle id="expert-heading">Need help? Talk to an expert</SectionTitle>
          <p>Stay connected with us through WhatsApp</p>
        </div>
        <ul className="support-benefits">
          {["Instant Assistance", "Personalized Solutions", "Real-Time Query Resolution"].map(benefit => (
            <li key={benefit}><span aria-hidden="true">✓</span>{benefit}</li>
          ))}
        </ul>
        <div className="support-contact">
          <a href={data.support.links[0].url} target="_blank" rel="noopener noreferrer" aria-label="Quick Support on WhatsApp (opens in a new tab)">
            <Roll>{data.support.links[0].label}</Roll><span><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"></path></svg></span>
          </a>
          <p><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/></svg>No spam, just genuine support!</p>
        </div>
      </div>
    </section>
  );
}
function Links({ title, items }) {
  return (
    <div>
      <h3>{title}</h3>
      <ul>
        {items.map((a) => (
          <li key={a.url}>
            <a href={a.url}>{a.label}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}
export function Footer() {
  const groups = data.footer.groups;
  return (
    <footer>
      <div className="wrap">
        <div className="footer-brand">
          <a href="#" aria-label="Ckredence Wealth home">
            <img className="logo" src={data.logo} alt="Ckredence Wealth" />
          </a>
          <p>Transforming investments into lasting wealth.</p>
        </div>
        <div className="foot-grid">
          <Links title="Company" items={groups.company} />
          <Links title="Investor resources" items={groups.related} />
          <Links title="Policies & disclosures" items={groups.policies} />
          <Links title="Contact" items={groups.contact} />
        </div>
        <div className="offices">
          {data.footer.offices.map(([name, address]) => (
            <div key={name}>
              <h3>{name}</h3>
              <p>{address}</p>
            </div>
          ))}
        </div>
        <div className="reg">
          <div>
            {data.footer.entities.map(([name, id]) => (
              <p key={id}>
                <strong>{name}</strong> · {id}
              </p>
            ))}
          </div>
          <div>
            {data.footer.registrations.map(([label, v]) => (
              <p key={label}>
                {label} · {v}
              </p>
            ))}
          </div>
        </div>
        <div className="foot-bottom">
          <small>© 2026 Ckredence Wealth</small>
          <div>
            {groups.social.map((a) => (
              <a key={a.url} href={a.url}>
                {a.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
