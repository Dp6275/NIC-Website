"use client";
import React, { useEffect, useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import Image from "next/image";
import {
  Code, Globe, HeartPulse, Leaf, ShieldCheck, TrendingUp,
  Users, Clock, Github, Award, AlertTriangle, Lightbulb,
  Zap, ChevronDown,
} from "lucide-react";

/* ── Fonts ────────────────────────────────────────────────────────────── */
const akira   = { fontFamily: "'Akira Expanded', sans-serif" };
const poppins = { fontFamily: "'Poppins', sans-serif" };

/* ── Per-word gradient title ──────────────────────────────────────────── */
function Rainbow({ words }) {
  return (
    <>
      {words.map((w, i) => (
        <React.Fragment key={i}>
          {i > 0 && " "}
          <span style={{ backgroundImage:`linear-gradient(135deg,${w.from},${w.to})`, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text", display:"inline-block" }}>
            {w.text}
          </span>
        </React.Fragment>
      ))}
    </>
  );
}

/* ── Count-up hook ────────────────────────────────────────────────────── */
function useCountUp(target, duration = 1800) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target, duration]);
  return { count, ref };
}

/* ── Particle canvas ──────────────────────────────────────────────────── */
function ParticleCanvas() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    let animId, lastTime = 0;
    const INTERVAL = 1000 / 30, COUNT = 40, particles = [];
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize();
    window.addEventListener("resize", resize);
    for (let i = 0; i < COUNT; i++) particles.push({ x: Math.random()*canvas.width, y: Math.random()*canvas.height, vx:(Math.random()-.5)*.35, vy:(Math.random()-.5)*.35, r:Math.random()*1.4+.4, alpha:Math.random()*.45+.1 });
    const draw = (ts) => {
      if (document.hidden) { animId = requestAnimationFrame(draw); return; }
      animId = requestAnimationFrame(draw);
      if (ts - lastTime < INTERVAL) return;
      lastTime = ts;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const DIST_SQ = 110*110;
      ctx.lineWidth = 0.5;
      for (let i = 0; i < COUNT; i++) for (let j = i+1; j < COUNT; j++) {
        const dx=particles[i].x-particles[j].x, dy=particles[i].y-particles[j].y, dsq=dx*dx+dy*dy;
        if (dsq < DIST_SQ) { ctx.beginPath(); ctx.strokeStyle=`rgba(99,102,241,${(0.12*(1-dsq/DIST_SQ)).toFixed(2)})`; ctx.moveTo(particles[i].x,particles[i].y); ctx.lineTo(particles[j].x,particles[j].y); ctx.stroke(); }
      }
      particles.forEach(p => { ctx.globalAlpha=p.alpha; ctx.fillStyle="rgba(139,92,246,0.7)"; ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2); ctx.fill(); p.x+=p.vx; p.y+=p.vy; if(p.x<0||p.x>canvas.width)p.vx*=-1; if(p.y<0||p.y>canvas.height)p.vy*=-1; });
      ctx.globalAlpha = 1;
    };
    animId = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(animId); window.removeEventListener("resize", resize); };
  }, []);
  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" style={{ willChange:"contents" }} />;
}

/* ── Animated timeline dot ────────────────────────────────────────────── */
function TimelineDot({ index, color, ringColor }) {
  return (
    <div className="relative w-12 h-12 flex-shrink-0">
      {/* Ping rings — 2 staggered */}
      <span className="absolute inset-0 rounded-full ping-ring" style={{ background: ringColor, animationDelay: "0s" }} />
      <span className="absolute inset-0 rounded-full ping-ring" style={{ background: ringColor, animationDelay: "0.75s" }} />
      {/* Glow ring */}
      <span className="absolute inset-0 rounded-full glow-ring" style={{ boxShadow:`0 0 14px 4px ${ringColor}` }} />
      {/* Main circle */}
      <div
        className={`relative w-12 h-12 rounded-full flex items-center justify-center text-white text-xs font-black z-10 ${color}`}
        style={{ ...akira, boxShadow:`0 0 10px 2px ${ringColor}30` }}
      >
        {index + 1}
      </div>
    </div>
  );
}

/* ── Animated stat card ───────────────────────────────────────────────── */
function AnimatedStat({ icon: Icon, numericTarget, displayValue, label, from, to }) {
  const { count, ref } = useCountUp(numericTarget ?? 0, 1600);
  return (
    <div ref={ref} className="flex flex-col items-center gap-2 px-8 py-5 rounded-2xl bg-white/5 border border-white/10 overflow-hidden relative group">
      {/* Shimmer sweep on hover */}
      <div className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 bg-gradient-to-r from-transparent via-white/5 to-transparent pointer-events-none" />
      <Icon className="w-5 h-5" style={{ color: from }} />
      <span className="text-3xl font-black" style={{ ...akira, backgroundImage:`linear-gradient(135deg,${from},${to})`, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text" }}>
        {numericTarget != null ? (displayValue ? `${count}${displayValue}` : count) : displayValue}
      </span>
      <span className="text-xs text-neutral-400 uppercase tracking-widest" style={akira}>{label}</span>
    </div>
  );
}

/* ── Flare sparks (pre-rendered, CSS-only) ────────────────────────────── */
const FLARES = [
  { left:"8%",  top:"20%", delay:"0s",    color:"rgba(129,140,248,0.8)" },
  { left:"90%", top:"15%", delay:"0.8s",  color:"rgba(232,121,249,0.8)" },
  { left:"15%", top:"75%", delay:"1.6s",  color:"rgba(251,146,60,0.8)"  },
  { left:"82%", top:"70%", delay:"2.4s",  color:"rgba(167,139,250,0.8)" },
  { left:"50%", top:"8%",  delay:"0.4s",  color:"rgba(255,255,255,0.9)" },
  { left:"30%", top:"88%", delay:"1.2s",  color:"rgba(129,140,248,0.8)" },
  { left:"70%", top:"85%", delay:"3s",    color:"rgba(232,121,249,0.8)" },
  { left:"5%",  top:"50%", delay:"2s",    color:"rgba(251,146,60,0.7)"  },
  { left:"95%", top:"42%", delay:"1.8s",  color:"rgba(255,255,255,0.8)" },
  { left:"60%", top:"5%",  delay:"0.6s",  color:"rgba(167,139,250,0.8)" },
];

/* ── Countdown component ──────────────────────────────────────────────── */

function Countdown() {
  const target = new Date("2026-03-09T00:00:00");
  const calc = () => {
    const diff = Math.max(0, target - Date.now());
    return {
      days:    Math.floor(diff / 86400000),
      hours:   Math.floor((diff % 86400000) / 3600000),
      minutes: Math.floor((diff % 3600000)  / 60000),
      seconds: Math.floor((diff % 60000)    / 1000),
    };
  };

  const [time, setTime] = useState(calc);
  const secondsRef = useRef(null);

  useEffect(() => {
    const id = setInterval(() => setTime(calc()), 1000);
    return () => clearInterval(id);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Beat animation on every seconds tick
  useEffect(() => {
    const el = secondsRef.current;
    if (!el) return;
    el.classList.remove("beat");
    void el.offsetWidth;
    el.classList.add("beat");
  }, [time.seconds]);

  const units = [
    { label:"Days",    value:time.days,    from:"#818cf8", to:"#a78bfa", ref: null },
    { label:"Hours",   value:time.hours,   from:"#a78bfa", to:"#e879f9", ref: null },
    { label:"Minutes", value:time.minutes, from:"#e879f9", to:"#fb7185", ref: null },
    { label:"Seconds", value:time.seconds, from:"#fb923c", to:"#fbbf24", ref: secondsRef },
  ];

  const fmt = (n) => String(n).padStart(2, "0");

  return (
    <motion.div
      initial={{ opacity:0, y:24 }}
      animate={{ opacity:1, y:0 }}
      transition={{ delay:0.58, duration:0.7 }}
      className="relative flex flex-col items-center w-full max-w-xl px-2 sm:px-0"
    >

      {/* Flare sparks */}
      {FLARES.map((f, i) => (
        <span
          key={i}
          className="flare"
          style={{ left:f.left, top:f.top, animationDelay:f.delay, background:f.color,
            boxShadow:`0 0 8px 2px ${f.color}`, animation:`flareSpark 4s ease-in-out ${f.delay} infinite` }}
        />
      ))}


      {/* Number segments */}
      <div className="relative z-10 flex items-start justify-center gap-3 sm:gap-10 md:gap-14 mb-5">
        {units.map((u, i) => (
          <React.Fragment key={u.label}>
            <div className="flex flex-col items-center">
              {/* Big number */}
              <div
                ref={u.ref}
                className="text-[8.5vw] sm:text-6xl md:text-8xl font-black leading-none relative"
                style={{ ...akira, backgroundImage:`linear-gradient(135deg,${u.from},${u.to})`, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text", textShadow:"none" }}
              >
                {fmt(u.value)}
                {/* Underline accent */}
                <span
                  className="seg-line absolute -bottom-2 left-1/2 h-[3px] rounded-full block"
                  style={{ width:24, marginLeft:-12, background:`linear-gradient(90deg,${u.from},${u.to})` }}
                />
              </div>
              {/* Label */}
              <span className="text-[7px] sm:text-[9px] uppercase tracking-[0.15em] sm:tracking-[0.2em] mt-4" style={{ ...akira, color:u.from }}>
                {u.label}
              </span>
            </div>
          </React.Fragment>
        ))}
      </div>

    </motion.div>
  );
}

/* ── Orb (pure CSS) ───────────────────────────────────────────────────── */
function Orb({ style, animClass }) {
  return <div className={`absolute rounded-full blur-3xl pointer-events-none ${animClass}`} style={style} />;
}

/* ── FadeUp wrapper ───────────────────────────────────────────────────── */
const FadeUp = ({ children, delay = 0, className = "" }) => (
  <motion.div initial={{ opacity:0, y:28 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true, amount:0.15 }} transition={{ duration:0.6, delay, ease:"easeOut" }} className={className}>
    {children}
  </motion.div>
);

/* ── Section label ────────────────────────────────────────────────────── */
function Label({ children }) {
  return (
    <motion.p
      initial={{ opacity:0, letterSpacing:"0.1em" }}
      whileInView={{ opacity:1, letterSpacing:"0.25em" }}
      viewport={{ once:true }}
      transition={{ duration:0.8 }}
      className="text-[10px] sm:text-xs md:text-sm font-bold uppercase text-violet-400 mb-4"
      style={akira}
    >
      {children}
    </motion.p>
  );
}

/* ── Data ─────────────────────────────────────────────────────────────── */
const domains = [
  { title:"Quality Education",        sdg:"SDG 4",          icon:Globe,       color:"from-blue-500 to-cyan-400",     border:"hover:border-blue-400/70",     iconBg:"from-blue-600 to-cyan-500",    titleColor:"#38bdf8", glowColor:"rgba(56,189,248,0.15)" },
  { title:"Health & Well-being",      sdg:"SDG 3",          icon:HeartPulse,  color:"from-rose-500 to-pink-400",     border:"hover:border-rose-400/70",     iconBg:"from-rose-600 to-pink-500",    titleColor:"#fb7185", glowColor:"rgba(251,113,133,0.15)" },
  { title:"Smart Sustainability",     sdg:"SDG 11, 12, 13", icon:Leaf,        color:"from-emerald-500 to-green-400", border:"hover:border-emerald-400/70",  iconBg:"from-emerald-600 to-green-500",titleColor:"#34d399", glowColor:"rgba(52,211,153,0.15)" },
  { title:"Gender Equality & Safety", sdg:"SDG 5",          icon:ShieldCheck, color:"from-violet-500 to-purple-400", border:"hover:border-violet-400/70",   iconBg:"from-violet-600 to-purple-500",titleColor:"#c084fc", glowColor:"rgba(192,132,252,0.15)" },
  { title:"Decent Work & Growth",     sdg:"SDG 8 & 1",      icon:TrendingUp,  color:"from-amber-500 to-yellow-400",  border:"hover:border-amber-400/70",    iconBg:"from-amber-600 to-yellow-500", titleColor:"#fbbf24", glowColor:"rgba(251,191,36,0.15)" },
];
const domainDescs = [
  "Build tools that bridge the gap — break language barriers, help struggling students, or create smart resources for underserved communities.",
  "Create tech for when care is out of reach — early warning systems, accessible health guidance, or tools for healthier daily decisions.",
  "Make going green effortless — smarter energy and water use, minimizing food waste, or building cleaner urban environments.",
  "Ensure everyone can navigate physical, digital, and financial spaces safely and independently — without fear or barriers.",
  "Level the playing field — help small businesses thrive, connect gig workers with fair opportunities, and build financial literacy.",
];

const timeline = [
  { time:"Hour 0",  label:"Start",    title:"Hackathon Begins",  color:"bg-indigo-500",  ringColor:"rgba(99,102,241,0.6)",  titleC:"#818cf8", desc:"Zero-hour registration, GitHub repo creation & Pre-Event form submission within 30 minutes." },
  { time:"Hour 4",  label:"Review 1", title:"Ideation Pitch",    color:"bg-violet-500",  ringColor:"rgba(139,92,246,0.6)",  titleC:"#a78bfa", desc:"Present pitch deck: problem, audience, solution & tech stack. Mentors review your initial repo and wireframes." },
  { time:"Hour 12", label:"Review 2", title:"Midnight Check-in", color:"bg-fuchsia-500", ringColor:"rgba(232,121,249,0.6)", titleC:"#e879f9", desc:"Technical check-in on core development. Verify natural commit flow and project progress." },
  { time:"Hour 24", label:"Final",    title:"Final Submission",  color:"bg-rose-500",    ringColor:"rgba(251,113,133,0.6)", titleC:"#fb7185", desc:"Code freeze at 8:00 AM Day 2. Submit repo, working demo, and final pitch deck. No late entries." },
];

const rules = [
  { icon:Code,          color:"text-indigo-400", titleC:"#818cf8", title:"Start from Scratch", items:["Zero pre-written code — all development starts at the buzzer.","No upcycling old projects or prior submissions.","Brainstorming, wireframes, and environment setup allowed beforehand."] },
  { icon:Github,        color:"text-violet-400", titleC:"#a78bfa", title:"GitHub Mandate",     items:["Create a new public repo exactly at the official start time.","Submit Pre-Event Setup Form with repo link within 30 minutes.","Commit regularly — one massive final dump may disqualify you."] },
  { icon:Lightbulb,     color:"text-emerald-400",titleC:"#34d399", title:"Tools & Resources",  items:["AI assistants (Copilot, ChatGPT, etc.) allowed for debug & boilerplate.","You must deeply understand and explain your entire codebase.","Open-source libraries, public APIs, and frameworks are fair game."] },
  { icon:AlertTriangle, color:"text-rose-400",   titleC:"#fb7185", title:"Disqualification",   items:["Plagiarism or claiming another team's work.","Falsifying Git commit timestamps.","Sabotaging other teams' projects or workspaces.","Harassment, discrimination, or Code of Conduct violations."] },
];

/* ══════════════════════════════════════════════════════════════════════ */
export default function HackForgePage() {
  return (
    <>
      <style>{`
        /* Orbs */
        @keyframes orbFloat  { 0%,100%{opacity:.18;transform:scale(1)}   50%{opacity:.28;transform:scale(1.12)} }
        @keyframes orbFloat2 { 0%,100%{opacity:.14;transform:scale(1.05)} 50%{opacity:.24;transform:scale(0.94)} }
        .orb1{animation:orbFloat 9s ease-in-out infinite}
        .orb2{animation:orbFloat2 11s ease-in-out infinite 1.5s}
        .orb3{animation:orbFloat 13s ease-in-out infinite 3s}

        /* Scroll chevron */
        @keyframes bounceSlow{0%,100%{transform:translateY(0)}50%{transform:translateY(10px)}}
        .bounce-slow{animation:bounceSlow 2.2s ease-in-out infinite}

        /* Logo breathe */
        @keyframes logoBreathe{0%,100%{filter:drop-shadow(0 0 18px rgba(109,40,217,0.85))} 50%{filter:drop-shadow(0 0 32px rgba(167,139,250,0.95))}}
        .logo-breathe{animation:logoBreathe 4s ease-in-out infinite}

        /* Timeline dot ping */
        @keyframes pingRing{0%{transform:scale(1);opacity:0.35}100%{transform:scale(1.7);opacity:0}}
        .ping-ring{animation:pingRing 2.4s ease-out infinite;transform-origin:center center}

        /* Timeline dot glow pulse */
        @keyframes glowPulse{0%,100%{opacity:0.2}50%{opacity:0.45}}
        .glow-ring{animation:glowPulse 2.4s ease-in-out infinite;border-radius:9999px;position:absolute;inset:0}

        /* Award icon float */
        @keyframes awardFloat{0%,100%{transform:translateY(0) rotate(-3deg)}50%{transform:translateY(-12px) rotate(3deg)}}
        .award-float{animation:awardFloat 3.5s ease-in-out infinite}

        /* Gradient line draw */
        @keyframes drawLine{from{transform:scaleY(0);transform-origin:top}to{transform:scaleY(1);transform-origin:top}}

        /* Badge shimmer */
        @keyframes badgeShimmer{0%{background-position:200% center}100%{background-position:-200% center}}
        .badge-shimmer{background:linear-gradient(90deg,rgba(167,139,250,0.15),rgba(232,121,249,0.35),rgba(167,139,250,0.15));background-size:200% 100%;animation:badgeShimmer 3s linear infinite}

        /* Card hover border glow */
        .domain-card{position:relative;transition:transform .25s ease,box-shadow .25s ease}
        .domain-card:hover{transform:translateY(-6px)}

        /* Icon spin on card hover */
        .domain-card:hover .card-icon{animation:spinOnce 0.5s ease-out forwards}
        @keyframes spinOnce{0%{transform:rotate(0deg)}100%{transform:rotate(360deg)}}

        /* Floating particles label */
        @keyframes labelGlow{0%,100%{text-shadow:0 0 8px rgba(167,139,250,0)}50%{text-shadow:0 0 16px rgba(167,139,250,0.8)}}
        .label-glow{animation:labelGlow 3s ease-in-out infinite}

        /* Number ticker */
        @keyframes tickerReveal{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0 0% 0 0)}}

        /* CTA submit pills pulse */
        @keyframes pillPulse{0%,100%{box-shadow:0 0 0 0 rgba(139,92,246,0)}50%{box-shadow:0 0 0 6px rgba(139,92,246,0.15)}}
        .pill-pulse:hover{animation:pillPulse 1.5s ease-in-out infinite}

        /* Countdown separator blink */
        @keyframes sepBlink{0%,100%{opacity:1}50%{opacity:0.15}}
        .sep-blink{animation:sepBlink 1s ease-in-out infinite}


        /* Seconds beat */
        @keyframes beatAnim{0%{transform:scale(1)}30%{transform:scale(1.13)}100%{transform:scale(1)}}
        .beat{animation:beatAnim 0.45s ease-out}

        /* Segment underline pulse */
        @keyframes underlineGlow{0%,100%{opacity:0.5;transform:scaleX(0.75)}50%{opacity:1;transform:scaleX(1)}}
        .seg-line{animation:underlineGlow 2s ease-in-out infinite;transform-origin:center}

        /* Flare sparks */
        @keyframes flareSpark{0%{opacity:0;transform:scale(0)}20%{opacity:1;transform:scale(1)}80%{opacity:0.7}100%{opacity:0;transform:scale(0)}}
        .flare{position:absolute;width:3px;height:3px;background:#fff;border-radius:9999px;pointer-events:none}

        /* Stat badge shimmer sweep */
        @keyframes badgeSweep{0%{transform:translateX(-130%)}100%{transform:translateX(130%)}}
        .badge-sweep::after{content:'';position:absolute;inset:0;background:linear-gradient(105deg,transparent 30%,rgba(255,255,255,0.07) 50%,transparent 70%);animation:badgeSweep 3s ease-in-out infinite}
      `}</style>

      <div className="min-h-screen text-white selection:bg-violet-500/30 overflow-x-hidden" style={{ background:"#030307", ...poppins }}>

        {/* ══ HERO ══════════════════════════════════════════════════════ */}
        <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-2 sm:px-0">
          {/* Background gradients */}
          <div className="absolute inset-0 z-0 pointer-events-none">
            <div className="absolute inset-0" style={{ background:"radial-gradient(ellipse 80% 60% at 50% -10%,rgba(99,38,255,0.35) 0%,transparent 70%)" }} />
            <div className="absolute inset-0" style={{ background:"radial-gradient(ellipse 60% 50% at 80% 80%,rgba(217,70,239,0.15) 0%,transparent 60%)" }} />
            <div className="absolute inset-0" style={{ background:"radial-gradient(ellipse 50% 40% at 10% 60%,rgba(59,130,246,0.12) 0%,transparent 60%)" }} />
          </div>
          <div className="absolute inset-0 z-0 opacity-[0.04] pointer-events-none" style={{ backgroundImage:"linear-gradient(rgba(255,255,255,1) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,1) 1px,transparent 1px)", backgroundSize:"60px 60px" }} />

          <Orb animClass="orb1" style={{ width:600,height:600,background:"radial-gradient(circle,#7c3aed,transparent)",top:-200,left:-150 }} />
          <Orb animClass="orb2" style={{ width:500,height:500,background:"radial-gradient(circle,#4f46e5,transparent)",top:"10%",right:-180 }} />
          <Orb animClass="orb3" style={{ width:400,height:400,background:"radial-gradient(circle,#a21caf,transparent)",bottom:-100,left:"30%" }} />
          <div className="absolute inset-0 z-0" style={{ contain:"strict" }}><ParticleCanvas /></div>

          <div className="relative z-10 text-center px-4 w-full max-w-4xl mx-auto flex flex-col items-center gap-6 md:gap-8">
           

            {/* Logo — breathing glow */}
            <motion.div
              initial={{ opacity:0, scale:0.9 }} animate={{ opacity:1, scale:1 }} transition={{ delay:0.2, duration:0.9, ease:"easeOut" }}
              className="flex justify-center"
            >
              <div className="relative">
                <div className="absolute inset-0 rounded-3xl blur-2xl bg-violet-800/70 scale-105 pointer-events-none" />
                <div className="absolute inset-0 rounded-3xl blur-md bg-violet-900/50 pointer-events-none" />
                <Image src="/logos/hackforge.png" alt="HackForge'26" width={560} height={280}
                  className="relative w-[min(76vw,280px)] md:w-[440px] lg:w-[520px] h-auto logo-breathe"
                  priority
                />
              </div>
            </motion.div>

            {/* Tagline */}
            <motion.p
              initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:0.45, duration:0.7 }}
              className="text-xs sm:text-sm md:text-base text-neutral-500 tracking-wide px-4"
              style={poppins}
            >
              24 Hours. &nbsp;Build tech that{" "}
              <span className="text-neutral-300 font-medium">actually matters</span>.
            </motion.p>

            {/* Countdown */}
            <Countdown />

            {/* Register button */}
            <motion.a
              href="https://docs.google.com/forms/d/e/1FAIpQLSc7TYQwB8Df52NkEI42kqribcyEp2oR-KCacU3VauXHAkc6cQ/viewform"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity:0, y:16 }}
              animate={{ opacity:1, y:0 }}
              transition={{ delay:0.55, duration:0.6 }}
              whileHover={{ scale:1.05, boxShadow:"0 0 32px rgba(139,92,246,0.45)" }}
              whileTap={{ scale:0.97 }}
              className="relative inline-flex items-center gap-2 px-5 py-2 sm:px-8 sm:py-3 rounded-full font-bold text-[10px] sm:text-sm tracking-wider text-white overflow-hidden"
              style={{ ...akira, background:"linear-gradient(135deg,#7c3aed,#a855f7,#e879f9)", border:"1px solid rgba(168,85,247,0.4)" }}
            >
              REGISTER NOW
            </motion.a>
          </div>

          <div className="bounce-slow absolute bottom-10 left-1/2 -translate-x-1/2 z-10">
            <ChevronDown className="w-6 h-6 text-neutral-500" />
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#030307] to-transparent z-10 pointer-events-none" />
        </section>

        {/* ══ ABOUT ══════════════════════════════════════════════════════ */}
        <section className="relative py-24 px-4">
          <div className="absolute inset-0 pointer-events-none" style={{ background:"radial-gradient(ellipse 70% 60% at 50% 50%,rgba(79,46,180,0.07) 0%,transparent 70%)" }} />
          <div className="relative z-10 max-w-5xl mx-auto">
            <FadeUp className="text-center mb-14">
              <Label>About the Hackathon</Label>
              <h2 className="text-2xl sm:text-3xl md:text-5xl font-black leading-tight" style={akira}>
                <Rainbow words={[
                  { text:"What is",     from:"#e2e8f0", to:"#94a3b8" },
                  { text:"HackForge'26?",   from:"#a78bfa", to:"#e879f9" },
                 
                ]} />
              </h2>
            </FadeUp>

            {/* Two-column layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Left — main description */}
              <FadeUp delay={0.1}>
                <div className="h-full p-8 rounded-2xl bg-white/[0.07] border border-white/[0.12] flex flex-col justify-center text-center" style={{ boxShadow:"inset 0 1px 0 rgba(255,255,255,0.08)" }}>
                  <p className="text-neutral-300 text-base leading-relaxed mb-5" style={poppins}>
                    HackForge&rsquo;26 is a <span className="text-white font-semibold">24-hour hackathon</span> built around real-world impact.
                    Inspired by the UN Sustainable Development Goals, we challenge you to build tech that
                    actually solves hard problems — using smart systems, automation, and human-centred thinking.
                  </p>
                  <p className="text-neutral-400 text-sm leading-relaxed" style={poppins}>
                    The goal isn&rsquo;t just to ship something cool. It&rsquo;s to ensure your solution is
                    accessible, inclusive, and genuinely makes life easier for real people.
                  </p>
                </div>
              </FadeUp>

              {/* Right — animated stat badges */}
              <FadeUp delay={0.2}>
                <div className="h-full p-8 rounded-2xl bg-white/[0.07] border border-white/[0.12] flex flex-col justify-center gap-4" style={{ boxShadow:"inset 0 1px 0 rgba(255,255,255,0.08)" }}>
                  {[
                    { icon: Clock,   label:"Duration",   numeric: 24,   suffix:"H",          label2:"Non-Stop", from:"#818cf8", to:"#a78bfa" },
                    { icon: Users,   label:"Team Size",  numeric: null, suffix:"4",       label2:"Members",  from:"#e879f9", to:"#f0abfc" },
                    { icon: Globe,   label:"Domains",    numeric: 5,    suffix:" SDG Tracks", label2:"",         from:"#34d399", to:"#22d3ee" },
                    { icon: Award,   label:"Event Date", numeric: null, suffix:"Mar 9, 2026", label2:"",         from:"#fbbf24", to:"#fb923c" },
                  ].map((f, i) => {
                    const Icon = f.icon;
                    const { count, ref } = useCountUp(f.numeric ?? 0, 1400); // eslint-disable-line react-hooks/rules-of-hooks
                    const display = f.numeric != null ? `${count}${f.suffix}` : f.suffix;
                    return (
                      <motion.div
                        key={i}
                        ref={ref}
                        initial={{ opacity:0, x:20, scale:0.92 }}
                        whileInView={{ opacity:1, x:0, scale:1 }}
                        viewport={{ once:true }}
                        transition={{ delay:0.15 + i*0.1, duration:0.5, ease:"easeOut" }}
                        whileHover={{ scale:1.03, x:4 }}
                        className="badge-sweep relative flex items-center gap-4 px-5 py-4 rounded-xl overflow-hidden cursor-default"
                        style={{
                          background:`linear-gradient(120deg,${f.from}12,${f.to}08)`,
                          border:`1px solid ${f.from}35`,
                          boxShadow:`0 0 20px ${f.from}10`,
                        }}
                      >
                        {/* Icon bubble */}
                        <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background:`linear-gradient(135deg,${f.from}30,${f.to}20)`, border:`1px solid ${f.from}40` }}>
                          <Icon className="w-4 h-4" style={{ color: f.from }} />
                        </div>

                        {/* Text */}
                        <div className="flex flex-col min-w-0">
                          <span className="text-[9px] uppercase tracking-[0.2em] text-neutral-500" style={akira}>{f.label}</span>
                          <span className="text-lg font-black leading-tight" style={{ ...akira, backgroundImage:`linear-gradient(135deg,${f.from},${f.to})`, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text" }}>
                            {display}
                          </span>
                        </div>

                        {/* Right accent dot */}
                        <div className="ml-auto w-2 h-2 rounded-full flex-shrink-0" style={{ background:`linear-gradient(135deg,${f.from},${f.to})`, boxShadow:`0 0 8px ${f.from}` }} />
                      </motion.div>
                    );
                  })}
                </div>
              </FadeUp>
            </div>
          </div>
        </section>

        {/* ══ DOMAINS ════════════════════════════════════════════════════ */}
        <section className="relative py-24 px-4">
          <div className="absolute top-0 left-0 right-0 h-px pointer-events-none" style={{ background:"linear-gradient(90deg,transparent,rgba(139,92,246,0.5),transparent)" }} />
          <div className="relative z-10 max-w-7xl mx-auto">
            <FadeUp className="text-center mb-16">
              <Label>Choose Your Arena</Label>
              <h2 className="text-2xl sm:text-3xl md:text-6xl font-black" style={akira}>
                <Rainbow words={[
                  { text:"Challenge", from:"#a78bfa", to:"#7c3aed" },
                  { text:"Domains",   from:"#e879f9", to:"#db2777" },
                ]} />
              </h2>
            </FadeUp>

            {/* Top row — 3 cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-5">
              {domains.slice(0, 3).map((d, i) => {
                const Icon = d.icon;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity:0, y:36 }}
                    whileInView={{ opacity:1, y:0 }}
                    viewport={{ once:true, amount:0.1 }}
                    transition={{ delay:i*0.08, duration:0.55, ease:"easeOut" }}
                    whileHover={{ y:-6, boxShadow:`0 20px 60px ${d.glowColor}` }}
                    className={`domain-card relative p-7 rounded-2xl bg-white/[0.07] border border-white/[0.12] ${d.border} transition-colors duration-300 h-full cursor-default`}
                    style={{ boxShadow:"inset 0 1px 0 rgba(255,255,255,0.07)", willChange:"transform" }}
                  >
                    <div className={`absolute top-0 left-0 w-28 h-28 rounded-2xl opacity-0 group-hover:opacity-20 bg-gradient-to-br ${d.color} blur-2xl pointer-events-none transition-opacity duration-500`} />
                    <span className={`inline-block text-xs font-bold px-2.5 py-1 rounded-full bg-gradient-to-r ${d.color} text-white mb-4`} style={akira}>{d.sdg}</span>
                    <motion.div
                      className={`card-icon w-12 h-12 rounded-xl flex items-center justify-center mb-4 bg-gradient-to-br ${d.iconBg}`}
                      whileHover={{ rotate:360 }}
                      transition={{ duration:0.5 }}
                    >
                      <Icon className="w-6 h-6 text-white" />
                    </motion.div>
                    <h3 className="text-lg font-black mb-3" style={{ ...akira, color:d.titleColor }}>{d.title}</h3>
                    <p className="text-sm text-neutral-400 leading-relaxed" style={poppins}>{domainDescs[i]}</p>
                  </motion.div>
                );
              })}
            </div>

            {/* Bottom row — 2 cards centered */}
            <div className="flex flex-col md:flex-row justify-center gap-5">
              {domains.slice(3).map((d, i) => {
                const Icon = d.icon;
                const globalIdx = i + 3;
                return (
                  <motion.div
                    key={globalIdx}
                    initial={{ opacity:0, y:36 }}
                    whileInView={{ opacity:1, y:0 }}
                    viewport={{ once:true, amount:0.1 }}
                    transition={{ delay:globalIdx*0.08, duration:0.55, ease:"easeOut" }}
                    whileHover={{ y:-6, boxShadow:`0 20px 60px ${d.glowColor}` }}
                    className={`domain-card relative p-7 rounded-2xl bg-white/[0.07] border border-white/[0.12] ${d.border} transition-colors duration-300 cursor-default w-full md:w-[calc(33.333%-10px)]`}
                    style={{ boxShadow:"inset 0 1px 0 rgba(255,255,255,0.07)", willChange:"transform" }}
                  >
                    <div className={`absolute top-0 left-0 w-28 h-28 rounded-2xl opacity-0 group-hover:opacity-20 bg-gradient-to-br ${d.color} blur-2xl pointer-events-none transition-opacity duration-500`} />
                    <span className={`inline-block text-xs font-bold px-2.5 py-1 rounded-full bg-gradient-to-r ${d.color} text-white mb-4`} style={akira}>{d.sdg}</span>
                    <motion.div
                      className={`card-icon w-12 h-12 rounded-xl flex items-center justify-center mb-4 bg-gradient-to-br ${d.iconBg}`}
                      whileHover={{ rotate:360 }}
                      transition={{ duration:0.5 }}
                    >
                      <Icon className="w-6 h-6 text-white" />
                    </motion.div>
                    <h3 className="text-lg font-black mb-3" style={{ ...akira, color:d.titleColor }}>{d.title}</h3>
                    <p className="text-sm text-neutral-400 leading-relaxed" style={poppins}>{domainDescs[globalIdx]}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-px pointer-events-none" style={{ background:"linear-gradient(90deg,transparent,rgba(139,92,246,0.3),transparent)" }} />
        </section>

        {/* ══ TIMELINE ═══════════════════════════════════════════════════ */}
        <section className="relative py-28 px-4">
          <div className="absolute inset-0 pointer-events-none" style={{ background:"radial-gradient(ellipse 80% 50% at 50% 50%,rgba(88,28,220,0.06) 0%,transparent 70%)" }} />
          <div className="relative z-10 max-w-4xl mx-auto">
            <FadeUp className="text-center mb-20">
              <Label>The Race</Label>
              <h2 className="text-2xl sm:text-3xl md:text-6xl font-black" style={akira}>
                <Rainbow words={[
                  { text:"24-Hour",  from:"#fbbf24", to:"#fb923c" },
                  { text:"Timeline", from:"#fb7185", to:"#e11d48" },
                ]} />
              </h2>
            </FadeUp>

            <div className="relative">
              {/* Animated line draw */}
              <motion.div
                initial={{ scaleY:0 }}
                whileInView={{ scaleY:1 }}
                viewport={{ once:true, amount:0.05 }}
                transition={{ duration:1.4, ease:"easeInOut" }}
                className="absolute left-6 top-0 bottom-0 w-px pointer-events-none"
                style={{ background:"linear-gradient(to bottom,#6366f1,#a855f7,#ec4899)", transformOrigin:"top" }}
              />

              <div className="space-y-14">
                {timeline.map((t, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity:0, x:-32 }}
                    whileInView={{ opacity:1, x:0 }}
                    viewport={{ once:true, amount:0.3 }}
                    transition={{ delay:i*0.15, duration:0.6, ease:"easeOut" }}
                    className="relative flex gap-8 pl-16"
                  >
                    {/* Animated dot */}
                    <div className="absolute left-0 top-1">
                      <TimelineDot index={i} color={t.color} ringColor={t.ringColor} />
                    </div>

                    <motion.div whileHover={{ x:4 }} transition={{ duration:0.2 }}>
                      <div className="flex items-center gap-3 mb-2">
                        <span className="font-mono text-xs text-neutral-500">{t.time}</span>
                        <span className="text-xs px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-neutral-300" style={akira}>{t.label}</span>
                      </div>
                      <h3 className="text-xl font-black mb-2" style={{ ...akira, color:t.titleC }}>{t.title}</h3>
                      <p className="text-neutral-400 leading-relaxed" style={poppins}>{t.desc}</p>
                    </motion.div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ══ RULES ══════════════════════════════════════════════════════ */}
        <section className="relative py-28 px-4">
          <div className="absolute top-0 left-0 right-0 h-px pointer-events-none" style={{ background:"linear-gradient(90deg,transparent,rgba(139,92,246,0.4),transparent)" }} />
          <div className="absolute top-1/4 -left-32 w-96 h-96 rounded-full blur-3xl opacity-10 pointer-events-none" style={{ background:"radial-gradient(circle,#7c3aed,transparent)" }} />
          <div className="absolute bottom-1/4 -right-32 w-96 h-96 rounded-full blur-3xl opacity-10 pointer-events-none" style={{ background:"radial-gradient(circle,#db2777,transparent)" }} />

          <div className="relative z-10 max-w-6xl mx-auto">
            <FadeUp className="text-center mb-16">
              <Label>Play Fair</Label>
              <h2 className="text-2xl sm:text-3xl md:text-6xl font-black" style={akira}>
                <Rainbow words={[
                  { text:"Rules",       from:"#818cf8", to:"#a78bfa" },
                  { text:"&",           from:"#a78bfa", to:"#e879f9" },
                  { text:"Regulations", from:"#e879f9", to:"#fb7185" },
                ]} />
              </h2>
            </FadeUp>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {rules.map((rule, i) => {
                const Icon = rule.icon;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity:0, y:28 }}
                    whileInView={{ opacity:1, y:0 }}
                    viewport={{ once:true, amount:0.15 }}
                    transition={{ delay:i*0.1, duration:0.55, ease:"easeOut" }}
                    whileHover={{ scale:1.02, boxShadow:`0 0 40px ${rule.titleC}18` }}
                    className="group p-7 rounded-2xl bg-white/[0.07] border border-white/[0.12] hover:border-white/25 hover:bg-white/[0.10] transition-colors duration-300 h-full"
                    style={{ boxShadow:"inset 0 1px 0 rgba(255,255,255,0.07)", willChange:"transform" }}
                  >
                    <div className="flex items-center gap-3 mb-5">
                      <motion.div
                        className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center"
                        whileHover={{ rotate:[0,-15,15,0] }}
                        transition={{ duration:0.4 }}
                      >
                        <Icon className={`w-5 h-5 ${rule.color}`} />
                      </motion.div>
                      <h3 className="text-base font-black" style={{ ...akira, color:rule.titleC }}>{rule.title}</h3>
                    </div>
                    <ul className="space-y-3">
                      {rule.items.map((item, j) => (
                        <motion.li
                          key={j}
                          initial={{ opacity:0, x:-12 }}
                          whileInView={{ opacity:1, x:0 }}
                          viewport={{ once:true }}
                          transition={{ delay:i*0.1 + j*0.07 + 0.2, duration:0.4 }}
                          className="flex items-start gap-3 text-sm text-neutral-400"
                          style={poppins}
                        >
                          <motion.span
                            className="mt-1.5 w-1.5 h-1.5 rounded-full bg-violet-500 flex-shrink-0"
                            whileInView={{ scale:[0,1.4,1] }}
                            viewport={{ once:true }}
                            transition={{ delay:i*0.1 + j*0.07 + 0.3, duration:0.35 }}
                          />
                          {item}
                        </motion.li>
                      ))}
                    </ul>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

      </div>
    </>
  );
}
