import { useState, useEffect, useRef, Fragment, type ReactNode } from "react";
import { motion, useInView, animate, useReducedMotion } from "framer-motion";

/** Scroll-triggered reveals: play once when section enters view */
const SCROLL_VIEW = { once: true, amount: 0.35 } as const;
const SCROLL_VIEW_HERO = { once: true, amount: 0.55 } as const;
import "./SparkAISalesPage.css";

const STEPS = ["Lead", "Enrich", "Outreach", "Qualify", "Book"] as const;

/** Hero product preview — swap for your screenshot (e.g. `public/hero-preview.png`). */
const HERO_PREVIEW_MOCK = "/hero-preview-mock.svg";

function StatRangeCounter({
  minTarget,
  maxTarget,
  active,
}: {
  minTarget: number;
  maxTarget: number;
  active: boolean;
}) {
  const [minV, setMinV] = useState(0);
  const [maxV, setMaxV] = useState(0);
  const reduceMotion = useReducedMotion();
  useEffect(() => {
    if (!active) return;
    if (reduceMotion) {
      setMinV(minTarget);
      setMaxV(maxTarget);
      return;
    }
    const ctrlMin = animate(0, minTarget, {
      duration: 1.35,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setMinV(Math.round(v)),
    });
    const ctrlMax = animate(0, maxTarget, {
      duration: 1.45,
      ease: [0.22, 1, 0.36, 1],
      delay: 0.14,
      onUpdate: (v) => setMaxV(Math.round(v)),
    });
    return () => {
      ctrlMin.stop();
      ctrlMax.stop();
    };
  }, [active, minTarget, maxTarget, reduceMotion]);
  return (
    <span className="problem-stats-value">
      {minV}–{maxV}
    </span>
  );
}

function StatPercentCounter({ active }: { active: boolean }) {
  const [v, setV] = useState(0);
  const reduceMotion = useReducedMotion();
  useEffect(() => {
    if (!active) return;
    if (reduceMotion) {
      setV(100);
      return;
    }
    const ctrl = animate(0, 100, {
      duration: 1.65,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (x) => setV(Math.round(x)),
    });
    return () => ctrl.stop();
  }, [active, reduceMotion]);
  return <span className="problem-stats-value">{v}%</span>;
}

const problemStatCards: {
  key: string;
  min?: number;
  max?: number;
  percent?: boolean;
  label: string;
  icon: ReactNode;
}[] = [
  {
    key: "leads",
    min: 20,
    max: 50,
    label: "Qualified leads per month (typical range)",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" strokeLinecap="round" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    key: "calls",
    min: 10,
    max: 30,
    label: "Sales conversations booked automatically",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
        <path
          d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 10.91a16 16 0 006 6l2.27-2.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    key: "impl",
    percent: true,
    label: "Implementation and handover included",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" strokeLinejoin="round" />
        <path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

const features: { value: string; title: string; text: string; icon: ReactNode }[] = [
  {
    value: "$3,000+",
    title: "AI lead engine",
    text: "ICP definition, list building, and enrichment with verified contact data.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
        <path d="M4 5h16l-6 7v8l-4 2v-10L4 5z" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    value: "$2,500+",
    title: "AI outreach engine",
    text: "Sequences across email and LinkedIn tuned for primary inbox placement.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
        <path
          d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    value: "$1,500+",
    title: "AI qualification engine",
    text: "Scoring and routing so sales only sees ready-to-talk opportunities.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="4" />
        <path d="M12 3v3M12 18v3M3 12h3M18 12h3" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    value: "$2,000+",
    title: "AI appointment setter",
    text: "Automated follow-up and scheduling that respects brand voice and compliance.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
        <rect x="3.5" y="5" width="17" height="16" rx="2" />
        <path d="M3.5 9.5h17M8 5V3.5M16 5V3.5" strokeLinecap="round" />
        <path d="M12 13v3M9.5 15.5h5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    value: "$2,500+",
    title: "AI sales assistant",
    text: "Objection handling patterns and talk tracks your team can deploy at scale.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
        <path
          d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5L21 3v8.5z"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

const testimonials = [
  {
    quote:
      "Spark replaced an entire SDR function for us—38 qualified conversations in the first month.",
    name: "Rashed Al-Farsi",
    role: "CEO, Apex Consulting",
    initials: "RA",
  },
  {
    quote: "Pipeline became forecastable. We moved from three calls a week to twelve.",
    name: "Lena Müller",
    role: "Founder, Gradient Labs",
    initials: "LM",
  },
  {
    quote: "Clear ROI within three weeks. The system is visible in our CRM every day.",
    name: "Dev Kapur",
    role: "Managing Director, Kova Group",
    initials: "DK",
  },
];

const bonuses = [
  "ICP + offer strategy workshop",
  "Done-for-you outreach scripts",
  "High-converting funnel templates",
  "Founder content system",
];

const logoNames = ["ACME Corp", "Zenith", "Luminar", "Apex Group", "Kairos"] as const;

const STEP_STAGGER_SEC = 0.22;

export default function SparkAISalesPage() {
  const solutionRef = useRef<HTMLElement>(null);
  const statsSectionRef = useRef<HTMLElement>(null);
  const statsInView = useInView(statsSectionRef, { once: true, amount: 0.32 });
  const solutionInView = useInView(solutionRef, {
    once: true,
    amount: 0.28,
    margin: "0px 0px -10% 0px",
  });
  const reduceMotion = useReducedMotion();
  const [stepDelay, setStepDelay] = useState(STEP_STAGGER_SEC);

  useEffect(() => {
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) setStepDelay(0);
  }, []);

  const fadeUp = (delay = 0) =>
    ({
      initial: reduceMotion ? false : { opacity: 0, y: 18 },
      whileInView: { opacity: 1, y: 0 },
      viewport: SCROLL_VIEW,
      transition: {
        duration: reduceMotion ? 0 : 0.48,
        delay: reduceMotion ? 0 : delay,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    }) as const;

  const fadeUpHero = (delay = 0) =>
    ({
      initial: reduceMotion ? false : { opacity: 0, y: 16 },
      whileInView: { opacity: 1, y: 0 },
      viewport: SCROLL_VIEW_HERO,
      transition: {
        duration: reduceMotion ? 0 : 0.5,
        delay: reduceMotion ? 0 : delay,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    }) as const;

  return (
    <div className="spark-page">
      <a href="#main-content" className="sr-only">
        Skip to content
      </a>

      <nav aria-label="Primary">
        <a className="nav-brand font-display" href="/">
          <span className="nav-mark" aria-hidden />
          Spark<span className="nav-accent">AI</span>
        </a>
        <button type="button" className="nav-cta">
          Book strategy call
        </button>
      </nav>

      <main id="main-content">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-grid" aria-hidden />
          <div className="hero-gradient" aria-hidden />
          <div className="hero-inner">
            <motion.div className="hero-eyebrow" {...fadeUpHero(0)}>
              <span
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  background: "#a5b4fc",
                  display: "inline-block",
                  flexShrink: 0,
                }}
                aria-hidden
              />
              AI-powered sales automation
            </motion.div>
            <motion.h1 id="hero-title" className="hero-title" {...fadeUpHero(0.06)}>
              Build a predictable sales pipeline with AI —{" "}
              <span className="heading-accent">in 30 days</span>
            </motion.h1>
            <motion.p className="hero-sub" {...fadeUpHero(0.12)}>
              We implement an automated outbound and booking system that targets your ICP, runs
              multi-channel outreach, and fills your calendar—without expanding headcount.
            </motion.p>

            <motion.div className="hero-mock-media hero-mock-media--paused" {...fadeUpHero(0.18)}>
              <div className="hero-mock-frame">
                <img
                  src={HERO_PREVIEW_MOCK}
                  alt=""
                  width={1200}
                  height={675}
                  decoding="async"
                  loading="eager"
                />
                <div className="hero-mock-dim" aria-hidden />
                <div className="hero-mock-play-ring" aria-hidden>
                  <span className="hero-mock-play">
                    <svg viewBox="0 0 28 28" fill="none" aria-hidden>
                      <path
                        d="M10 7.5l12.5 6.5L10 20.5V7.5z"
                        fill="currentColor"
                      />
                    </svg>
                  </span>
                </div>
                <div className="hero-mock-chrome" aria-hidden>
                  <div className="hero-mock-times">
                    <span>0:47</span>
                    <span className="hero-mock-times-sep">/</span>
                    <span>2:08</span>
                  </div>
                  <div className="hero-mock-bar">
                    <div className="hero-mock-bar-fill" />
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div className="hero-below-video" {...fadeUpHero(0.24)}>
              <div className="hero-pills" role="list">
                <span className="hero-pill" role="listitem">
                  <strong>20–50</strong> qualified leads / month
                </span>
                <span className="hero-pill" role="listitem">
                  <strong>10–30</strong> booked sales calls
                </span>
                <span className="hero-pill" role="listitem">
                  <strong>100%</strong> done-for-you implementation
                </span>
              </div>
              <div>
                <button type="button" className="btn-primary">
                  Book your growth audit
                </button>
                <p className="btn-note">No obligation · 15-minute working session</p>
              </div>
            </motion.div>
          </div>
        </section>

        <div className="logos-section">
          <div className="logos-inner">
            <motion.p className="logos-label" {...fadeUp(0)}>
              Used by founders and teams in UAE, KSA, and globally
            </motion.p>
            <div className="logos-bar">
              <motion.ul
                className="logos-row"
                role="list"
                initial={reduceMotion ? "show" : "hidden"}
                whileInView="show"
                viewport={SCROLL_VIEW}
                variants={{
                  hidden: {},
                  show: {
                    transition: {
                      staggerChildren: reduceMotion ? 0 : 0.14,
                      delayChildren: reduceMotion ? 0 : 0.05,
                    },
                  },
                }}
              >
                {logoNames.map((name) => (
                  <motion.li
                    key={name}
                    className="logo-item"
                    variants={{
                      hidden: {
                        opacity: reduceMotion ? 1 : 0,
                        y: reduceMotion ? 0 : 14,
                      },
                      show: {
                        opacity: 1,
                        y: 0,
                        transition: {
                          duration: reduceMotion ? 0 : 0.42,
                          ease: [0.22, 1, 0.36, 1],
                        },
                      },
                    }}
                  >
                    <span className="logo-item-text">{name}</span>
                  </motion.li>
                ))}
              </motion.ul>
            </div>
          </div>
        </div>

        <section ref={statsSectionRef} className="problem-stats-section" aria-labelledby="problem-stats-title">
          <div className="problem-stats-bg" aria-hidden />
          <div className="section-inner problem-stats-inner">
            <motion.p className="eyebrow problem-stats-eyebrow" {...fadeUp(0)}>
              The problem
            </motion.p>
            <motion.h2
              id="problem-stats-title"
              className="problem-stats-heading"
              {...fadeUp(0.06)}
            >
              Pipeline shouldn&apos;t depend on{" "}
              <span className="heading-accent">guesswork.</span>
            </motion.h2>
            <motion.p className="problem-stats-lead" {...fadeUp(0.12)}>
              Most B2B teams hit the same constraints: cost of coverage, slow cycles, and weak
              signals from the market.
            </motion.p>
            <div className="problem-stats-grid">
              {problemStatCards.map((card, i) => (
                <motion.article
                  key={card.key}
                  className="problem-stats-card"
                  initial={
                    reduceMotion
                      ? false
                      : { opacity: 0, y: 44, scale: 0.96 }
                  }
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={SCROLL_VIEW}
                  transition={{
                    duration: 0.6,
                    delay: 0.08 + i * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={
                    reduceMotion ? undefined : { y: -6, transition: { duration: 0.25 } }
                  }
                >
                  <div className="problem-stats-card-glow" aria-hidden />
                  <div className="problem-stats-icon-ring">{card.icon}</div>
                  <div className="problem-stats-metric" aria-live="polite">
                    {card.percent ? (
                      <StatPercentCounter active={statsInView} />
                    ) : (
                      <StatRangeCounter
                        minTarget={card.min!}
                        maxTarget={card.max!}
                        active={statsInView}
                      />
                    )}
                  </div>
                  <p className="problem-stats-label">{card.label}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section
          ref={solutionRef}
          className="solution-section"
          aria-labelledby="solution-title"
        >
          <div className="section-inner text-center" style={{ maxWidth: 880, margin: "0 auto" }}>
            <motion.p className="eyebrow" {...fadeUp(0)}>
              The solution
            </motion.p>
            <motion.h2 id="solution-title" className="section-title" {...fadeUp(0.06)}>
              Spark AI Sales{" "}
              <span className="heading-accent">Machine™</span>
            </motion.h2>
            <motion.p className="section-sub" style={{ margin: "0 auto" }} {...fadeUp(0.12)}>
              One integrated workflow from target account to booked meeting—automated, measured, and
              tuned to your offer.
            </motion.p>
            <div className="steps-row">
              {STEPS.map((label, i) => (
                <Fragment key={label}>
                  <div
                    className={`step${solutionInView ? " step--in" : ""}`}
                    style={
                      solutionInView
                        ? { animationDelay: `${i * stepDelay}s` }
                        : undefined
                    }
                  >
                    <div className="step-num">{i + 1}</div>
                    <div className="step-label">{label}</div>
                  </div>
                  {i < STEPS.length - 1 ? (
                    <div
                      className={`step-connector${solutionInView ? " step-connector--in" : ""}`}
                      style={
                        solutionInView
                          ? { animationDelay: `${i * stepDelay + stepDelay * 0.55}s` }
                          : undefined
                      }
                      aria-hidden
                    />
                  ) : null}
                </Fragment>
              ))}
            </div>
          </div>
        </section>

        <div className="metrics-section" role="region" aria-label="Target outcomes">
          <div className="metrics-grid">
            {(
              [
                ["20–50", "Qualified leads per month (typical range)"],
                ["10–30", "Sales conversations booked automatically"],
                ["100%", "Implementation and handover included"],
              ] as const
            ).map(([num, lab], i) => (
              <motion.div
                key={lab}
                className="metric-cell"
                initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={SCROLL_VIEW}
                transition={{
                  duration: reduceMotion ? 0 : 0.45,
                  delay: reduceMotion ? 0 : i * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <div className="metric-num">{num}</div>
                <div className="metric-label">{lab}</div>
              </motion.div>
            ))}
          </div>
        </div>

        <section className="features-section" aria-labelledby="features-title">
          <div className="features-bg" aria-hidden />
          <div className="features-noise" aria-hidden />
          <div className="section-inner features-inner">
            <header className="features-header">
              <motion.p className="eyebrow features-eyebrow" {...fadeUp(0)}>
                What you get
              </motion.p>
              <motion.h2 id="features-title" className="features-title" {...fadeUp(0.06)}>
                Everything inside{" "}
                <span className="heading-accent">the machine</span>
              </motion.h2>
              <motion.p className="features-lead" {...fadeUp(0.12)}>
                Modules ship as one system—shared data, one playbook, no orphaned tools.
              </motion.p>
            </header>
            <div className="features-grid">
              {features.map((f, i) => (
                <motion.article
                  key={f.title}
                  className="feature-card"
                  initial={reduceMotion ? false : { opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={SCROLL_VIEW}
                  transition={{
                    duration: reduceMotion ? 0 : 0.5,
                    delay: reduceMotion ? 0 : 0.06 + i * 0.07,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <div className="feature-card-shine" aria-hidden />
                  <div className="feature-card-top">
                    <div className="feature-icon-wrap">{f.icon}</div>
                    <span className="feature-value">
                      <span className="feature-value-label">Est.</span> {f.value}
                    </span>
                  </div>
                  <h3 className="feature-title">{f.title}</h3>
                  <p className="feature-text">{f.text}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section className="bonuses-section" aria-labelledby="bonuses-title">
          <div className="features-bg" aria-hidden />
          <div className="features-noise" aria-hidden />
          <div className="section-inner bonuses-section-inner">
            <div className="bonus-inner">
              <div className="bonus-accent" aria-hidden />
              <div className="bonus-inner-head">
                <motion.p className="eyebrow" {...fadeUp(0)}>
                  Included with onboarding
                </motion.p>
                <motion.h2 id="bonuses-title" className="section-title" {...fadeUp(0.06)}>
                  Bonuses bundled with your{" "}
                  <span className="heading-accent">build</span>
                </motion.h2>
              </div>
              <motion.ul
                className="bonus-list bonus-list--grid"
                initial={reduceMotion ? false : "hidden"}
                whileInView="show"
                viewport={SCROLL_VIEW}
                variants={{
                  hidden: {},
                  show: {
                    transition: {
                      staggerChildren: reduceMotion ? 0 : 0.06,
                      delayChildren: reduceMotion ? 0 : 0.12,
                    },
                  },
                }}
              >
                {bonuses.map((b) => (
                  <motion.li
                    key={b}
                    variants={{
                      hidden: { opacity: reduceMotion ? 1 : 0, x: reduceMotion ? 0 : -8 },
                      show: {
                        opacity: 1,
                        x: 0,
                        transition: { duration: reduceMotion ? 0 : 0.35 },
                      },
                    }}
                  >
                    <span className="check-icon" aria-hidden>
                      ✓
                    </span>
                    {b}
                  </motion.li>
                ))}
              </motion.ul>
              <motion.div className="total-value" {...fadeUp(reduceMotion ? 0 : 0.22)}>
                <span className="total-value-label">Total indicative value</span>
                <span className="total-value-amount">$15,000–$25,000+</span>
              </motion.div>
            </div>
          </div>
        </section>

        <section className="stats-strip" aria-labelledby="stats-title">
          <div className="stats-inner">
            <motion.p className="eyebrow" {...fadeUp(0)}>
              Outcomes
            </motion.p>
            <motion.h2
              id="stats-title"
              className="section-title"
              style={{ marginBottom: 0 }}
              {...fadeUp(0.06)}
            >
              We measure delivery, not{" "}
              <span className="heading-accent">activity.</span>
            </motion.h2>
            <div className="stats-row">
              {(
                [
                  ["2,847", "Leads generated"],
                  ["1,263", "Calls booked"],
                  ["94%", "Client retention"],
                ] as const
              ).map(([n, l], i) => (
                <motion.div
                  key={n}
                  initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={SCROLL_VIEW}
                  transition={{
                    duration: reduceMotion ? 0 : 0.45,
                    delay: reduceMotion ? 0 : 0.12 + i * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <div className="stat-num">{n}</div>
                  <div className="stat-label">{l}</div>
                </motion.div>
              ))}
            </div>
            <motion.p className="stats-note" {...fadeUp(0.12)}>
              Done-for-you setup, mapped to your ICP and offer—optimization continues after launch.
            </motion.p>
          </div>
        </section>

        <section className="testi-section" aria-labelledby="testi-title">
          <div className="section-inner">
            <motion.p className="eyebrow text-center" {...fadeUp(0)}>
              What clients say
            </motion.p>
            <motion.h2 id="testi-title" className="section-title text-center" {...fadeUp(0.06)}>
              Results you can <span className="heading-accent">inspect</span>
            </motion.h2>
            <div className="testi-grid">
              {testimonials.map((t, i) => (
                <motion.figure
                  key={t.name}
                  className="testi-card"
                  initial={reduceMotion ? false : { opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={SCROLL_VIEW}
                  transition={{
                    duration: reduceMotion ? 0 : 0.5,
                    delay: reduceMotion ? 0 : 0.08 + i * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <blockquote className="testi-quote">{t.quote}</blockquote>
                  <figcaption className="testi-author">
                    <div className="testi-avatar" aria-hidden>
                      {t.initials}
                    </div>
                    <div>
                      <div className="testi-name">{t.name}</div>
                      <div className="testi-role">{t.role}</div>
                    </div>
                  </figcaption>
                </motion.figure>
              ))}
            </div>
          </div>
        </section>

        <section className="fit-section" aria-labelledby="fit-title">
          <div className="section-inner fit-section-inner">
            <motion.h2
              id="fit-title"
              className="section-title fit-section-heading"
              {...fadeUp(0)}
            >
              Is this the right{" "}
              <span className="heading-accent">engagement?</span>
            </motion.h2>
            <div className="fit-grid">
              <motion.div
                className="fit-card fit-yes"
                initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={SCROLL_VIEW}
                transition={{
                  duration: reduceMotion ? 0 : 0.5,
                  delay: reduceMotion ? 0 : 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <h3>Strong fit if…</h3>
                <ul className="fit-list">
                  {[
                    "You sell B2B services or complex software with a defined ICP.",
                    "Deals are consultative and benefit from scheduled conversations.",
                    "You want to scale pipeline without adding SDR headcount first.",
                  ].map((item) => (
                    <li key={item}>
                      <span className="fit-bullet fit-bullet--yes" aria-hidden>
                        <svg className="fit-bullet-svg" viewBox="0 0 24 24" fill="none" aria-hidden>
                          <path
                            d="M5 12h11M14 8l5 4-5 4"
                            stroke="currentColor"
                            strokeWidth="2.25"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                      <span className="fit-list-text">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
              <motion.div
                className="fit-card fit-no"
                initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={SCROLL_VIEW}
                transition={{
                  duration: reduceMotion ? 0 : 0.5,
                  delay: reduceMotion ? 0 : 0.16,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <h3>Not a fit if…</h3>
                <ul className="fit-list">
                  {[
                    "There is no validated offer or repeatable sales motion yet.",
                    "You primarily sell low-ticket or one-click consumer products.",
                    "You need an overnight tactic rather than a managed system.",
                  ].map((item) => (
                    <li key={item}>
                      <span className="fit-bullet fit-bullet--no" aria-hidden>
                        <svg className="fit-bullet-svg" viewBox="0 0 24 24" fill="none" aria-hidden>
                          <path
                            d="M9 9l6 6m0-6l-6 6"
                            stroke="currentColor"
                            strokeWidth="2.25"
                            strokeLinecap="round"
                          />
                        </svg>
                      </span>
                      <span className="fit-list-text">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </div>
        </section>

        <section className="cta-section" aria-labelledby="cta-title">
          <div className="hero-gradient" aria-hidden />
          <div style={{ position: "relative", zIndex: 2 }}>
            <motion.p className="eyebrow" style={{ color: "#a5b4fc" }} {...fadeUp(0)}>
              Availability
            </motion.p>
            <motion.h2 id="cta-title" className="section-title" {...fadeUp(0.06)}>
              Ready to install your{" "}
              <span className="heading-accent">AI sales machine?</span>
            </motion.h2>
            <motion.p className="section-sub" {...fadeUp(0.12)}>
              Limited onboarding each month. Start with a short audit and implementation plan.
            </motion.p>
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={SCROLL_VIEW}
              transition={{ duration: reduceMotion ? 0 : 0.45, delay: reduceMotion ? 0 : 0.18 }}
            >
              <button type="button" className="btn-primary">
                Book your growth audit
              </button>
              <p className="cta-note">No obligation · 15-minute working session</p>
            </motion.div>
          </div>
        </section>
      </main>

      <motion.footer
        initial={reduceMotion ? false : { opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={SCROLL_VIEW}
        transition={{ duration: reduceMotion ? 0 : 0.4 }}
      >
        <a className="nav-brand font-display" href="/">
          <span className="nav-mark" aria-hidden />
          Spark<span className="nav-accent">AI</span>
        </a>
        <p>© {new Date().getFullYear()} Spark AI Sales Machine™ · All rights reserved.</p>
      </motion.footer>
    </div>
  );
}
