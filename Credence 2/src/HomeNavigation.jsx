import { SectionTitle } from "./SectionTitle.jsx";
import { useRef, useState, useEffect } from "react";
import { Icon, Roll, contact, site } from "./ui.jsx";
import {
  paths as p,
  Link,
  latest,
  book,
  Newsletter,
  risk,
  descriptor,
} from "./homeLinks.jsx";
import data from "./content.json";

const nav = [
  [
    "Ways to invest",
    [
      [
        "Hand it over (PMS)",
        ["PMS overview", p.pms],
        ...data.strategies.map((s) => [s.label, s.link]),
      ],
      [
        "Get expert advice (RIA)",
        ["Investment advice overview", p.advice],
        ...["Vision 2047", "Next Wave Opportunity", "All Season"].map(
          (label) => [label, p.advice + "#investment-approaches"],
        ),
      ],
      [
        "Invest monthly · Trade yourself",
        ["Mutual funds & SIPs", p.funds],
        ["Equity · shares & trading", p.shares],
      ],
      [
        "Get started",
        ["Find your fit", "fit"],
        ["Compare routes", "#routes"],
        ["Get the app", "#clients"],
      ],
    ],
  ],
  [
    "NRI Desk",
    [
      [
        "Invest from abroad",
        ["NRI Desk overview", p.nri],
        ["Check your eligibility", "eligibility"],
        ["What you can invest in", p.nri],
        ["Tax for NRIs", p.nri + "#nri-taxation"],
        ["Documents & process", p.nri],
      ],
      [
        "Where you live",
        ...["Gulf", "UK & Europe", "US & Canada", "Other countries"].map(
          (label) => [label, "eligibility"],
        ),
      ],
      [
        "Get in touch",
        ["Talk to the NRI desk", p.nri + "#nri-mail"],
        ["Get the NRI letter", p.nri + "#nri-mail"],
      ],
    ],
  ],
  ["Performance & Fees", "#evidence"],
  ["How we invest", p.philosophy],
  [
    "Insights",
    [
      [
        "From the CIO",
        ["Monthly CIO letters", p.insights],
        ["Market Landscape", p.insights],
        ["Letters by strategy", p.insights],
      ],
      ["Learn", ["Articles & explainers", p.blogs], ["FAQs", "#questions"]],
      [
        "Events",
        ["Upcoming webinars", "events"],
        ["Webinar replays", "events"],
      ],
      [
        "Stay up to date",
        ["Latest letter", p.letter],
        ["Get the monthly CIO letter", "#talk-to-us"],
      ],
    ],
  ],
  [
    "About",
    [
      [
        "Company",
        ["Our story, team & CIO", "#people"],
        ["Careers", contact + "#careers"],
      ],
      [
        "Support",
        ["Safety & verification", "#safety"],
        ["Investor protection", "#protection"],
        ["Offices & contact", "#offices"],
      ],
      [
        "Ckredence Wealth",
        ["Since 1987, we've stayed.", "#since-1987"],
        ["Key facts, dated", "#trust"],
      ],
    ],
  ],
];

function Collection({ group }) {
  const [title, ...links] = group;
  return (
    <div>
      <strong>{title}</strong>
      {links.map(([name, to]) => (
        <Link key={name} to={to} className="ck-plain" arrow={false}>
          {name}
        </Link>
      ))}
    </div>
  );
}

export function Navigation() {
  const [menu, setMenu] = useState("");
  const [mobile, setMobile] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const root = useRef(null);
  const toggle = useRef(null);
  const trigger = useRef(null);
  function close() {
    setMenu("");
    setMobile(false);
  }
  useEffect(() => {
    let last = window.scrollY;
    function scroll() {
      const y = window.scrollY;
      setScrolled(y > 140);
      if (Math.abs(last - y) > 6 || y <= 10) {
        setHidden(y > 130 && last < y);
        last = y;
      }
    }
    function outside(e) {
      if (!root.current.contains(e.target)) close();
    }
    scroll();
    document.addEventListener("pointerdown", outside);
    window.addEventListener("scroll", scroll, { passive: true });
    return () => {
      document.removeEventListener("pointerdown", outside);
      window.removeEventListener("scroll", scroll);
    };
  }, []);
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header
        className={"ck-nav" + (hidden && !mobile && !menu ? " ck-hide" : "")}
        ref={root}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) close();
        }}
        onKeyDown={(e) => {
          if (e.key !== "Escape") return;
          if (menu) {
            setMenu("");
            trigger.current?.focus();
          } else if (mobile) {
            close();
            toggle.current.focus();
          }
        }}
        onClick={(e) => {
          if (e.target.closest("a, [aria-haspopup=dialog]")) close();
        }}
      >
        <div className="ck-utility">
          <div className="wrap">
            <Link to="verify" className="ck-alert">
              <Icon name="shield" size={15} />
              <span>Investor alert · </span>Verify official channels before you
              pay
            </Link>
            <a href={p.phone}>Call 0261-6946656</a>
            <a href="#offices">Offices</a>
            <a href={p.letter}>What's new · {latest} ↗</a>
          </div>
        </div>
        <div
          className="ck-nav-row"
          onMouseLeave={() => {
            if (!mobile) setMenu("");
          }}
        >
          <a href="#top" className="ck-brand">
            <img src={data.logo} alt="Ckredence Wealth" />
          </a>
          <nav
            aria-label="Main navigation"
            id="ck-menu"
            className={mobile ? "ck-open" : ""}
          >
            {nav.map(([label, groups], i) =>
              typeof groups === "string" ? (
                <a key={label} href={groups} onMouseEnter={() => setMenu("")}>
                  {label}
                </a>
              ) : (
                <div key={label}>
                  <button
                    aria-expanded={menu === label}
                    aria-controls={"nav-" + i}
                    onPointerEnter={(e) => {
                      if (e.pointerType === "mouse" && !mobile) {
                        trigger.current = e.currentTarget;
                        setMenu(label);
                      }
                    }}
                    onClick={(e) => {
                      trigger.current = e.currentTarget;
                      setMenu(
                        menu === label &&
                          (mobile ||
                            !e.detail ||
                            !matchMedia("(hover:hover)").matches)
                          ? ""
                          : label,
                      );
                    }}
                  >
                    {label}
                  </button>
                  <div
                    className="ck-dropdown"
                    hidden={menu !== label}
                    id={"nav-" + i}
                  >
                    {groups.map((group) => (
                      <Collection key={group[0]} group={group} />
                    ))}
                  </div>
                </div>
              ),
            )}
            <a className="ck-login" href={p.login} aria-label="Client login">
              Log in
            </a>
            <a className="ck-mobile" href={p.phone}>
              Call 0261-6946656
            </a>
            <a className="ck-mobile" href="#offices">
              Offices
            </a>
          </nav>
          <Link to="booking" className="action">
            <span><Roll>{book}</Roll></span>
            <span className="ck-mobile"><Roll>Book a call</Roll></span>
          </Link>
          <button
            ref={toggle}
            className="ck-mobile ck-toggle"
            aria-label="Menu"
            aria-controls="ck-menu"
            aria-expanded={mobile}
            onClick={() => {
              setMenu("");
              setMobile(!mobile);
            }}
          >
            <Icon name={mobile ? "close" : "menu"} size={24} />
          </button>
        </div>
      </header>
      {scrolled && hidden && !mobile && (
        <Link to="booking" className="action ck-float">
          Book a call
        </Link>
      )}
    </>
  );
}

const groups = data.footer.groups;
const documents = [
  ...groups.policies,
  ...groups.related.filter((item) => item.label.includes("Circular")),
  { label: "PMS disclosure document", url: p.disclosure },
  { label: "RIA details", url: p.advice },
  { label: "Direct PMS onboarding", url: site + "/direct-pms-onboarding" },
  {
    label: "Annual Return 31-03-2025",
    url: site + "/media/annual-return-31-03-2025.pdf",
  },
  {
    label: "Stewardship Policy (AIF)",
    url: site + "/media/stewardship-policy-aif.pdf",
  },
  {
    label: "Investor Charter (AIF)",
    url: site + "/media/investor-charter-aif.pdf",
  },
  { label: "Request forms", url: contact },
];
const columns = [
  [
    "Ways to invest",
    ["PMS · from ₹50 lakh", p.pms],
    ["Investment advice", p.advice],
    ["Mutual funds & SIPs", p.funds],
    ["Equity", p.shares],
    ["NRI Desk", "#nri"],
    ["Find your fit", "fit"],
  ],
  [
    "Company",
    ["About, story & team", p.team],
    ["How we invest", p.philosophy],
    ["Performance & Fees", "#evidence"],
    ["Insights", "#insights"],
    ["Careers", contact + "#careers"],
  ],
  [
    "Support",
    ["Investor protection", "#protection"],
    ["Investor charters (PMS · RIA)", "#protection"],
    ["Complaints & grievance redressal", site + "/complaint-dashboard"],
    ["UPI disclosures", "verify"],
    ["Verify official channels", "verify"],
  ],
  [
    "Related links",
    ...groups.related
      .filter((item) => !item.label.includes("Circular"))
      .map((item) => [item.label, item.url]),
  ],
  [
    "Contact us",
    ...groups.contact.map((item) => [item.label, item.url]),
    ["Offices & contact", contact],
  ],
];

function FooterOffices() {
  return (
    <>
      {data.footer.offices.map(([office, address]) => (
        <div key={office}>
          <strong>{office}</strong>
          <p>{address}</p>
          <Link
            to={
              "https://www.google.com/maps/search/?api=1&query=" +
              encodeURIComponent("Ckredence Wealth " + address)
            }
          >
            Map and hours
          </Link>
        </div>
      ))}
    </>
  );
}

function FooterDocuments() {
  return (
    <>
      {documents.map((item) => (
        <Link key={item.url} to={item.url}>
          {item.label}
        </Link>
      ))}
    </>
  );
}

function FooterRegistrations() {
  return (
    <>
      <div>
        <strong>Ckredence Wealth Management Pvt Ltd</strong>
        <p>
          CIN U67120GJ2001PTC039294
          <br />
          SEBI Portfolio Manager · INP000007164
          <br />
          SEBI Investment Adviser · INA000020846
          <br />
          Principal Officer · Mohit Patel
        </p>
        <Link to={p.sebi}>Verify</Link>
      </div>
      <div>
        <strong>Ckredence Investment Services Pvt Ltd</strong>
        <p>
          CIN U67120GJ2005PTC045572
          <br />
          AMFI-registered Mutual Fund Distributor · ARN-52902
          <br />
          Initial registration 20 Sep 2007 · valid to 19 Sep 2027
        </p>
        <Link to={p.amfi}>Verify</Link>
      </div>
      <div>
        <strong>Ckredence Financial Services</strong>
        <p>
          Reg. GUJ/SRT/(17)–40682
          <br />
          Authorised Person AP0106360135292
        </p>
        <Link to="https://www.bseindia.com/">Verify</Link>
      </div>
    </>
  );
}

function FooterRisk() {
  return (
    <p>
      {risk} Registration granted by SEBI and certification from NISM in no
      way guarantee performance of the intermediary or provide any assurance
      of returns to investors.
    </p>
  );
}

const compactColumns = [
  ["Invest", ["PMS", p.pms], ["Investment advice", p.advice],
    ["Mutual funds", p.funds], ["Equity", p.shares], ["NRI Desk", "#nri"]],
  ["Company", ["About us", p.team], ["How we invest", p.philosophy],
    ["Performance & fees", "#evidence"], ["Insights", "#insights"], ["Book a call", "booking"]],
  ["Support", ["Contact us", contact], ["Offices", "#offices"],
    ["Registrations", "#registrations"], ["Investor protection", "#protection"],
    ["Complaints", site + "/complaint-dashboard"]],
  ["Social", ...groups.social.map(({ label, url }) => [
    ({ linkedin: "LinkedIn", Youtube: "YouTube", "X (Twitter)": "X" })[label] ?? label, url,
  ])],
];

function FooterDetail({ id, title, children }) {
  return (
    <section className="ck-footer-detail" id={id} aria-label={title} tabIndex={-1}>
      <header>
        <h3>{title}</h3>
        <a href="#footer" aria-label={`Close ${title}`}><Icon name="close" /></a>
      </header>
      {children}
    </section>
  );
}

export function CompactFooter() {
  return (
    <footer className="ck-compact-footer">
      <div className="wrap">
        <div className="ck-footer-index">
          <div>
            <h3>Get the monthly CIO letter</h3>
            <Newsletter compact />
          </div>
          {compactColumns.map((group) => <Collection key={group[0]} group={group} />)}
        </div>
        <FooterDetail id="offices" title="Offices">
          <div className="ck-three"><FooterOffices /></div>
        </FooterDetail>
        <FooterDetail id="registrations" title="Registrations">
          <div className="ck-three"><FooterRegistrations /></div>
          <FooterRisk />
        </FooterDetail>
        <FooterDetail id="protection" title="Investor protection, charters & disclosures">
          <div className="ck-footer-resources"><FooterDocuments /></div>
          <FooterRisk />
        </FooterDetail>
        <div className="ck-footer-signature">
          <a className="ck-footer-logo" href="#top">
            <img src={data.logo} alt="Ckredence Wealth" width="384" height="71" />
          </a>
          <nav aria-label="Legal">
            <span>© 2026 Ckredence Wealth</span>
            <Link to="terms" className="ck-plain" arrow={false}>Terms &amp; risk</Link>
            <a href={groups.policies.find((item) => item.label === "Privacy Policy").url}>Privacy</a>
            <a href={site + "/cookies-policy"}>Cookies</a>
            <Link to="accessibility" className="ck-plain" arrow={false}>Accessibility</Link>
          </nav>
        </div>
      </div>
      <div className="ck-footer-watermark" aria-hidden="true">Ckredence Wealth</div>
    </footer>
  );
}

export function HouseFooter() {
  return (
    <footer className="ck-footer">
      <div className="wrap">
        <div className="ck-between">
          <div>
            <img src={data.logo} width="180" alt="Ckredence Wealth" />
            <SectionTitle as="h3">We grow it, and stay to prove it.</SectionTitle>
            <p>{descriptor}</p>
          </div>
          <Newsletter />
          <Link to="booking" className="action">
            {book}
          </Link>
        </div>
        <div className="ck-columns">
          {columns.map((col) => (
            <Collection key={col[0]} group={col} />
          ))}
        </div>
        <div className="ck-three" id="offices">
          <FooterOffices />
        </div>
        <details id="protection" className="ck-docs">
          <summary>
            Investor protection, charters &amp; disclosures <Icon name="plus" />
          </summary>
          <div>
            <FooterDocuments />
          </div>
        </details>
        <SectionTitle as="h3">More info · registrations</SectionTitle>
        <div className="ck-three" id="registrations">
          <FooterRegistrations />
        </div>
        <FooterRisk />
        <div className="ck-legal">
          <span>© 2026 Ckredence Wealth</span>
          <Link
            to={groups.policies.find((i) => i.label === "Privacy Policy").url}
          >
            Privacy
          </Link>
          <Link to={site + "/cookies-policy"}>Cookies</Link>
          <Link to="terms">Terms &amp; disclaimers</Link>
          <Link to="accessibility">Accessibility statement</Link>
          {groups.social.map((item) => (
            <a key={item.url} href={item.url}>
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
