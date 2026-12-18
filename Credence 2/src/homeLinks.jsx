import { createContext, useContext, useState, useRef, useEffect } from "react";
import { Icon, Roll, site, contact } from "./ui.jsx";
import content from "./content.json";

export const paths = {
  pms: site + "/pms",
  advice: site + "/ria",
  funds: site + "/mutual-funds",
  shares: site + "/equity",
  nri: site + "/nri-desk",
  team: site + "/about-us",
  login: site + "/login-portal",
  insights: site + "/insights",
  blogs: site + "/our-resources",
  letter: site + "/insights/desk-of-fund-manager-february-25",
  disclosure: site + "/media/pms-disclosure-document-2026-10-20.pdf",
  philosophy: site + "/pms#investment-philosophy",
  reviews:
    "https://www.google.com/maps/search/?api=1&query=Ckredence+Wealth+Surat",
  sebi: "https://www.sebi.gov.in/intermediaries.html",
  amfi: "https://www.amfiindia.com/locate-distributor",
  phone: "tel:+912616946656",
};
export const risk =
  "Investments in securities markets are subject to market risks. Read all related documents carefully before investing.";
export const descriptor = "A wealth house · since 1987";
export const book = "Book an introductory call";
export const latest = "CIO letter · 28 Feb 2025";
const previewTitles = {
  fit: "Find your fit",
  eligibility: "Check NRI eligibility",
  booking: book,
  events: "Webinars",
  terms: "Terms & disclaimers",
  accessibility: "Accessibility statement",
  fees: "Fees",
  advisoryFees: "Investment advice fees",
  fundFees: "Mutual fund costs",
  verify: "Verify official channels",
};
const PreviewContext = createContext(null);

export function Link({
  to,
  children,
  className = "ck-link",
  arrow = true,
  ...props
}) {
  const open = useContext(PreviewContext);
  const label = (
    <>
      {arrow && typeof children === "string" ? <Roll>{children}</Roll> : children}
      {arrow && (
        <Icon name={to.startsWith("#") ? "arrow" : "external"} size={16} />
      )}
    </>
  );
  return Object.hasOwn(previewTitles, to) ? (
    <button
      type="button"
      aria-haspopup="dialog"
      className={className}
      onClick={() => open(to)}
      {...props}
    >
      {label}
    </button>
  ) : (
    <a className={className} href={to} {...props}>
      {label}
    </a>
  );
}

export function Newsletter({ compact = false }) {
  const [done, setDone] = useState(false);
  return (
    <form
      className={compact ? "ck-letter-line" : "ck-news"}
      onSubmit={(e) => {
        e.preventDefault();
        e.currentTarget.reset();
        setDone(true);
      }}
    >
      <div>
        <input
          aria-label="Email address"
          type="email"
          placeholder="Email address"
          required
          autoComplete="email"
          onChange={() => setDone(false)}
        />
        <button aria-label={compact ? "Get the monthly CIO letter" : undefined}>
          {compact ? <Icon name="external" size={22} /> : (
            <><Roll>Get the monthly CIO letter</Roll> <Icon name="arrow" size={16} /></>
          )}
        </button>
      </div>
      <small role="status">
        {done
          ? "Email format confirmed. Preview only, no subscription created."
          : "Preview only · No email address will be sent or saved."}
      </small>
    </form>
  );
}

function Fit() {
  const [result, setResult] = useState(null);
  const choices = [
    ["Where do you live?", "In India", "Outside India"],
    [
      "How involved do you want to be?",
      "Have my portfolio managed",
      "Get advice and decide",
      "Invest regularly",
      "Trade on my own",
    ],
    [
      "How much are you looking to invest?",
      "Less than ₹50 lakh",
      "₹50 lakh or more",
      "Still deciding",
    ],
  ];
  const destinations = [
    ["Explore portfolio management", paths.pms],
    ["Explore investment advice", paths.advice],
    ["Explore mutual funds", paths.funds],
    ["Explore shares and trading", paths.shares],
  ];
  function compare(e) {
    e.preventDefault();
    const [location, goal, amount] = new FormData(e.currentTarget).values();
    if (location === "1") setResult(["Start at the NRI desk", "#nri"]);
    else if (goal === "0" && amount !== "1")
      setResult(["Compare all routes · PMS starts at ₹50 lakh", "#routes"]);
    else setResult(destinations[goal]);
  }
  return (
    <form onSubmit={compare} onChange={() => setResult(null)}>
      {choices.map(([question, ...options], index) => (
        <label key={question}>
          {question}
          <select required name={String(index)} defaultValue="">
            <option disabled value="">
              Select one
            </option>
            {options.map((option, i) => (
              <option key={option} value={i}>
                {option}
              </option>
            ))}
          </select>
        </label>
      ))}
      <button className="action"><Roll>See where to start</Roll></button>
      <p role="status">{result && <Link to={result[1]}>{result[0]}</Link>}</p>
    </form>
  );
}

function Eligibility() {
  const [country, setCountry] = useState("");
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setCountry(e.currentTarget.country.value.trim());
      }}
    >
      <label>
        Country of residence
        <input
          required
          pattern=".*\S.*"
          name="country"
          autoComplete="country-name"
          onChange={() => setCountry("")}
        />
      </label>
      <button className="action"><Roll>Check next steps</Roll></button>
      <p role="status">
        {country && (
          <>
            Eligibility for {country} requires confirmation from the NRI desk.{" "}
            <Link to={paths.nri + "#nri-mail"}>Ask the desk</Link>
          </>
        )}
      </p>
    </form>
  );
}

function Booking() {
  const [done, setDone] = useState(false);
  return (
    <>
      {done ? (
        <p role="status">Preview complete. No appointment was made.</p>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setDone(true);
          }}
        >
          <label>
            Name
            <input required autoComplete="name" />
          </label>
          <label>
            Email
            <input required type="email" autoComplete="email" />
          </label>
          <label>
            Phone
            <input type="tel" required autoComplete="tel" />
          </label>
          <label>
            What would you like to discuss?
            <input required />
          </label>
          <label>
            Preferred time (IST)
            <input
              type="datetime-local"
              required
              min={new Date()
                .toLocaleString("sv-SE", { timeZone: "Asia/Kolkata" })
                .slice(0, 16)
                .replace(" ", "T")}
            />
          </label>
          <button className="action"><Roll>Preview request</Roll></button>
        </form>
      )}
      <Link to={contact}>Contact the team to book</Link>
    </>
  );
}

export function PreviewProvider({ children }) {
  const [kind, setKind] = useState(null);
  const dialog = useRef(null);
  useEffect(() => {
    if (kind) dialog.current.showModal();
  }, [kind]);
  return (
    <PreviewContext.Provider value={setKind}>
      {children}
      <dialog
        ref={dialog}
        className="ck-dialog"
        aria-labelledby="ck-modal-title"
        onClose={() => setKind(null)}
        onClick={(e) => {
          if (e.target === dialog.current || e.target.closest("a"))
            dialog.current.close();
        }}
      >
        <div>
          <button
            aria-label="Close"
            className="ck-close"
            onClick={() => dialog.current.close()}
          >
            <Icon name="close" />
          </button>
          <h2 id="ck-modal-title">{previewTitles[kind]}</h2>
          {["booking", "fit", "eligibility"].includes(kind) && (
            <p>
              Local preview only. No details are sent or saved.{" "}
              {kind === "fit" &&
                "Explore routes without a personal recommendation."}
            </p>
          )}
          {kind === "fit" && <Fit />}
          {kind === "eligibility" && <Eligibility />}
          {kind === "booking" && <Booking />}
          {kind === "events" && (
            <>
              <p>
                Webinar listings are pending. Explore the published resources.
              </p>
              <Link to={paths.insights}>All insights</Link>
            </>
          )}
          {kind === "fees" && (
            <>
              <p>
                See the published disclosures or ask the team for the applicable
                fees and a worked example for ₹50 lakh.
              </p>
              <Link to={paths.disclosure}>PMS disclosure document</Link>
              <Link to={contact}>Request a fee breakdown</Link>
            </>
          )}
          {(kind === "advisoryFees" || kind === "fundFees") && (
            <>
              <p>Contact Ckredence Wealth for the current charges for this service.</p>
              <Link to={kind === "advisoryFees" ? paths.advice : paths.funds}>
                {kind === "advisoryFees" ? "Investment advice" : "Mutual funds"}
              </Link>
              <Link to={contact}>Request a fee breakdown</Link>
            </>
          )}
          {kind === "verify" && (
            <>
              <p>
                Confirm account details directly with Ckredence Wealth before
                making a payment.
              </p>
              {content.footer.groups.policies
                .filter((item) => item.label.includes("UPI"))
                .map((item) => (
                  <Link key={item.url} to={item.url}>
                    {item.label}
                  </Link>
                ))}
              <Link to={paths.phone}>Call 0261-6946656</Link>
              <Link to={contact}>Official contact details</Link>
            </>
          )}
          {kind === "terms" && (
            <>
              <p>{risk}</p>
              <Link to={paths.disclosure}>PMS disclosure document</Link>
              <Link to={contact}>Request full terms</Link>
            </>
          )}
          {kind === "accessibility" && (
            <>
              <p>
                This preview supports keyboard navigation and reduced motion.
                The full statement is pending.
              </p>
              <Link to={contact}>Report an accessibility issue</Link>
            </>
          )}
        </div>
      </dialog>
    </PreviewContext.Provider>
  );
}
