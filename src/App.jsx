import React, { useEffect, useRef, useState } from "react";
import { ShaderGradient, ShaderGradientCanvas } from "@shadergradient/react";
import LiquidGlass from "liquid-glass-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import {
  Activity, ArrowDown, ArrowUpRight, BarChart3, Check, ChevronDown,
  Command, Gauge, Globe2, Layers3, Menu, ShieldCheck, Sparkles, X
} from "lucide-react";
import SignalField from "./scene/SignalField.jsx";

gsap.registerPlugin(ScrollTrigger);
const SITE = "https://quantcore.live";
const LOGO = "https://quantcore.live/static/qc-logo-lite.svg";

const engines = [
  ["CSI", "Currency Strength Index", "Ranks currency strength and momentum shifts across timeframes.", "Market structure"],
  ["COT", "COT Positioning Engine", "Tracks institutional positioning extremes and potential inflection risk.", "Positioning"],
  ["MAC", "Global Macro Analysis", "Maps macro regime and policy drift into directional context.", "Macro"],
  ["ZON", "Zone Detection", "Identifies supply and demand bases with reaction-quality context.", "Structure"],
  ["DIV", "Divergence Tracker", "Flags disagreement between internal momentum and price.", "Structure"],
  ["SEA", "Seasonality Engine", "Maps recurring seasonal tendencies and cycle-based pressure windows.", "Market structure"],
  ["TRM", "Trend & Momentum", "Scores trend persistence and impulse quality across horizons.", "Structure"],
  ["REG", "Market Regime Classifier", "Labels market state to calibrate expectations, pacing and risk posture.", "Macro"],
  ["LQH", "Liquidity Sweep Detector", "Highlights liquidity runs and potential reversals around key pools.", "Structure"],
  ["ACE", "Acceleration Confirmation", "Confirms acceleration phases and frames runner management.", "Structure"],
  ["PUL", "Pulse Momentum", "Ranks pairs by directional urgency and follow-through quality.", "Market structure"],
  ["BTA", "Best Trade Analyzer", "Synthesizes multi-engine confluence into research candidates.", "Research"],
  ["SQE", "Signal Quality Engine", "Grades signal integrity by alignment, timing and clarity.", "Research"],
  ["CSE", "Currency Scoring Engine", "Aggregates cross-factor currency scores for bias and readiness.", "Market structure"],
  ["CRL", "Correlation Guard", "Surfaces correlated exposure and portfolio-level concentration.", "Risk"]
];

const lenses = {
  macro: {
    label: "Macro regime", code: "MAC / REG / COT", title: "Start with the environment.",
    copy: "Understand whether the broader backdrop is risk-on, risk-off or transitional before forming a directional view.",
    items: ["Policy divergence", "Risk-regime context", "Economic-event awareness"]
  },
  strength: {
    label: "Relative strength", code: "CSI / PUL / CSE", title: "Find the imbalance.",
    copy: "Compare currencies as a system. Relative performance helps reveal where strength and weakness are separating.",
    items: ["Currency strength", "Cross-pair comparison", "Momentum shifts"]
  },
  structure: {
    label: "Market structure", code: "ZON / DIV / LQH / CRL", title: "Refine the context.",
    copy: "Bring positioning, technical structure and risk into the same research workflow before a plan is considered.",
    items: ["Multi-timeframe context", "Liquidity and divergence", "Risk and correlation checks"]
  }
};

const faqs = [
  ["Does QuantCore execute trades?", "No. QuantCore provides analytical research and educational tools. It does not execute trades for members or provide personalized financial advice."],
  ["Is QuantCore a signals service?", "QuantCore is built around research and structured analysis, not blind entry alerts. Its framework brings macro context, relative strength, positioning and multi-timeframe structure into one workflow."],
  ["What markets does the platform cover?", "The public platform focuses on foreign-exchange research and related market context, with major currency pairs and XAU/USD represented across its tools."],
  ["Can I use QuantCore without changing my broker?", "QuantCore is a research layer. You remain in control of your broker, execution decisions and risk management."],
  ["Where can I see membership options?", "Current membership details and availability are maintained on the official QuantCore pricing page."]
];

function Label({ n, children }) {
  return <div className="section-label"><span>{n}</span><i />{children}</div>;
}

function Glass({ children, className = "" }) {
  return <LiquidGlass className={className} displacementScale={18} blurAmount={0.12} saturation={125} aberrationIntensity={1.15} elasticity={0.12} cornerRadius={18} mode="standard">{children}</LiquidGlass>;
}

function Workspace() {
  const [active, setActive] = useState("macro");
  const view = lenses[active];
  return (
    <div className="workspace">
      <div className="window-bar"><div className="window-dots"><i /><i /><i /></div><span className="mono">QUANTCORE / RESEARCH WORKSPACE</span><span className="concept"><b /> CONCEPT VIEW</span></div>
      <div className="workspace-body">
        <aside className="workspace-sidebar">
          <div className="mini-brand"><img src={LOGO} alt="" /> QUANTCORE</div>
          <span className="mono sidebar-label">RESEARCH ENGINES</span>
          {["Macro Flash", "Currency Strength", "COT Positioning", "Market Structure", "Risk Framework"].map((name, i) => <div className={"side-item " + (i === (active === "macro" ? 0 : active === "strength" ? 1 : 3) ? "chosen" : "")} key={name}><i />{name}</div>)}
          <span className="mono side-foot">WORKSPACE / 01</span>
        </aside>
        <div className="workspace-main">
          <div className="workspace-title"><div><span className="mono overline">RESEARCH OVERVIEW</span><h3>Market intelligence</h3></div><span className="sample-label">Illustrative interface</span></div>
          <div className="lens-tabs" role="tablist" aria-label="Research lenses">
            {Object.entries(lenses).map(([key, item]) => <button key={key} className={active === key ? "active" : ""} onClick={() => setActive(key)} role="tab" aria-selected={active === key}>{item.label}</button>)}
          </div>
          <div className="lens-content">
            <div className="lens-copy"><span className="mono mint">{view.code}</span><h4>{view.title}</h4><p>{view.copy}</p><ul>{view.items.map(x => <li key={x}><Check size={13} />{x}</li>)}</ul></div>
            <div className="radar" aria-hidden="true"><i className="radar-ring r1" /><i className="radar-ring r2" /><i className="radar-ring r3" /><i className="radar-sweep" /><i className="radar-core"><Activity size={19} /></i><b className="rp rp1" /><b className="rp rp2" /><b className="rp rp3" /><span className="mono">ALIGNMENT MAP</span></div>
          </div>
          <div className="workspace-foot mono"><span>RESEARCH FRAMEWORK / NOT A TRADE SIGNAL</span><span>SAMPLE VISUALIZATION</span></div>
        </div>
      </div>
      <div className="workspace-disclaimer">Conceptual product preview. Values and visual elements are illustrative, not live market data.</div>
    </div>
  );
}

function App() {
  const root = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState(0);
  const [filter, setFilter] = useState("All");
  const filters = ["All", "Macro", "Positioning", "Structure", "Market structure", "Research", "Risk"];
  const shown = filter === "All" ? engines : engines.filter(item => item[3] === filter);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let lenis;
    let frame = 0;
    if (!reduce) {
      lenis = new Lenis({ duration: 1.15, smoothWheel: true, wheelMultiplier: 0.82, touchMultiplier: 1.35 });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = time => { lenis.raf(time); frame = requestAnimationFrame(tick); };
      frame = requestAnimationFrame(tick);
      gsap.ticker.lagSmoothing(0);
    }
    const ctx = gsap.context(() => {
      if (!reduce) {
        gsap.utils.toArray(".reveal").forEach(el => {
          gsap.fromTo(el, { y: 24, opacity: 0 }, {
            y: 0, opacity: 1, duration: 0.8, ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 88%", once: true }
          });
        });
        gsap.fromTo(".hero-copy > *", { y: 20, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.85, stagger: 0.1, ease: "power3.out", delay: 0.14
        });
      }
    }, root);
    return () => {
      cancelAnimationFrame(frame);
      lenis?.destroy();
      ctx.revert();
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div ref={root} className="site">
      <div className="ambient ambient-left" /><div className="ambient ambient-right" />
      <header className="header">
        <a href="#top" className="brand"><img src={LOGO} alt="QuantCore" /><span>QUANTCORE</span></a>
        <nav className={menuOpen ? "nav open" : "nav"} aria-label="Main navigation">
          <a href="#platform" onClick={closeMenu}>Platform</a><a href="#engines" onClick={closeMenu}>Engines</a><a href="#process" onClick={closeMenu}>Methodology</a><a href="#tools" onClick={closeMenu}>Tools</a>
          <a className="mobile-pricing" href={SITE + "/pricing"}>Pricing <ArrowUpRight size={14} /></a>
        </nav>
        <div className="header-cta"><a className="login" href={SITE + "/auth/login"}>Log in</a><a className="button button-mini button-light" href={SITE + "/pricing"}>Explore membership <ArrowUpRight size={14} /></a></div>
        <button className="menu-toggle" onClick={() => setMenuOpen(v => !v)} aria-label={menuOpen ? "Close menu" : "Open menu"}>{menuOpen ? <X /> : <Menu />}</button>
      </header>

      <main id="top">
        <section className="hero">
          <div className="shader-backdrop" aria-hidden="true">
            <ShaderGradientCanvas style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.34 }} pixelDensity={0.75} fov={48} lazyLoad>
              <ShaderGradient animate="on" type="plane" uSpeed={0.12} uStrength={0.55} uDensity={1.1} uFrequency={1.4} color1="#09152A" color2="#17405B" color3="#101725" brightness={0.62} grain="on" grainBlending={0.16} />
            </ShaderGradientCanvas>
          </div>
          <div className="hero-grid" />
          <div className="hero-content">
            <div className="hero-copy">
              <div className="eyebrow mono"><i /> INSTITUTIONAL FX INTELLIGENCE <span>RESEARCH / 01</span></div>
              <h1>Structure over<br /><em>noise.</em> Clarity by design.</h1>
              <p className="hero-lead">A research infrastructure that brings macro context, currency strength, positioning and multi-timeframe structure into one disciplined view of the market.</p>
              <div className="hero-buttons"><a className="button button-primary" href={SITE + "/pricing"}>Explore QuantCore <ArrowUpRight size={16} /></a><a className="text-link" href="#platform">Discover the framework <ArrowDown size={15} /></a></div>
              <div className="hero-stats"><div><strong>15</strong><span>CORE ENGINES</span></div><i /><div><strong>4</strong><span>RESEARCH STAGES</span></div><i /><div><strong>1</strong><span>COHERENT FRAMEWORK</span></div></div>
              <div className="hero-note mono"><b /> RESEARCH-LED / RISK-FIRST / EXECUTION REMAINS YOURS</div>
            </div>
            <div className="hero-visual">
              <div className="visual-meta mono"><span>FIG. 01</span><span>MARKET STRUCTURE FIELD</span></div>
              <div className="scene"><SignalField /></div>
              <div className="visual-marker marker-top mono">01 / ALIGNMENT <span>MACRO → STRUCTURE</span></div>
              <div className="visual-marker marker-bottom mono">QUANTCORE ENGINE SYSTEM <span>01—15</span></div>
              <Glass className="float-card float-top"><span className="mono">RESEARCH FRAMEWORK</span><strong><i /> Multi-layer alignment</strong><small>CONCEPTUAL VISUALIZATION</small></Glass>
              <Glass className="float-card float-bottom"><span className="mono">SYSTEM PRINCIPLE</span><strong>Context before conviction.</strong><small>NO AUTOMATED EXECUTION</small></Glass>
            </div>
          </div>
          <div className="hero-bottom mono"><span>RESEARCH IS A PROCESS, NOT A PREDICTION.</span><a href="#platform">SCROLL TO EXPLORE <ArrowDown size={13} /></a></div>
        </section>

        <div className="ticker"><div className="ticker-track">{[0, 1].map(n => <div className="ticker-set" key={n}>{["EUR / USD", "GBP / USD", "USD / JPY", "AUD / USD", "USD / CHF", "EUR / GBP", "XAU / USD"].map(pair => <span key={pair + n}><i />{pair}</span>)}</div>)}</div></div>

        <section className="section intro" id="platform">
          <div className="intro-grid">
            <div className="reveal"><Label n="01">THE PLATFORM</Label><span className="aside-note mono">RESEARCH, CONNECTED.</span></div>
            <div className="intro-copy reveal"><span className="overline mono">A DIFFERENT WAY TO READ THE MARKET</span><h2>Markets are connected.<br /><em>Research should be too.</em></h2><p className="large-copy">Most trading workflows split macro, positioning, technical structure and risk across disconnected tools. QuantCore brings those layers into a single research framework, so every view starts with context.</p><a className="inline-link" href={SITE + "/features"}>Explore platform features <ArrowUpRight size={15} /></a></div>
          </div>
          <div className="capability-grid">
            {[[Globe2, "Macro context", "Frame the environment before forming a directional view."], [BarChart3, "Relative strength", "Compare currencies and identify structural imbalance."], [Layers3, "Positioning & structure", "Bring institutional positioning and chart context together."], [ShieldCheck, "Risk-first planning", "Keep invalidation, correlation and capital preservation in view."]].map(([Icon, title, copy], i) => <article className="capability reveal" key={title}><div className="cap-icon"><Icon size={20} /></div><span className="mono">0{i + 1}</span><h3>{title}</h3><p>{copy}</p></article>)}
          </div>
        </section>

        <section className="section workspace-section">
          <div className="split-heading reveal"><div><Label n="02">INSIDE THE WORKSPACE</Label><h2>One framework.<br /><em>Multiple lenses.</em></h2></div><p>Move between research layers without losing the bigger picture. Each view adds context to the same decision process.</p></div>
          <div className="reveal"><Workspace /></div>
        </section>

        <section className="section engines-section" id="engines">
          <div className="split-heading reveal"><div><Label n="03">THE ENGINE LAYER</Label><h2>Specialized engines.<br /><em>Working in sync.</em></h2></div><p>Fifteen focused analytical engines form the research layer behind QuantCore. Each has a role. Together, they help keep context, structure and risk aligned.</p></div>
          <div className="filters" role="group" aria-label="Filter engines">{filters.map(x => <button key={x} className={filter === x ? "active" : ""} onClick={() => setFilter(x)}>{x}</button>)}</div>
          <div className="engine-grid">{shown.map(item => <article className="engine-card reveal" key={item[0]}><div className="engine-top"><span className="mono">{item[0]}</span><span className="mono">/{String(engines.indexOf(item) + 1).padStart(2, "0")}</span></div><div className="engine-icon"><Activity size={20} /></div><h3>{item[1]}</h3><p>{item[2]}</p><div className="engine-bottom"><span className="mono">{item[3]}</span><ArrowUpRight size={15} /></div></article>)}</div>
          <div className="engine-foot mono"><span>ANALYTICAL FRAMEWORK / NOT A BLACK BOX</span><span>{String(shown.length).padStart(2, "0")} ENGINES SHOWN</span></div>
        </section>

        <section className="section process-section" id="process">
          <div className="process-heading reveal"><Label n="04">THE INSTITUTIONAL PROCESS</Label><h2>From environment<br />to <em>execution plan.</em></h2><p>Four research stages. One consistent sequence. No promise of certainty, just a more structured way to think.</p></div>
          <div className="process-grid">{[
            ["01", "Macro regime assessment", "Classify the broader environment and understand the policy and risk backdrop.", "CONTEXT"],
            ["02", "Strength & weakness", "Compare relative currency performance to identify where imbalance is developing.", "COMPARISON"],
            ["03", "Positioning analysis", "Use COT positioning and structural context to understand crowding and potential inflection risk.", "POSITIONING"],
            ["04", "Multi-timeframe alignment", "Let higher-timeframe context guide confirmation, refinement and risk planning.", "ALIGNMENT"]
          ].map((step, i) => <article className="process-step reveal" key={step[0]}><div className="step-top"><span className="mono">{step[0]}</span><i /></div><span className="mono step-category">{step[3]}</span><h3>{step[1]}</h3><p>{step[2]}</p>{i < 3 && <b className="step-link" />}</article>)}</div>
        </section>

        <section className="section tools-section" id="tools">
          <div className="split-heading reveal"><div><Label n="05">RISK & RESEARCH TOOLS</Label><h2>Make the risk<br /><em>visible first.</em></h2></div><p>Practical tools support a disciplined workflow, from sizing and exposure checks to broader market reference.</p></div>
          <div className="tools-grid">{[
            [Gauge, "Position size", "Frame exposure around a defined risk amount.", "/position-size-calculator"],
            [Command, "Risk / reward", "Map a scenario before considering execution.", "/risk-reward-calculator"],
            [Layers3, "Correlation matrix", "Review relationships across instruments.", "/correlation-matrix"],
            [Activity, "Probability of ruin", "Explore how risk and repeated outcomes interact.", "/probability-of-ruin-calculator"],
            [Globe2, "Economic calendar", "Keep scheduled macro events in context.", "/economic-calendar"],
            [Sparkles, "Macro Flash", "Follow the platform's curated macro research.", "/macro-flash"]
          ].map(([Icon, title, copy, path]) => <a className="tool-link reveal" href={SITE + path} key={title}><div className="tool-icon"><Icon size={19} /></div><div><h3>{title}</h3><p>{copy}</p></div><ArrowUpRight size={17} /></a>)}</div>
        </section>

        <section className="section principles-section">
          <div className="principles-art reveal"><div className="orbit orbit-a" /><div className="orbit orbit-b" /><div className="orbit orbit-c" /><div className="orbit-core"><img src={LOGO} alt="" /></div><span className="mono orbit-note n1">CONTEXT</span><span className="mono orbit-note n2">STRUCTURE</span><span className="mono orbit-note n3">RISK</span></div>
          <div className="principles-copy reveal"><Label n="06">THE QUANTCORE STANDARD</Label><h2>Discipline is built<br />into the <em>process.</em></h2><p>QuantCore is built around transparent research, structured planning and capital preservation. Outputs are there to inform your process, not replace your judgment.</p><div className="principle-list"><div><Check size={16} />Research before reaction</div><div><Check size={16} />Risk before reward</div><div><Check size={16} />Transparency over promises</div></div></div>
        </section>

        <section className="section faq-section">
          <div className="faq-title reveal"><Label n="07">CLARITY FIRST</Label><h2>Questions,<br /><em>answered.</em></h2><p>Understand what QuantCore is, and what it is not.</p></div>
          <div className="faq-list reveal">{faqs.map(([q, a], i) => <div className={"faq-item " + (faqOpen === i ? "open" : "")} key={q}><button onClick={() => setFaqOpen(faqOpen === i ? -1 : i)} aria-expanded={faqOpen === i}><span className="mono">0{i + 1}</span><strong>{q}</strong><ChevronDown size={18} /></button><div className="faq-answer"><p>{a}</p></div></div>)}</div>
        </section>

        <section className="final-cta">
          <div className="cta-grid" />
          <div className="cta-content reveal"><span className="mono">QUANTCORE / STRUCTURED INTELLIGENCE</span><h2>Make every layer<br />of research <em>count.</em></h2><p>Bring macro, positioning, structure and risk into one disciplined workflow.</p><div className="cta-buttons"><a className="button button-primary" href={SITE + "/pricing"}>Explore membership <ArrowUpRight size={16} /></a><a className="button button-ghost" href="https://discord.gg/E9FAS2GhtA">Join the community <ArrowUpRight size={15} /></a></div><small className="mono">INTELLIGENCE, NOT EXECUTION. YOU RETAIN CONTROL.</small></div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-main">
          <div className="footer-brand"><a href="#top" className="brand"><img src={LOGO} alt="QuantCore" /><span>QUANTCORE</span></a><p>Institutional-grade FX intelligence. Built for structured research and disciplined decision-making.</p><a href="https://x.com/QuantCoreLive">Follow QuantCore <ArrowUpRight size={13} /></a></div>
          <div className="footer-col"><span className="mono">PLATFORM</span><a href="#platform">Overview</a><a href="#engines">Research engines</a><a href="#process">Methodology</a><a href={SITE + "/features"}>Features</a></div>
          <div className="footer-col"><span className="mono">TOOLS</span><a href={SITE + "/currencies"}>Currency rankings</a><a href={SITE + "/cot-reports"}>COT reports</a><a href={SITE + "/economic-calendar"}>Economic calendar</a><a href={SITE + "/correlation-matrix"}>Correlation matrix</a></div>
          <div className="footer-col"><span className="mono">ACCESS</span><a href={SITE + "/pricing"}>Pricing</a><a href={SITE + "/auth/login"}>Member login</a><a href="https://discord.gg/E9FAS2GhtA">Community</a><a href={SITE + "/contact"}>Contact</a></div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} QUANTCORE. ALL RIGHTS RESERVED.</span><div><a href={SITE + "/privacy"}>PRIVACY</a><a href={SITE + "/terms"}>TERMS</a><a href={SITE + "/risk-disclaimer"}>RISK DISCLOSURE</a></div><a href="#top">BACK TO TOP ↑</a></div>
        <p className="risk-disclosure">Risk disclosure: Trading foreign exchange and leveraged instruments involves significant risk and may not be suitable for all investors. QuantCore provides analytical research and educational material only. No trade execution or personalized financial advisory services are offered. Nothing on this website is a recommendation to buy or sell any financial instrument. Past performance does not guarantee future results.</p>
      </footer>
    </div>
  );
}

export default App;