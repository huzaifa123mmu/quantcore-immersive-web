import React, { useEffect, useRef, useState } from "react";
import LiquidGlass from "liquid-glass-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { ArrowDown, ArrowUpRight, Check, Menu, X } from "lucide-react";
import ImmersiveWorld from "./scene/ImmersiveWorld.jsx";

gsap.registerPlugin(ScrollTrigger);

const SITE = "https://quantcore.live";
const LOGO = "https://quantcore.live/static/qc-logo-lite.svg";

const chapters = [
  { number:"01", code:"THE SIGNAL FIELD", title:"The market is a system.", accent:"See the structure.", body:"A different way to explore foreign-exchange research. Move through the forces behind the market, from macro conditions to relative strength, positioning and risk.", coordinates:"FIELD / 00.01", metric:"CONTEXT BEFORE CONVICTION", action:"Begin the journey", align:"left" },
  { number:"02", code:"MACRO REGIME", title:"Read the environment.", accent:"Before the move.", body:"Policy divergence, economic pressure and risk sentiment shape the backdrop. Establish the regime before narrowing your focus to a pair.", coordinates:"MACRO / 01.04", metric:"RISK-ON · RISK-OFF · TRANSITION", action:"Explore the framework", align:"right" },
  { number:"03", code:"RELATIVE STRENGTH", title:"Find the imbalance.", accent:"Compare the field.", body:"Currencies do not move in isolation. Relative strength helps surface where momentum is separating across the wider currency universe.", coordinates:"STRENGTH / 02.08", metric:"RELATIVE PERFORMANCE", action:"Explore currency strength", align:"left" },
  { number:"04", code:"POSITIONING & STRUCTURE", title:"Look beneath price.", accent:"Understand the pressure.", body:"Positioning, liquidity, zones and divergence add a deeper layer of context to the chart. Research the conditions around a move, not only its shape.", coordinates:"POSITION / 03.12", metric:"POSITIONING · STRUCTURE · TIMING", action:"Explore COT research", align:"right" },
  { number:"05", code:"THE ENGINE NETWORK", title:"Fifteen engines.", accent:"One connected framework.", body:"Focused analytical engines cover macro, positioning, structure, momentum and risk. Each lens has a defined role inside the research process.", coordinates:"ENGINE NETWORK / 04.15", metric:"15 SPECIALIZED ENGINES", action:"Explore the engines", align:"left" },
  { number:"06", code:"QUANTCORE WORKSPACE", title:"Research with intent.", accent:"Keep control.", body:"Bring the layers together in a disciplined workflow. QuantCore provides research and tools. You remain responsible for every decision and every execution.", coordinates:"WORKSPACE / 05.01", metric:"INTELLIGENCE, NOT EXECUTION", action:"Open QuantCore", align:"center" }
];

const lenses = {
  Macro:{code:"MAC / REG / COT",title:"Macro regime",description:"Classify the broader environment before forming a directional view.",rows:[["Policy divergence","CONTEXT"],["Risk regime","CLASSIFICATION"],["Event awareness","MONITORING"]]},
  Strength:{code:"CSI / PUL / CSE",title:"Relative strength",description:"Compare currency performance and momentum across the wider market.",rows:[["Currency ranking","RELATIVE"],["Momentum shift","CHANGE"],["Cross-pair view","COMPARISON"]]},
  Positioning:{code:"COT / LQH / DIV",title:"Positioning & structure",description:"Review positioning, liquidity and price structure as connected context.",rows:[["COT positioning","POSITION"],["Liquidity context","STRUCTURE"],["Divergence","CONFIRMATION"]]},
  Risk:{code:"CRL / RSK",title:"Risk framework",description:"Keep exposure, invalidation and correlation in view before a plan is considered.",rows:[["Position sizing","EXPOSURE"],["Correlation","CONCENTRATION"],["Invalidation","DISCIPLINE"]]}
};

const engines = [
  ["CSI","Currency Strength Index"],["COT","COT Positioning Engine"],["MAC","Global Macro Analysis"],
  ["ZON","Zone Detection"],["DIV","Divergence Tracker"],["SEA","Seasonality Engine"],
  ["TRM","Trend & Momentum"],["REG","Market Regime Classifier"],["LQH","Liquidity Sweep Detector"],
  ["ACE","Acceleration Confirmation"],["PUL","Pulse Momentum"],["BTA","Best Trade Analyzer"],
  ["SQE","Signal Quality Engine"],["CSE","Currency Scoring Engine"],["CRL","Correlation Guard"]
];

function ResearchPanel() {
  const [tab,setTab] = useState("Macro");
  const active = lenses[tab];
  return (
    <div className="research-panel">
      <div className="research-head">
        <div className="research-brand"><img src={LOGO} alt="" /><span>QUANTCORE / RESEARCH</span></div>
        <span className="concept-label"><i /> CONCEPT VIEW</span>
      </div>
      <div className="research-toolbar">
        <span className="mono">RESEARCH LENS</span>
        <div className="lens-tabs" role="tablist" aria-label="Research lens">
          {Object.keys(lenses).map(name => <button key={name} className={tab===name?"active":""} onClick={()=>setTab(name)} role="tab" aria-selected={tab===name}>{name}</button>)}
        </div>
      </div>
      <div className="research-content">
        <span className="mono research-code">{active.code}</span>
        <h3>{active.title}</h3>
        <p>{active.description}</p>
        <div className="research-rows">
          {active.rows.map((row,i)=><div className="research-row" key={row[0]}><span className="row-index mono">0{i+1}</span><strong>{row[0]}</strong><span className="row-status mono">{row[1]}</span></div>)}
        </div>
      </div>
      <div className="research-foot mono"><span>ILLUSTRATIVE PRODUCT PREVIEW</span><span>NO LIVE DATA CONNECTED</span></div>
    </div>
  );
}

function ChapterCopy({index,onNext}) {
  const item = chapters[index];
  return (
    <div className={"chapter-copy chapter-"+item.align} key={item.number}>
      <div className="chapter-kicker mono"><span>{item.number}</span><i />{item.code}</div>
      <h1>{item.title}<br /><em>{item.accent}</em></h1>
      <p>{item.body}</p>
      {index===5 ? (
        <div className="final-actions">
          <a className="button button-primary" href={SITE+"/auth/register"}>Enter QuantCore <ArrowUpRight size={15}/></a>
          <a className="button button-outline" href={SITE+"/pricing"}>View membership <ArrowUpRight size={14}/></a>
        </div>
      ) : <button className="chapter-next" onClick={onNext}><span>{item.action}</span><ArrowDown size={15}/></button>}
      <div className="chapter-readout mono"><span>{item.coordinates}</span><span>{item.metric}</span></div>
    </div>
  );
}

function SideNavigation({active,onSelect}) {
  return (
    <nav className="side-navigation" aria-label="Experience chapters">
      {chapters.map((item,index)=><button key={item.number} className={active===index?"selected":""} onClick={()=>onSelect(index)} aria-label={"Go to chapter "+item.number+": "+item.code} title={item.code}><span>{item.number}</span><i/></button>)}
    </nav>
  );
}

function App() {
  const trackRef = useRef(null);
  const lenisRef = useRef(null);
  const worldProgress = useRef(0);
  const progressBarRef = useRef(null);
  const [active,setActive] = useState(0);
  const [menuOpen,setMenuOpen] = useState(false);
  const reducedMotion = typeof window!=="undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(()=>{
    const lenis = reducedMotion ? null : new Lenis({duration:1.25,smoothWheel:true,wheelMultiplier:0.82,touchMultiplier:1.2});
    lenisRef.current = lenis;
    if(lenis) lenis.on("scroll",ScrollTrigger.update);
    const tick = time => { if(lenis) lenis.raf(time*1000); };
    if(lenis){gsap.ticker.add(tick);gsap.ticker.lagSmoothing(0);}
    const ctx = gsap.context(()=>{
      gsap.to(worldProgress,{current:1,ease:"none",scrollTrigger:{
        trigger:trackRef.current,start:"top top",end:"bottom bottom",scrub:reducedMotion?false:0.85,
        onUpdate:self=>{worldProgress.current=self.progress;if(progressBarRef.current)progressBarRef.current.style.transform="scaleX("+self.progress+")";}
      }});
      gsap.utils.toArray(".story-step").forEach((section,index)=>{
        ScrollTrigger.create({trigger:section,start:"top 52%",end:"bottom 52%",onEnter:()=>setActive(index),onEnterBack:()=>setActive(index)});
      });
    },trackRef);
    return ()=>{
      ctx.revert();
      if(lenis){gsap.ticker.remove(tick);lenis.destroy();}
      lenisRef.current=null;
    };
  },[reducedMotion]);

  const goTo = index => {
    const target=document.getElementById("chapter-"+index);
    if(!target)return;
    setMenuOpen(false);
    if(lenisRef.current) lenisRef.current.scrollTo(target,{duration:1.25});
    else target.scrollIntoView({behavior:reducedMotion?"auto":"smooth",block:"start"});
  };

  return (
    <div className="immersive-site">
      <ImmersiveWorld scrollState={worldProgress}/>
      <div className="world-grain"/><div className="world-vignette"/>
      <header className="topbar">
        <a className="brand" href="#chapter-0" onClick={e=>{e.preventDefault();goTo(0);}}><img src={LOGO} alt="QuantCore"/><span>QUANTCORE</span></a>
        <div className="topbar-center mono"><i/> SPATIAL RESEARCH SYSTEM <span>/</span> VOL. 01</div>
        <nav className={menuOpen?"topbar-nav open":"topbar-nav"} aria-label="Main navigation">
          <button onClick={()=>goTo(1)}>Framework</button><button onClick={()=>goTo(4)}>Engines</button><button onClick={()=>goTo(5)}>Workspace</button>
          <a href={SITE+"/pricing"}>Membership <ArrowUpRight size={12}/></a>
        </nav>
        <button className="mobile-menu" onClick={()=>setMenuOpen(v=>!v)} aria-label={menuOpen?"Close navigation":"Open navigation"}>{menuOpen?<X/>:<Menu/>}</button>
      </header>

      <div className="hud">
        <div className="hud-coordinates mono"><span>QCORE / FIELD STUDY</span><span>LAT 00.000 / LONG 00.000</span></div>
        <ChapterCopy index={active} onNext={()=>goTo(Math.min(active+1,5))}/>
        {active===4 && <div className="engine-orbit-panel"><span className="mono">ENGINE CONSTELLATION / 15</span><div className="engine-chip-grid">{engines.map(item=><span key={item[0]} title={item[1]}>{item[0]}</span>)}</div></div>}
        {active===5 && <div className="workspace-hud"><LiquidGlass className="glass-workspace" displacementScale={12} blurAmount={0.12} saturation={125} aberrationIntensity={1} elasticity={0.08} cornerRadius={16} mode="standard"><ResearchPanel/></LiquidGlass></div>}
        <SideNavigation active={active} onSelect={goTo}/>
        <div className="hud-bottom mono">
          <span className="scroll-cue"><i/> SCROLL TO TRAVERSE</span>
          <div className="progress-wrap"><span>00</span><div className="progress-track"><i ref={progressBarRef}/></div><span>06</span></div>
          <span className="hud-index">{chapters[active].number} / 06</span>
        </div>
      </div>

      <main className="story-track" ref={trackRef}>
        {chapters.map((item,index)=><section className="story-step" id={"chapter-"+index} key={item.number} aria-label={item.code}><h2 className="sr-only">{item.title} {item.accent}</h2></section>)}
      </main>
      <div className="experience-footer mono"><span>QUANTCORE © {new Date().getFullYear()}</span><span>RESEARCH / STRUCTURE / DISCIPLINE</span><a href={SITE+"/risk-disclaimer"}>RISK DISCLOSURE <ArrowUpRight size={11}/></a></div>
    </div>
  );
}

export default App;