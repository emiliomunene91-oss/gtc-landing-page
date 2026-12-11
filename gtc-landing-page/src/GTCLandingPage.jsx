import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Terminal,
  Cpu,
  Code2,
  Bot,
  Sparkles,
  ChevronRight,
  ChevronLeft,
  Play,
  Pause,
  User,
  Award,
  ExternalLink,
  Layers,
  ShieldCheck,
  X,
  ArrowUpRight,
  Globe,
  Github,
  Linkedin,
  Mail
} from 'lucide-react';

const SLIDE_DURATION_MS = 15000;

const SCENES = [
  {
    id: 'overview',
    index: '01',
    tag: 'ARCHITECTURE // 01',
    badge: 'GLOBALTECCOMPANY (GTC)',
    title: 'The Complete Suite Of Developer & Learning Applications.',
    subtitle:
      'Engineered in Nairobi for global builders—combining an AI Code Debugging Lab, a 10-unit gamified Java Academy, and autonomous developer intelligence.',
    monolithTitle: 'CHAPTER I: THE GENESIS',
    monolithQuote:
      '“We built GTC to turn passive tutorials into living, interactive engineering labs.”',
    monolithMetrics: [
      { label: 'UPTIME EDGE', value: '99.98%' },
      { label: 'CONCURRENCY', value: '250+ VUs' },
      { label: 'CORE STACK', value: 'TS / REACT' }
    ],
    ctaPrimary: 'Explore Ecosystem',
    ctaSecondary: 'Read Full Story',
    accent: '#10b981'
  },
  {
    id: 'ceo',
    index: '02',
    tag: 'LEADERSHIP // 02',
    badge: 'FOUNDER & CEO PORTFOLIO',
    title: 'Emilio Munene — Chief Executive Officer, GTC.',
    subtitle:
      'Software Architect, Full-Stack Engineer, and Computer Science scholar spearheading next-generation interactive education and developer tooling.',
    monolithTitle: 'CEO DOSSIER // EMILIO MUNENE',
    monolithQuote:
      '“Great software feels like glass: transparent, structured, and effortlessly responsive.”',
    monolithMetrics: [
      { label: 'ROLE', value: 'CEO & FOUNDER' },
      { label: 'VENTURE', value: 'GTC PLATFORM' },
      { label: 'HQ', value: 'NAIROBI, KE' }
    ],
    ctaPrimary: 'Open CEO Portfolio',
    ctaSecondary: 'Connect with CEO',
    accent: '#34d399'
  },
  {
    id: 'ai-lab',
    index: '03',
    tag: 'INTELLIGENCE // 03',
    badge: 'AI CODE DEBUGGING LAB',
    title: 'Real-Time Stack Trace Diagnostics & AST Repair.',
    subtitle:
      'Paste broken TypeScript, Java, or Python snippets into GTC’s glassmorphic sandbox to isolate root causes and benchmark optimized patches.',
    monolithTitle: 'CHAPTER II: ZERO-FRICTION DEBUG',
    monolithQuote:
      '“Every syntax trap and concurrency race condition decoded in milliseconds.”',
    monolithMetrics: [
      { label: 'LATENCY', value: '< 180ms' },
      { label: 'LANGUAGES', value: '12+ RUNTIMES' },
      { label: 'ACCURACY', value: '99.2%' }
    ],
    ctaPrimary: 'Test Live Snippet',
    ctaSecondary: 'View Architecture',
    accent: '#22d3ee'
  },
  {
    id: 'java-academy',
    index: '04',
    tag: 'CURRICULUM // 04',
    badge: '10-UNIT GAMIFIED JAVA ACADEMY',
    title: 'From JVM Bytecode Fundamentals to Concurrent Systems.',
    subtitle:
      'Bite-sized pre-lesson study notes paired with progressive interactive coding challenges engineered for lasting mastery.',
    monolithTitle: 'CHAPTER III: MASTERY BY DOING',
    monolithQuote:
      '“Ten structured units taking learners from Hello World to multi-threaded engines.”',
    monolithMetrics: [
      { label: 'CURRICULUM', value: '10 UNITS' },
      { label: 'CHALLENGES', value: '120+ LABS' },
      { label: 'COMPLETION', value: '4.9 / 5.0' }
    ],
    ctaPrimary: 'Start Unit 01',
    ctaSecondary: 'Syllabus Overview',
    accent: '#10b981'
  },
  {
    id: 'pulse-bot',
    index: '05',
    tag: 'AUTOMATION // 05',
    badge: 'GTC PULSE & EVENT ENGINE',
    title: '365 Days of Curated Engineering Lore & Tech Radar.',
    subtitle:
      'Automated curation engine tracking language release anniversaries, daily coding wisdom, and global developer hackathons.',
    monolithTitle: 'CHAPTER IV: ALWAYS-ON PULSE',
    monolithQuote:
      '“Keeping the GTC community synchronized with the heartbeat of modern computing.”',
    monolithMetrics: [
      { label: 'DAILY QUOTES', value: '365 CURATED' },
      { label: 'MILESTONES', value: 'AUTO-TRACKED' },
      { label: 'MODERATION', value: 'ADMIN QUEUE' }
    ],
    ctaPrimary: 'Launch GTC Portal',
    ctaSecondary: 'GitHub Repository',
    accent: '#34d399'
  }
];

function Architectural3DCanvas({ activeIndex }) {
  const canvasRef = useRef(null);
  const smoothSceneRef = useRef(activeIndex);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let time = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const render = () => {
      time += 0.015;
      smoothSceneRef.current += (activeIndex - smoothSceneRef.current) * 0.06;
      const s = smoothSceneRef.current;

      const w = window.innerWidth;
      const h = window.innerHeight;

      // Deep Cyber-Emerald Backdrop
      const bgGrad = ctx.createRadialGradient(
        w * 0.68,
        h * 0.35,
        40,
        w * 0.5,
        h * 0.5,
        Math.max(w, h) * 0.85
      );
      bgGrad.addColorStop(0, '#063326');
      bgGrad.addColorStop(0.45, '#031912');
      bgGrad.addColorStop(1, '#010806');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, w, h);

      // Undulating Silk-Wave Horizon
      const horizonY = h * 0.62;
      for (let layer = 0; layer < 4; layer++) {
        ctx.beginPath();
        ctx.moveTo(0, h);
        for (let x = 0; x <= w; x += 24) {
          const wave =
            Math.sin(x * 0.004 + time + layer * 0.9 + s * 0.7) * (18 + layer * 6) +
            Math.cos(x * 0.009 - time * 0.7) * 10;
          ctx.lineTo(x, horizonY - layer * 14 + wave);
        }
        ctx.lineTo(w, h);
        ctx.closePath();
        ctx.fillStyle = `rgba(16, 185, 129, ${0.035 + layer * 0.015})`;
        ctx.fill();
      }

      // Perspective Floor Grid
      ctx.save();
      ctx.strokeStyle = 'rgba(52, 211, 153, 0.14)';
      ctx.lineWidth = 1;
      const vanishX = w * 0.68 - s * 28;
      const vanishY = horizonY;

      for (let i = -10; i <= 10; i++) {
        ctx.beginPath();
        ctx.moveTo(vanishX + i * 35, vanishY);
        ctx.lineTo(vanishX + i * 190, h);
        ctx.stroke();
      }

      for (let r = 1; r <= 8; r++) {
        const progress = Math.pow(r / 8, 1.7);
        const y = vanishY + progress * (h - vanishY);
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
      ctx.restore();

      // Glowing Floor Circuit Conduits
      const circuitPaths = [
        [
          [w * 0.52, h],
          [w * 0.58, h * 0.78],
          [w * 0.68, h * 0.72]
        ],
        [
          [w * 0.88, h],
          [w * 0.8, h * 0.8],
          [w * 0.72, h * 0.72]
        ],
        [
          [w * 0.68, h],
          [w * 0.68, h * 0.74]
        ]
      ];

      circuitPaths.forEach((pts, idx) => {
        ctx.save();
        ctx.beginPath();
        pts.forEach(([px, py], i) => {
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        ctx.strokeStyle = idx === 2 ? 'rgba(34, 211, 238, 0.45)' : 'rgba(16, 185, 129, 0.35)';
        ctx.lineWidth = 2;
        ctx.shadowColor = '#10b981';
        ctx.shadowBlur = 12;
        ctx.stroke();
        ctx.restore();
      });

      // Right-Side 3D Glass Monolith & Rotating Geometric Emblem
      const centerX = w < 900 ? w * 0.5 : w * 0.72;
      const centerY = w < 900 ? h * 0.72 : h * 0.47;
      const floatY = Math.sin(time * 1.4) * 10;

      // Pedestal Glow
      const plinthGrad = ctx.createRadialGradient(
        centerX,
        centerY + 135,
        10,
        centerX,
        centerY + 135,
        170
      );
      plinthGrad.addColorStop(0, 'rgba(16, 185, 129, 0.35)');
      plinthGrad.addColorStop(1, 'rgba(16, 185, 129, 0)');
      ctx.fillStyle = plinthGrad;
      ctx.beginPath();
      ctx.ellipse(centerX, centerY + 135, 170, 34, 0, 0, Math.PI * 2);
      ctx.fill();

      // Rotating 3D Wireframe Polyhedron inside Glass Core
      ctx.save();
      ctx.translate(centerX, centerY + floatY);
      const rot = time * 0.65 + s * 1.1;
      const radius = w < 900 ? 64 : 92;

      // Outer Frosted Glass Hexagonal Monolith
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const angle = (Math.PI / 3) * i - Math.PI / 6;
        const px = Math.cos(angle) * (radius * 1.38);
        const py = Math.sin(angle) * (radius * 1.52);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      const glassFill = ctx.createLinearGradient(-radius, -radius * 1.4, radius, radius * 1.4);
      glassFill.addColorStop(0, 'rgba(16, 185, 129, 0.16)');
      glassFill.addColorStop(0.5, 'rgba(6, 40, 30, 0.38)');
      glassFill.addColorStop(1, 'rgba(34, 211, 238, 0.14)');
      ctx.fillStyle = glassFill;
      ctx.fill();
      ctx.strokeStyle = 'rgba(52, 211, 153, 0.55)';
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Inner 3D Rotating Vertices
      const vertices = [];
      for (let i = 0; i < 8; i++) {
        const theta = rot + (i * Math.PI) / 4;
        const yOff = i < 4 ? -radius * 0.48 : radius * 0.48;
        const x3d = Math.cos(theta) * radius * 0.78;
        const z3d = Math.sin(theta) * radius * 0.78;
        const scale = 240 / (240 + z3d);
        vertices.push([x3d * scale, yOff * scale]);
      }

      ctx.strokeStyle = '#22d3ee';
      ctx.lineWidth = 1.5;
      for (let i = 0; i < 4; i++) {
        const next = (i + 1) % 4;
        ctx.beginPath();
        ctx.moveTo(vertices[i][0], vertices[i][1]);
        ctx.lineTo(vertices[next][0], vertices[next][1]);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(vertices[i + 4][0], vertices[i + 4][1]);
        ctx.lineTo(vertices[next + 4][0], vertices[next + 4][1]);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(vertices[i][0], vertices[i][1]);
        ctx.lineTo(vertices[i + 4][0], vertices[i + 4][1]);
        ctx.stroke();
      }

      // Orbiting Satellites
      for (let orb = 0; orb < 3; orb++) {
        const orbAngle = time * (0.9 + orb * 0.25) + orb * 2.1;
        const ox = Math.cos(orbAngle) * (radius * 1.65);
        const oy = Math.sin(orbAngle) * (radius * 0.55);
        ctx.beginPath();
        ctx.arc(ox, oy, 4.5, 0, Math.PI * 2);
        ctx.fillStyle = orb === 1 ? '#22d3ee' : '#34d399';
        ctx.shadowColor = '#34d399';
        ctx.shadowBlur = 10;
        ctx.fill();
      }

      ctx.restore();

      animationFrameId = requestAnimationFrame(render);
    };

    render();
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
    };
  }, [activeIndex]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
    />
  );
}

export default function GTCLandingPage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeModal, setActiveModal] = useState(null); // 'ceo' | 'story' | 'snippet'
  const [snippetCode, setSnippetCode] = useState(
    `public class GTCConcurrentEngine {
  public static void main(String[] args) {
    System.out.println("GTC Edge Node: ONLINE");
  }
}`
  );
  const [snippetOutput, setSnippetOutput] = useState(
    '[OK] Compiled in 42ms — Zero memory leaks detected.'
  );

  const nextSlide = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % SCENES.length);
    setProgress(0);
  }, []);

  const prevSlide = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + SCENES.length) % SCENES.length);
    setProgress(0);
  }, []);

  // 15-Second Automatic Hands-Free Progression
  useEffect(() => {
    if (isPaused || activeModal) return;
    const tickMs = 100;
    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + (tickMs / SLIDE_DURATION_MS) * 100;
        if (next >= 100) {
          setActiveIndex((idx) => (idx + 1) % SCENES.length);
          return 0;
        }
        return next;
      });
    }, tickMs);

    return () => clearInterval(timer);
  }, [isPaused, activeModal]);

  // Keyboard Navigation
  useEffect(() => {
    const onKeyDown = (e) => {
      if (activeModal) {
        if (e.key === 'Escape') setActiveModal(null);
        return;
      }
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [nextSlide, prevSlide, activeModal]);

  const currentScene = SCENES[activeIndex];
  const secondsLeft = Math.max(
    1,
    Math.ceil(((100 - progress) / 100) * (SLIDE_DURATION_MS / 1000))
  );

  const handlePrimaryAction = () => {
    if (currentScene.id === 'ceo') setActiveModal('ceo');
    else if (currentScene.id === 'ai-lab' || currentScene.id === 'java-academy')
      setActiveModal('snippet');
    else setActiveModal('story');
  };

  return (
    <div className="relative min-h-screen w-full text-emerald-50 font-sans overflow-hidden select-none">
      <Architectural3DCanvas activeIndex={activeIndex} />

      {/* Top Navigation Bar */}
      <header className="relative z-20 flex items-center justify-between px-6 md:px-12 py-5 border-b border-emerald-500/15 bg-[#020c09]/65 backdrop-blur-xl">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-cyan-400 p-[1px] shadow-lg shadow-emerald-500/25">
            <div className="w-full h-full rounded-xl bg-[#031610] flex items-center justify-center font-mono font-bold text-emerald-300 tracking-tighter">
              GTC
            </div>
          </div>
          <div>
            <div className="font-bold tracking-wide text-sm md:text-base text-white flex items-center gap-2">
              GLOBALTECCOMPANY
              <span className="hidden sm:inline-flex items-center px-2 py-0.5 text-[10px] font-mono rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-400/30">
                v2.6 EDGE
              </span>
            </div>
            <p className="text-[11px] font-mono text-emerald-300/70">
              globalteccompany.vercel.app
            </p>
          </div>
        </div>

        <nav className="hidden lg:flex items-center gap-7 text-sm text-emerald-100/80">
          {SCENES.map((scene, idx) => (
            <button
              key={scene.id}
              onClick={() => {
                setActiveIndex(idx);
                setProgress(0);
              }}
              className={`transition-colors cursor-pointer ${
                idx === activeIndex
                  ? 'text-emerald-300 font-semibold'
                  : 'hover:text-white text-emerald-100/65'
              }`}
            >
              {scene.id === 'ceo'
                ? 'CEO Emilio Munene'
                : scene.id === 'ai-lab'
                ? 'AI Debug Lab'
                : scene.id === 'java-academy'
                ? 'Java Academy'
                : scene.id === 'pulse-bot'
                ? 'GTC Pulse'
                : 'Overview'}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setActiveModal('ceo')}
            className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-mono bg-emerald-950/80 hover:bg-emerald-900/80 text-emerald-200 border border-emerald-500/30 transition cursor-pointer"
          >
            <User className="w-3.5 h-3.5 text-emerald-400" />
            CEO Profile
          </button>
          <button
            onClick={() => setActiveModal('snippet')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs md:text-sm font-semibold bg-gradient-to-r from-emerald-500 to-cyan-400 text-[#02120d] shadow-lg shadow-emerald-500/25 hover:brightness-110 transition cursor-pointer"
          >
            Launch Portal
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Main Architectural Stage */}
      <main className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 pt-10 pb-28 min-h-[calc(100vh-84px)] grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left Narrative Column */}
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-400/30 backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-emerald-300" />
            <span className="text-xs font-mono tracking-wider text-emerald-200">
              {currentScene.badge}
            </span>
          </div>

          {/* Inline App Pill */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-2xl bg-[#041f17]/80 border border-emerald-400/25 backdrop-blur-md ml-0 sm:ml-3">
            <Terminal className="w-4 h-4 text-emerald-400" />
            <Cpu className="w-4 h-4 text-cyan-300" />
            <Code2 className="w-4 h-4 text-emerald-300" />
            <Bot className="w-4 h-4 text-cyan-400" />
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-bold tracking-tight leading-[1.1] text-white">
            {currentScene.title}
          </h1>

          <p className="text-base sm:text-lg text-emerald-100/75 max-w-2xl leading-relaxed">
            {currentScene.subtitle}
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              onClick={handlePrimaryAction}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl font-semibold text-sm bg-gradient-to-r from-emerald-400 via-emerald-500 to-cyan-400 text-[#02130e] shadow-xl shadow-emerald-500/25 hover:scale-[1.02] transition cursor-pointer"
            >
              {currentScene.ctaPrimary}
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <button
              onClick={() =>
                setActiveModal(currentScene.id === 'ceo' ? 'ceo' : 'story')
              }
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl font-medium text-sm bg-emerald-950/60 hover:bg-emerald-900/70 text-emerald-100 border border-emerald-400/30 backdrop-blur-md transition cursor-pointer"
            >
              {currentScene.ctaSecondary}
            </button>
          </div>
        </div>

        {/* Right Etched Glass Monolith Card */}
        <div className="lg:col-span-5">
          <div className="relative rounded-3xl p-6 sm:p-8 bg-[#041d15]/65 border border-emerald-400/35 backdrop-blur-2xl shadow-[0_0_60px_rgba(16,185,129,0.16)]">
            <div className="flex items-center justify-between pb-4 mb-5 border-b border-emerald-400/20">
              <span className="text-xs font-mono tracking-widest text-emerald-300">
                {currentScene.tag}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-cyan-300">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                GLASS MONOLITH
              </span>
            </div>

            <h2 className="text-lg font-mono font-semibold text-emerald-200 mb-3">
              {currentScene.monolithTitle}
            </h2>

            <blockquote className="text-sm sm:text-base italic text-emerald-50/90 bg-emerald-950/50 border-l-2 border-emerald-400 pl-4 py-3 rounded-r-xl mb-6">
              {currentScene.monolithQuote}
            </blockquote>

            {/* Etched Metrics Grid */}
            <div className="grid grid-cols-3 gap-3 mb-6">
              {currentScene.monolithMetrics.map((m) => (
                <div
                  key={m.label}
                  className="p-3 rounded-2xl bg-[#02120d]/75 border border-emerald-500/20"
                >
                  <div className="text-[10px] font-mono text-emerald-300/70">
                    {m.label}
                  </div>
                  <div className="text-xs sm:text-sm font-bold font-mono text-white mt-1">
                    {m.value}
                  </div>
                </div>
              ))}
            </div>

            {/* Founder Signature Strip */}
            <div className="flex items-center justify-between pt-4 border-t border-emerald-400/20">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-emerald-500 to-cyan-400 flex items-center justify-center text-[#02130e] font-bold text-xs">
                  EM
                </div>
                <div>
                  <div className="text-xs font-semibold text-white">
                    Emilio Munene
                  </div>
                  <div className="text-[11px] font-mono text-emerald-300/75">
                    Founder &amp; CEO, GTC
                  </div>
                </div>
              </div>
              <button
                onClick={() => setActiveModal('ceo')}
                className="text-xs font-mono text-cyan-300 hover:text-cyan-200 underline underline-offset-4 cursor-pointer"
              >
                Dossier &rarr;
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Bottom Auto-Slide Telemetry & Controls */}
      <footer className="fixed bottom-0 inset-x-0 z-20 px-6 md:px-12 py-4 bg-[#020c09]/80 backdrop-blur-xl border-t border-emerald-500/15">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* 15s Progress Bar */}
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={() => setIsPaused((p) => !p)}
              className="p-2 rounded-xl bg-emerald-950/90 border border-emerald-400/30 text-emerald-300 hover:bg-emerald-900 transition cursor-pointer"
              title={isPaused ? 'Resume 15s Auto-Slide' : 'Pause Auto-Slide'}
            >
              {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
            </button>
            <div className="flex-1 sm:w-56">
              <div className="flex justify-between text-[11px] font-mono text-emerald-300/80 mb-1">
                <span>{isPaused ? 'AUTO-ADVANCE PAUSED' : 'NEXT SCENE IN'}</span>
                <span>{isPaused ? 'MANUAL' : `${secondsLeft}s`}</span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-emerald-950 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-emerald-400 to-cyan-400 transition-all duration-100"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>

          {/* Scene Dots & Arrows */}
          <div className="flex items-center gap-3">
            <button
              onClick={prevSlide}
              className="p-2 rounded-xl bg-emerald-950/80 border border-emerald-500/25 text-emerald-200 hover:border-emerald-400 transition cursor-pointer"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2">
              {SCENES.map((s, idx) => (
                <button
                  key={s.id}
                  onClick={() => {
                    setActiveIndex(idx);
                    setProgress(0);
                  }}
                  className={`h-2.5 rounded-full transition-all cursor-pointer ${
                    idx === activeIndex
                      ? 'w-8 bg-emerald-400'
                      : 'w-2.5 bg-emerald-700/60 hover:bg-emerald-500'
                  }`}
                  aria-label={`Slide ${idx + 1}`}
                />
              ))}
            </div>

            <span className="text-xs font-mono text-emerald-300 ml-1">
              {currentScene.index} / 0{SCENES.length}
            </span>

            <button
              onClick={nextSlide}
              className="p-2 rounded-xl bg-emerald-950/80 border border-emerald-500/25 text-emerald-200 hover:border-emerald-400 transition cursor-pointer"
              aria-label="Next slide"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </footer>

      {/* Interactive Modals (CEO Portfolio / Full GTC Story / Live Sandbox) */}
      {activeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-lg">
          <div className="relative w-full max-w-2xl rounded-3xl bg-[#031912] border border-emerald-400/40 p-6 sm:p-8 shadow-2xl">
            <button
              onClick={() => setActiveModal(null)}
              className="absolute top-5 right-5 p-2 rounded-xl bg-emerald-950 text-emerald-300 hover:text-white border border-emerald-500/30 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {activeModal === 'ceo' && (
              <div className="space-y-5">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-400 to-cyan-400 flex items-center justify-center text-[#02120d] font-bold text-xl">
                    EM
                  </div>
                  <div>
                    <span className="text-xs font-mono text-emerald-300">
                      EXECUTIVE PORTFOLIO
                    </span>
                    <h3 className="text-2xl font-bold text-white">
                      Emilio Munene
                    </h3>
                    <p className="text-sm text-emerald-200/80">
                      Founder &amp; Chief Executive Officer — Globalteccompany (GTC)
                    </p>
                  </div>
                </div>

                <p className="text-sm text-emerald-100/80 leading-relaxed">
                  Based in Nairobi, Kenya, Emilio Munene leads product engineering and platform architecture at Globalteccompany (GTC). His work spans full-stack TypeScript web systems, interactive Java curricula, defensive web security auditing, and AI-powered developer workflows.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="p-3.5 rounded-2xl bg-emerald-950/60 border border-emerald-500/25">
                    <Layers className="w-4 h-4 text-emerald-400 mb-1.5" />
                    <div className="text-xs font-bold text-white">GTC Platform</div>
                    <div className="text-[11px] text-emerald-200/70">
                      TypeScript, React, Supabase &amp; Edge Infrastructure
                    </div>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-emerald-950/60 border border-emerald-500/25">
                    <ShieldCheck className="w-4 h-4 text-cyan-400 mb-1.5" />
                    <div className="text-xs font-bold text-white">Security &amp; Perf</div>
                    <div className="text-[11px] text-emerald-200/70">
                      k6 Load Testing &amp; Defensive Web Auditing
                    </div>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-emerald-950/60 border border-emerald-500/25">
                    <Award className="w-4 h-4 text-emerald-300 mb-1.5" />
                    <div className="text-xs font-bold text-white">CS &amp; EdTech</div>
                    <div className="text-[11px] text-emerald-200/70">
                      10-Unit Gamified Java &amp; AI Debugging Labs
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href="https://globalteccompany.vercel.app"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-emerald-500 text-[#02120d]"
                  >
                    <Globe className="w-3.5 h-3.5" />
                    Live Platform
                  </a>
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono bg-emerald-950 text-emerald-200 border border-emerald-500/30"
                  >
                    <Github className="w-3.5 h-3.5" />
                    GitHub
                  </a>
                  <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono bg-emerald-950 text-emerald-200 border border-emerald-500/30">
                    <Mail className="w-3.5 h-3.5" />
                    ceo@globalteccompany.com
                  </span>
                </div>
              </div>
            )}

            {activeModal === 'story' && (
              <div className="space-y-4">
                <span className="text-xs font-mono text-emerald-300">
                  THE GTC CHRONICLE
                </span>
                <h3 className="text-2xl font-bold text-white">
                  Building Globalteccompany from First Principles
                </h3>
                <p className="text-sm text-emerald-100/80 leading-relaxed">
                  Globalteccompany (GTC) started with a clear thesis: technical education should feel like stepping into a high-craft engineering cockpit rather than reading static walls of text.
                </p>
                <p className="text-sm text-emerald-100/80 leading-relaxed">
                  Under the leadership of Founder &amp; CEO Emilio Munene, GTC unifies a 10-unit gamified Java curriculum, an AI Code Debugging Lab, and automated community intelligence into a resilient, edge-deployed platform tested up to 250+ concurrent virtual users.
                </p>
              </div>
            )}

            {activeModal === 'snippet' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-cyan-300">
                    GTC INTERACTIVE SANDBOX PREVIEW
                  </span>
                  <ExternalLink className="w-4 h-4 text-emerald-400" />
                </div>
                <h3 className="text-xl font-bold text-white">
                  AI Code Debugging &amp; Java Lab
                </h3>
                <textarea
                  value={snippetCode}
                  onChange={(e) => setSnippetCode(e.target.value)}
                  rows={5}
                  className="w-full rounded-2xl bg-[#010b08] border border-emerald-500/30 p-4 font-mono text-xs text-emerald-200 focus:outline-none focus:border-emerald-400"
                />
                <div className="flex items-center justify-between gap-3">
                  <div className="text-xs font-mono text-emerald-300 bg-emerald-950/70 px-3 py-2 rounded-xl border border-emerald-500/20 flex-1">
                    {snippetOutput}
                  </div>
                  <button
                    onClick={() =>
                      setSnippetOutput(
                        `[VERIFIED ${new Date().toLocaleTimeString()}] AST clean — Ready for GTC Edge execution.`
                      )
                    }
                    className="px-4 py-2 rounded-xl text-xs font-semibold bg-emerald-400 text-[#02120d] cursor-pointer"
                  >
                    Run Diagnostics
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
