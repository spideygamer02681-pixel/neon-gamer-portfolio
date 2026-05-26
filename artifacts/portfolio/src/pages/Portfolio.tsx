import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { Gamepad2, Code2, Monitor, Mail, Send, Terminal, Cpu, Menu, X, ChevronRight, ExternalLink, Copy, Check, ArrowUp, Sun, Moon, Trophy, Zap, Clock, Palette, Star, Rocket, Eye, Download } from "lucide-react";
import { useState, useEffect, useRef, useCallback, FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { SiGithub, SiInstagram, SiGmail } from "react-icons/si";

const EMAIL = "Spideygamer02681@gmail.com";
const SITE_URL = "https://neon-gamer-portfolio--spideygamer0268.replit.app";

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

const testimonials = [
  {
    name: "Rahul Sharma",
    role: "Gaming Community Leader",
    avatar: "RS",
    color: "from-primary to-cyan-400",
    quote: "Spidey Gamer ne mera gaming website itna amazing banaya! Dark neon look bilkul waisa tha jo main chahta tha. Kaam bahut fast aur professional tha.",
  },
  {
    name: "Aryan Singh",
    role: "YouTube Content Creator",
    avatar: "AS",
    color: "from-purple-400 to-pink-400",
    quote: "Maine apna channel ka thumbnail page design karwaya — results dekh ke dang reh gaya! Creativity aur speed dono top level. Highly recommend!",
  },
  {
    name: "Priya Verma",
    role: "Startup Founder",
    avatar: "PV",
    color: "from-yellow-400 to-orange-400",
    quote: "Our landing page UI was designed by Spidey and it looks absolutely stunning. Very responsive and clean. Our conversion rate increased after the redesign!",
  },
  {
    name: "Dev Patel",
    role: "Esports Team Captain",
    avatar: "DP",
    color: "from-green-400 to-primary",
    quote: "Ekdum fire design! Our esports team page ka UI level up ho gaya. Login page ka glassmorphism effect toh koi beat nahi kar sakta. 10/10!",
  },
];

const skills = [
  { name: "HTML", icon: <Code2 className="w-8 h-8" />, level: 75, color: "from-orange-400 to-orange-500", label: "Intermediate" },
  { name: "CSS", icon: <Monitor className="w-8 h-8" />, level: 70, color: "from-blue-400 to-primary", label: "Intermediate" },
  { name: "JavaScript", icon: <Terminal className="w-8 h-8" />, level: 50, color: "from-yellow-400 to-yellow-500", label: "Learning" },
  { name: "UI Design", icon: <Gamepad2 className="w-8 h-8" />, level: 80, color: "from-primary to-cyan-300", label: "Advanced" },
  { name: "Figma", icon: <Cpu className="w-8 h-8" />, level: 65, color: "from-purple-400 to-pink-400", label: "Intermediate" },
];

const projects = [
  {
    title: "Gaming Website",
    description: "A dark-themed gaming hub for tracking scores and connecting with players. Fully responsive UI with animated elements.",
    tags: ["HTML", "CSS", "JS"],
    number: "01",
  },
  {
    title: "Portfolio Website",
    description: "An electric personal portfolio featuring smooth scroll animations and glowing effects. Built for speed and impact.",
    tags: ["UI Design", "Figma", "CSS"],
    number: "02",
  },
  {
    title: "Login Page UI",
    description: "A cinematic login interface designed for an elite gaming client. Glassmorphism meets neon aesthetics.",
    tags: ["HTML", "CSS"],
    number: "03",
  },
];

const achievements = [
  {
    icon: <Trophy className="w-7 h-7" />,
    title: "Code Warrior",
    stat: "3 Projects Built",
    desc: "Deployed real-world web projects from scratch",
    color: "from-yellow-500/20 to-yellow-500/5",
    border: "hover:border-yellow-400/50",
    glow: "hover:shadow-[0_0_25px_rgba(234,179,8,0.3)]",
    badge: "GOLD",
  },
  {
    icon: <Zap className="w-7 h-7" />,
    title: "Speed Learner",
    stat: "3 Languages",
    desc: "Mastering HTML, CSS & JavaScript simultaneously",
    color: "from-primary/20 to-primary/5",
    border: "hover:border-primary/50",
    glow: "hover:shadow-[0_0_25px_rgba(0,212,255,0.3)]",
    badge: "CYBER",
  },
  {
    icon: <Clock className="w-7 h-7" />,
    title: "Night Owl Coder",
    stat: "100+ Hours",
    desc: "Grinding code when the world sleeps",
    color: "from-purple-500/20 to-purple-500/5",
    border: "hover:border-purple-400/50",
    glow: "hover:shadow-[0_0_25px_rgba(168,85,247,0.3)]",
    badge: "ELITE",
  },
  {
    icon: <Palette className="w-7 h-7" />,
    title: "Design Ninja",
    stat: "UI Specialist",
    desc: "Crafting pixel-perfect interfaces in Figma",
    color: "from-pink-500/20 to-pink-500/5",
    border: "hover:border-pink-400/50",
    glow: "hover:shadow-[0_0_25px_rgba(236,72,153,0.3)]",
    badge: "RARE",
  },
  {
    icon: <Gamepad2 className="w-7 h-7" />,
    title: "Gaming Legend",
    stat: "1000+ Hours",
    desc: "Elite gamer with an eye for immersive design",
    color: "from-green-500/20 to-green-500/5",
    border: "hover:border-green-400/50",
    glow: "hover:shadow-[0_0_25px_rgba(34,197,94,0.3)]",
    badge: "LEGEND",
  },
  {
    icon: <Rocket className="w-7 h-7" />,
    title: "Rising Dev",
    stat: "Future is Now",
    desc: "On the path to becoming a full-stack developer",
    color: "from-orange-500/20 to-orange-500/5",
    border: "hover:border-orange-400/50",
    glow: "hover:shadow-[0_0_25px_rgba(249,115,22,0.3)]",
    badge: "EPIC",
  },
];

const TYPING_PHRASES = [
  "Future Web Developer",
  "UI Designer",
  "Gaming Enthusiast",
  "Creative Coder",
];

function useTypingEffect(phrases: string[], speed = 80, pause = 1800) {
  const [displayed, setDisplayed] = useState("");
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = phrases[phraseIdx];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && charIdx < current.length) {
      timeout = setTimeout(() => setCharIdx((c) => c + 1), speed);
    } else if (!deleting && charIdx === current.length) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && charIdx > 0) {
      timeout = setTimeout(() => setCharIdx((c) => c - 1), speed / 2);
    } else if (deleting && charIdx === 0) {
      setDeleting(false);
      setPhraseIdx((i) => (i + 1) % phrases.length);
    }

    setDisplayed(current.slice(0, charIdx));
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, phraseIdx, phrases, speed, pause]);

  return displayed;
}

function StarsBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let w = window.innerWidth;
    let h = window.innerHeight;

    canvas.width = w;
    canvas.height = h;

    const stars = Array.from({ length: 180 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.4 + 0.2,
      opacity: Math.random(),
      speed: Math.random() * 0.3 + 0.05,
      twinkleSpeed: Math.random() * 0.02 + 0.005,
      twinkleDir: Math.random() > 0.5 ? 1 : -1,
    }));

    function draw() {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, w, h);
      for (const s of stars) {
        s.opacity += s.twinkleSpeed * s.twinkleDir;
        if (s.opacity >= 1 || s.opacity <= 0.1) s.twinkleDir *= -1;
        s.y -= s.speed;
        if (s.y < 0) { s.y = h; s.x = Math.random() * w; }

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 212, 255, ${s.opacity * 0.7})`;
        ctx.fill();

        if (s.r > 1) {
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r * 2, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(0, 212, 255, ${s.opacity * 0.1})`;
          ctx.fill();
        }
      }
      animId = requestAnimationFrame(draw);
    }

    draw();

    const handleResize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      if (canvas) { canvas.width = w; canvas.height = h; }
    };
    window.addEventListener("resize", handleResize);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ opacity: 0.6 }}
    />
  );
}

function MouseGlow() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      if (glowRef.current) {
        glowRef.current.style.left = `${e.clientX}px`;
        glowRef.current.style.top = `${e.clientY}px`;
      }
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <div
      ref={glowRef}
      className="fixed pointer-events-none z-10 -translate-x-1/2 -translate-y-1/2"
      style={{
        width: 400,
        height: 400,
        background: "radial-gradient(circle, rgba(0,212,255,0.08) 0%, transparent 70%)",
        transition: "left 0.08s ease-out, top 0.08s ease-out",
      }}
    />
  );
}

function LoadingScreen({ onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          setTimeout(onDone, 300);
          return 100;
        }
        return p + Math.random() * 12 + 3;
      });
    }, 80);
    return () => clearInterval(interval);
  }, [onDone]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] bg-background flex flex-col items-center justify-center gap-8"
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
    >
      <StarsBackground />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center relative z-10"
      >
        <div className="font-display text-6xl font-black text-primary neon-text mb-2 tracking-widest">SG</div>
        <div className="font-mono text-xs text-muted-foreground tracking-[0.3em] uppercase">Initializing Systems</div>
      </motion.div>

      <div className="relative z-10 w-64">
        <div className="h-[2px] bg-border/30 w-full rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-primary"
            style={{ width: `${Math.min(progress, 100)}%`, boxShadow: "0 0 10px rgba(0,212,255,0.8)" }}
            transition={{ ease: "easeOut" }}
          />
        </div>
        <div className="flex justify-between mt-2">
          <span className="font-mono text-xs text-primary/60">LOADING</span>
          <span className="font-mono text-xs text-primary">{Math.min(Math.round(progress), 100)}%</span>
        </div>
      </div>

      <motion.div
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="relative z-10 flex gap-1.5"
      >
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="w-1.5 h-1.5 rounded-full bg-primary"
            animate={{ scale: [1, 1.5, 1] }}
            transition={{ duration: 0.8, delay: i * 0.2, repeat: Infinity }}
          />
        ))}
      </motion.div>
    </motion.div>
  );
}

function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  return (
    <motion.div
      style={{ scaleX: scrollYProgress, transformOrigin: "left" }}
      className="fixed top-0 left-0 right-0 h-[3px] z-[100] bg-primary"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.5 }}
    >
      <div className="absolute inset-0 bg-primary blur-[3px] opacity-70" />
    </motion.div>
  );
}

function CopyLinkButton() {
  const [copied, setCopied] = useState(false);
  const [hovered, setHovered] = useState(false);
  const siteUrl = SITE_URL;

  const handleCopy = () => {
    navigator.clipboard.writeText(siteUrl).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2">
      {/* URL tooltip */}
      <AnimatePresence>
        {(hovered || copied) && (
          <motion.div
            key="tooltip"
            initial={{ opacity: 0, y: 8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="bg-background border border-primary/50 px-3 py-2 shadow-[0_0_20px_rgba(0,212,255,0.2)] max-w-[260px]"
          >
            <p className="font-mono text-[10px] text-muted-foreground mb-0.5 uppercase tracking-wider">Your Website Link</p>
            <p className="font-mono text-xs text-primary break-all leading-snug">{siteUrl}</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Button */}
      <motion.button
        onClick={handleCopy}
        onHoverStart={() => setHovered(true)}
        onHoverEnd={() => setHovered(false)}
        data-testid="button-copy-link"
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.2, duration: 0.5 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="flex items-center gap-2 px-4 py-3 bg-background border border-primary/50 text-primary font-mono text-sm tracking-wider shadow-[0_0_20px_rgba(0,212,255,0.2)] hover:shadow-[0_0_30px_rgba(0,212,255,0.5)] hover:bg-primary/10 transition-all duration-300"
      >
        <AnimatePresence mode="wait">
          {copied ? (
            <motion.span
              key="check"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              className="flex items-center gap-2 text-green-400"
            >
              <Check className="w-4 h-4" />
              Copied!
            </motion.span>
          ) : (
            <motion.span
              key="copy"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              className="flex items-center gap-2"
            >
              <Copy className="w-4 h-4" />
              Copy Link
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
}

function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          key="back-to-top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          data-testid="button-back-to-top"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          whileHover={{ scale: 1.1, y: -3 }}
          whileTap={{ scale: 0.9 }}
          transition={{ duration: 0.25 }}
          className="fixed bottom-6 right-36 z-50 w-12 h-12 flex items-center justify-center bg-background border border-primary/50 text-primary shadow-[0_0_20px_rgba(0,212,255,0.2)] hover:shadow-[0_0_30px_rgba(0,212,255,0.5)] hover:bg-primary/10 transition-colors duration-300"
        >
          <ArrowUp className="w-5 h-5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

function VisitorCounter() {
  const [count, setCount] = useState<number | null>(null);
  const [displayCount, setDisplayCount] = useState(0);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch("https://api.counterapi.dev/v1/spidey-gamer-portfolio/visits/up")
      .then((res) => res.json())
      .then((data) => setCount(data.count))
      .catch(() => setError(true));
  }, []);

  useEffect(() => {
    if (count === null) return;
    const duration = 1200;
    const steps = 40;
    const increment = count / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= count) {
        setDisplayCount(count);
        clearInterval(timer);
      } else {
        setDisplayCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [count]);

  const digits = String(error ? "---" : count === null ? "..." : displayCount).padStart(6, "0");

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="flex flex-col items-center gap-3 my-6"
    >
      <div className="flex items-center gap-2 text-muted-foreground/50">
        <Eye className="w-3.5 h-3.5" />
        <span className="font-mono text-[10px] tracking-[0.25em] uppercase">Total Visitors</span>
      </div>

      {/* Digit display */}
      <div className="flex items-center gap-1">
        {digits.split("").map((d, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            className={`w-8 h-10 flex items-center justify-center border font-mono text-lg font-bold tracking-tight
              ${d === "." || d === "-"
                ? "border-border/20 text-muted-foreground/30"
                : "border-primary/30 bg-primary/5 text-primary shadow-[0_0_10px_rgba(0,212,255,0.15)]"
              }`}
          >
            {d}
          </motion.div>
        ))}
      </div>

      {/* Pulsing status dot */}
      <div className="flex items-center gap-1.5">
        <motion.div
          animate={{ opacity: [1, 0.3, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-1.5 h-1.5 rounded-full bg-green-400"
        />
        <span className="font-mono text-[10px] text-muted-foreground/30 tracking-wider">LIVE</span>
      </div>
    </motion.div>
  );
}

function smoothScrollTo(id: string) {
  const el = document.querySelector(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

function ContactForm() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [focused, setFocused] = useState<string | null>(null);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!formData.name.trim()) e.name = "Name required";
    if (!formData.email.trim()) e.email = "Email required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) e.email = "Invalid email";
    if (!formData.message.trim()) e.message = "Message required";
    else if (formData.message.trim().length < 10) e.message = "Too short (min 10 chars)";
    return e;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setErrors({});
    setStatus("sending");
    const subject = encodeURIComponent(`Message from ${formData.name} via Portfolio`);
    const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`);
    setTimeout(() => {
      window.open(`mailto:${EMAIL}?subject=${subject}&body=${body}`, "_blank");
      setStatus("sent");
      setFormData({ name: "", email: "", message: "" });
    }, 800);
  };

  const field = (key: keyof typeof formData, label: string, type = "text", rows?: number) => (
    <div className="relative">
      <label className={`absolute left-3 font-mono text-xs tracking-widest uppercase transition-all duration-200 pointer-events-none ${
        focused === key || formData[key]
          ? "-top-2.5 text-[10px] text-primary bg-card px-1"
          : "top-3 text-muted-foreground/60"
      }`}>{label}</label>
      {rows ? (
        <textarea
          rows={rows}
          value={formData[key]}
          onChange={(e) => setFormData(p => ({ ...p, [key]: e.target.value }))}
          onFocus={() => setFocused(key)}
          onBlur={() => setFocused(null)}
          className={`w-full bg-background/60 border px-3 pt-4 pb-3 font-mono text-sm text-foreground outline-none resize-none transition-all duration-200 ${
            errors[key] ? "border-red-500/70" : focused === key ? "border-primary shadow-[0_0_12px_rgba(0,212,255,0.2)]" : "border-border/50 hover:border-border"
          }`}
        />
      ) : (
        <input
          type={type}
          value={formData[key]}
          onChange={(e) => setFormData(p => ({ ...p, [key]: e.target.value }))}
          onFocus={() => setFocused(key)}
          onBlur={() => setFocused(null)}
          className={`w-full bg-background/60 border px-3 pt-4 pb-2 font-mono text-sm text-foreground outline-none transition-all duration-200 ${
            errors[key] ? "border-red-500/70" : focused === key ? "border-primary shadow-[0_0_12px_rgba(0,212,255,0.2)]" : "border-border/50 hover:border-border"
          }`}
        />
      )}
      <AnimatePresence>
        {errors[key] && (
          <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className="text-red-400 text-[11px] font-mono mt-1 ml-1">⚠ {errors[key]}</motion.p>
        )}
      </AnimatePresence>
    </div>
  );

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="bg-card border border-card-border p-8 space-y-6 relative overflow-hidden"
    >
      {/* Corner accent */}
      <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-primary/60" />
      <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-primary/60" />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {field("name", "Your Name")}
        {field("email", "Your Email", "email")}
      </div>
      {field("message", "Your Message", "text", 5)}

      <AnimatePresence mode="wait">
        {status === "sent" ? (
          <motion.div
            key="sent"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center justify-center gap-3 py-4 border border-green-500/40 bg-green-500/10 text-green-400 font-mono text-sm tracking-widest"
          >
            <Check className="w-5 h-5" />
            TRANSMISSION SENT — CHECK YOUR EMAIL APP
          </motion.div>
        ) : (
          <motion.button
            key="btn"
            type="submit"
            disabled={status === "sending"}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full h-14 bg-primary text-primary-foreground font-display text-base tracking-widest uppercase flex items-center justify-center gap-3 hover:bg-primary/90 transition-all duration-300 hover:shadow-[0_0_25px_rgba(0,212,255,0.4)] disabled:opacity-60"
          >
            {status === "sending" ? (
              <>
                <motion.div animate={{ rotate: 360 }} transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                  className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full" />
                Sending...
              </>
            ) : (
              <><Send className="w-4 h-4" /> Send Transmission</>
            )}
          </motion.button>
        )}
      </AnimatePresence>
    </motion.form>
  );
}

export default function Portfolio() {
  const [loaded, setLoaded] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All");
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem("sg-theme");
    return saved ? saved === "dark" : true;
  });
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, 300]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const typedText = useTypingEffect(TYPING_PHRASES);
  const handleDone = useCallback(() => setLoaded(true), []);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("sg-theme", isDark ? "dark" : "light");
  }, [isDark]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <AnimatePresence>
        {!loaded && <LoadingScreen key="loader" onDone={handleDone} />}
      </AnimatePresence>

      <div className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-primary selection:text-primary-foreground">
        <ScrollProgressBar />
        <StarsBackground />
        <MouseGlow />

        {/* Background Effects */}
        <div className="fixed inset-0 z-[1] pointer-events-none">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,212,255,0.03)_0%,transparent_70%)]"></div>
          <div className="absolute top-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>
          <div className="absolute bottom-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/20 to-transparent"></div>
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#00d4ff05_1px,transparent_1px),linear-gradient(to_bottom,#00d4ff05_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
        </div>

        {/* Navbar */}
        <nav className={`fixed top-0 w-full z-50 transition-all duration-300 border-b border-transparent ${isScrolled ? "bg-background/80 backdrop-blur-md border-border/50 py-3 shadow-lg shadow-primary/5" : "bg-transparent py-5"}`}>
          <div className="container mx-auto px-6 flex items-center justify-between">
            <a
              href="#"
              onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}
              className="font-display text-2xl font-bold tracking-wider text-primary neon-text flex items-center gap-2"
            >
              <Terminal className="w-6 h-6" />
              SG
              <span className="relative flex h-2 w-2 ml-0.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500 shadow-[0_0_5px_rgba(34,197,94,0.9)]"></span>
              </span>
            </a>

            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); smoothScrollTo(link.href); }}
                  className="text-sm font-medium tracking-wide text-muted-foreground hover:text-primary transition-colors duration-300 relative group"
                >
                  {link.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-primary group-hover:w-full transition-all duration-300" />
                </a>
              ))}
            </div>

            {/* Theme toggle */}
            <motion.button
              data-testid="button-theme-toggle"
              onClick={() => setIsDark(!isDark)}
              whileHover={{ scale: 1.1, rotate: 15 }}
              whileTap={{ scale: 0.9 }}
              className="w-9 h-9 flex items-center justify-center border border-border/50 bg-background/50 text-muted-foreground hover:text-primary hover:border-primary/50 hover:shadow-[0_0_15px_rgba(0,212,255,0.3)] transition-all duration-300"
              title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              <AnimatePresence mode="wait">
                {isDark ? (
                  <motion.span key="sun" initial={{ opacity: 0, rotate: -90 }} animate={{ opacity: 1, rotate: 0 }} exit={{ opacity: 0, rotate: 90 }} transition={{ duration: 0.2 }}>
                    <Sun className="w-4 h-4" />
                  </motion.span>
                ) : (
                  <motion.span key="moon" initial={{ opacity: 0, rotate: 90 }} animate={{ opacity: 1, rotate: 0 }} exit={{ opacity: 0, rotate: -90 }} transition={{ duration: 0.2 }}>
                    <Moon className="w-4 h-4" />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>

            <button
              data-testid="button-mobile-menu"
              className="md:hidden text-foreground hover:text-primary transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>

          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="md:hidden absolute top-full left-0 w-full bg-background/95 backdrop-blur-xl border-b border-border/50 py-4 px-6 flex flex-col gap-4"
              >
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); smoothScrollTo(link.href); setMobileMenuOpen(false); }}
                    className="text-lg font-medium text-foreground hover:text-primary transition-colors py-2 border-b border-border/30"
                  >
                    {link.name}
                  </a>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </nav>

        {/* Hero Section */}
        <section className="relative min-h-[100dvh] flex items-center justify-center pt-20 z-10">
          <motion.div style={{ y, opacity }} className="absolute inset-0 pointer-events-none flex items-center justify-center">
            <div className="w-[80vw] h-[80vw] md:w-[40vw] md:h-[40vw] rounded-full bg-primary/10 blur-[120px] opacity-30"></div>
          </motion.div>

          <div className="container mx-auto px-6 z-10 relative">
            <div className="max-w-4xl mx-auto text-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="flex items-center justify-center gap-3 mb-6 flex-wrap"
              >
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/5 backdrop-blur-sm">
                  <span className="text-primary font-mono text-sm tracking-wider uppercase">Player One Ready</span>
                </div>
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-green-500/40 bg-green-500/10 backdrop-blur-sm shadow-[0_0_12px_rgba(34,197,94,0.2)]">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500 shadow-[0_0_6px_rgba(34,197,94,0.9)]"></span>
                  </span>
                  <span className="text-green-400 font-mono text-sm tracking-wider uppercase font-semibold">Currently Online</span>
                </div>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                className="font-display text-5xl md:text-7xl lg:text-8xl font-black text-foreground mb-6 tracking-tight uppercase"
              >
                <span className="block text-transparent bg-clip-text bg-gradient-to-b from-white to-white/60">Spidey</span>
                <span className="block text-primary neon-text mt-2">Gamer</span>
              </motion.h1>

              {/* Typing animation */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
                className="text-xl md:text-2xl text-muted-foreground font-light tracking-wide mb-12 max-w-2xl mx-auto h-9 flex items-center justify-center gap-1"
              >
                <span>{typedText}</span>
                <motion.span
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                  className="inline-block w-[2px] h-7 bg-primary ml-0.5 align-middle"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
                className="flex flex-wrap items-center justify-center gap-4"
              >
                <Button
                  asChild
                  size="lg"
                  className="h-14 px-10 bg-primary text-primary-foreground font-display text-lg tracking-wider hover:bg-primary/90 animate-pulse-glow border-none rounded-none skew-x-[-10deg]"
                >
                  <a
                    href="#contact"
                    onClick={(e) => { e.preventDefault(); smoothScrollTo("#contact"); }}
                    className="flex items-center gap-2"
                    data-testid="button-contact-hero"
                  >
                    <span className="skew-x-[10deg]">Contact Me</span>
                    <ChevronRight className="w-5 h-5 skew-x-[10deg]" />
                  </a>
                </Button>

                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="h-14 px-10 font-display text-lg tracking-wider border-primary/50 text-primary bg-transparent hover:bg-primary/10 hover:border-primary hover:shadow-[0_0_20px_rgba(0,212,255,0.3)] rounded-none skew-x-[-10deg] transition-all duration-300"
                >
                  <a
                    href="/resume.html"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2"
                    data-testid="button-download-resume"
                  >
                    <Download className="w-5 h-5 skew-x-[10deg]" />
                    <span className="skew-x-[10deg]">Resume</span>
                  </a>
                </Button>

                <div className="flex items-center gap-3">
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="link-github-hero"
                    className="w-12 h-12 flex items-center justify-center border border-border/50 bg-background/50 text-muted-foreground hover:text-primary hover:border-primary/50 hover:shadow-[0_0_15px_rgba(0,212,255,0.3)] transition-all duration-300"
                  >
                    <SiGithub className="w-5 h-5" />
                  </a>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="link-instagram-hero"
                    className="w-12 h-12 flex items-center justify-center border border-border/50 bg-background/50 text-muted-foreground hover:text-primary hover:border-primary/50 hover:shadow-[0_0_15px_rgba(0,212,255,0.3)] transition-all duration-300"
                  >
                    <SiInstagram className="w-5 h-5" />
                  </a>
                  <a
                    href={`mailto:${EMAIL}`}
                    data-testid="link-gmail-hero"
                    className="w-12 h-12 flex items-center justify-center border border-border/50 bg-background/50 text-muted-foreground hover:text-primary hover:border-primary/50 hover:shadow-[0_0_15px_rgba(0,212,255,0.3)] transition-all duration-300"
                  >
                    <SiGmail className="w-5 h-5" />
                  </a>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Hire Me Marquee Banner */}
        <div className="relative z-10 overflow-hidden py-4 border-y border-primary/30 bg-primary/5 backdrop-blur-sm">
          <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background z-10 pointer-events-none" />
          <motion.div
            className="flex gap-0 whitespace-nowrap"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          >
            {[...Array(2)].map((_, outerIdx) => (
              <div key={outerIdx} className="flex items-center gap-0 shrink-0">
                {[
                  { text: "⚡ HIRE ME", accent: true },
                  { text: "OPEN TO WORK", accent: false },
                  { text: "🎮 WEB DESIGNER", accent: false },
                  { text: "UI DEVELOPER", accent: false },
                  { text: "⚡ HIRE ME", accent: true },
                  { text: "FREELANCE AVAILABLE", accent: false },
                  { text: "🚀 LET'S BUILD", accent: false },
                  { text: "SPIDEY GAMER", accent: false },
                ].map((item, i) => (
                  <span key={i} className="flex items-center">
                    <span
                      className={`font-display text-sm md:text-base font-bold tracking-[0.3em] uppercase px-8 ${
                        item.accent
                          ? "text-primary neon-text drop-shadow-[0_0_12px_rgba(0,212,255,0.9)]"
                          : "text-muted-foreground/70"
                      }`}
                    >
                      {item.text}
                    </span>
                    <span className="text-primary/40 text-xs">◆</span>
                  </span>
                ))}
              </div>
            ))}
          </motion.div>
        </div>

        {/* About Section */}
        <section id="about" className="py-24 md:py-32 relative z-10">
          <div className="container mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7 }}
              className="max-w-3xl mx-auto"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="h-[2px] flex-1 bg-gradient-to-r from-transparent to-primary/50"></div>
                <h2 className="font-display text-3xl md:text-4xl font-bold text-white tracking-widest uppercase">About Me</h2>
                <div className="h-[2px] flex-1 bg-gradient-to-l from-transparent to-primary/50"></div>
              </div>

              <div className="p-8 md:p-12 rounded-2xl bg-card border border-card-border neon-box backdrop-blur-sm text-center">
                <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed font-light">
                  I am learning{" "}
                  <span className="text-primary font-semibold">HTML</span>,{" "}
                  <span className="text-primary font-semibold">CSS</span> and{" "}
                  <span className="text-primary font-semibold">JavaScript</span>.
                  Passionate about gaming and web design. I blend the immersive aesthetics of virtual worlds with the clean architecture of the modern web.
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Achievements Section */}
        <section id="achievements" className="py-24 md:py-32 relative z-10 border-t border-border/10">
          <div className="container mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7 }}
              className="mb-16 text-center"
            >
              <div className="flex items-center gap-4 mb-4 max-w-3xl mx-auto">
                <div className="h-[2px] flex-1 bg-gradient-to-r from-transparent to-primary/50" />
                <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground tracking-widest uppercase whitespace-nowrap">
                  Achievements
                </h2>
                <div className="h-[2px] flex-1 bg-gradient-to-l from-transparent to-primary/50" />
              </div>
              <p className="text-muted-foreground">Unlocked badges on the journey to greatness</p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {achievements.map((a, index) => (
                <motion.div
                  key={a.title}
                  initial={{ opacity: 0, y: 40, scale: 0.95 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  whileHover={{ y: -6, scale: 1.02 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  data-testid={`badge-achievement-${index}`}
                  className={`group relative bg-card border border-border p-6 overflow-hidden cursor-default transition-all duration-400 ${a.border} ${a.glow}`}
                >
                  {/* Animated corner accent */}
                  <div className={`absolute top-0 left-0 w-0 h-[2px] bg-gradient-to-r ${a.color.replace("/20", "").replace("/5", "")} group-hover:w-full transition-all duration-500`}
                    style={{ background: "currentColor" }}
                  />
                  <div className={`absolute top-0 left-0 w-0 h-[2px] group-hover:w-full transition-all duration-500`}
                    style={{ background: `linear-gradient(to right, ${a.glow.includes("yellow") ? "#eab308" : a.glow.includes("purple") ? "#a855f7" : a.glow.includes("pink") ? "#ec4899" : a.glow.includes("green") ? "#22c55e" : a.glow.includes("orange") ? "#f97316" : "#00d4ff"}, transparent)` }}
                  />

                  {/* Background glow blob */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${a.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                  {/* Badge pill */}
                  <div className="relative flex items-center justify-between mb-5">
                    <div className="p-3 bg-background border border-border/60 group-hover:border-primary/30 transition-colors duration-300">
                      <div className="text-muted-foreground group-hover:text-primary transition-colors duration-300">
                        {a.icon}
                      </div>
                    </div>
                    <span className="font-mono text-[10px] tracking-[0.2em] px-2 py-1 border border-border/50 text-muted-foreground/60 group-hover:border-primary/30 group-hover:text-primary/70 transition-all duration-300">
                      {a.badge}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="relative">
                    <div className="flex items-center gap-2 mb-1">
                      <Star className="w-3 h-3 text-primary/50 group-hover:text-primary transition-colors duration-300 fill-current" />
                      <span className="font-mono text-xs text-primary font-semibold tracking-wide">{a.stat}</span>
                    </div>
                    <h3 className="font-display text-base font-bold text-foreground mb-2 group-hover:text-primary transition-colors duration-300 tracking-wide">
                      {a.title}
                    </h3>
                    <p className="text-muted-foreground text-xs leading-relaxed">{a.desc}</p>
                  </div>

                  {/* Scan line effect */}
                  <motion.div
                    className="absolute inset-x-0 h-[1px] bg-primary/20 opacity-0 group-hover:opacity-100"
                    animate={{ top: ["0%", "100%"] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-24 md:py-32 bg-card/30 relative z-10 border-y border-border/10">
          <div className="container mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7 }}
              className="mb-16 text-center"
            >
              <h2 className="font-display text-3xl md:text-4xl font-bold text-white tracking-widest uppercase mb-4">Arsenal</h2>
              <p className="text-muted-foreground">My current loadout of technologies</p>
            </motion.div>

            {/* Icon Cards */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 max-w-5xl mx-auto mb-16">
              {skills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  whileHover={{ y: -8, scale: 1.05 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group p-6 rounded-xl bg-background border border-border flex flex-col items-center gap-4 transition-colors duration-300 hover:border-primary/50 neon-box-hover cursor-crosshair"
                >
                  <div className="text-muted-foreground group-hover:text-primary transition-colors duration-300">
                    {skill.icon}
                  </div>
                  <span className="font-display tracking-wider font-semibold text-sm">{skill.name}</span>
                </motion.div>
              ))}
            </div>

            {/* Progress Bars */}
            <div className="max-w-3xl mx-auto space-y-6">
              {skills.map((skill, index) => (
                <motion.div
                  key={skill.name + "-bar"}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: index * 0.12 }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-muted-foreground/60 w-5 h-5">{skill.icon}</span>
                      <span className="font-display text-sm font-bold tracking-widest uppercase text-foreground">{skill.name}</span>
                      <span className={`text-[10px] font-mono tracking-widest uppercase px-2 py-0.5 border ${
                        skill.label === "Advanced"
                          ? "border-primary/40 text-primary bg-primary/10"
                          : skill.label === "Learning"
                          ? "border-yellow-400/40 text-yellow-400 bg-yellow-400/10"
                          : "border-border/50 text-muted-foreground bg-background"
                      }`}>{skill.label}</span>
                    </div>
                    <motion.span
                      className="font-mono text-sm font-bold text-primary"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.12 + 0.6 }}
                    >
                      {skill.level}%
                    </motion.span>
                  </div>

                  {/* Bar track */}
                  <div className="h-2 w-full bg-border/30 rounded-full overflow-hidden relative">
                    <div className="absolute inset-0 bg-[linear-gradient(to_right,transparent_0%,rgba(255,255,255,0.03)_50%,transparent_100%)]" />
                    <motion.div
                      className={`h-full rounded-full bg-gradient-to-r ${skill.color} relative`}
                      initial={{ width: "0%" }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true, margin: "-60px" }}
                      transition={{ duration: 1.2, delay: index * 0.12 + 0.2, ease: [0.22, 1, 0.36, 1] }}
                    >
                      {/* Glow tip */}
                      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-white/80 shadow-[0_0_8px_4px_rgba(255,255,255,0.4)]" />
                    </motion.div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-24 md:py-32 relative z-10">
          <div className="container mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7 }}
              className="mb-10 text-center"
            >
              <h2 className="font-display text-3xl md:text-4xl font-bold text-white tracking-widest uppercase mb-4">Missions</h2>
              <p className="text-muted-foreground">Recent quests and objectives completed</p>
            </motion.div>

            {/* Filter Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-wrap items-center justify-center gap-3 mb-12"
            >
              {["All", "HTML", "CSS", "JS", "UI Design", "Figma"].map((filter) => (
                <motion.button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`relative px-5 py-2 font-mono text-xs tracking-widest uppercase transition-all duration-300 border ${
                    activeFilter === filter
                      ? "border-primary bg-primary/15 text-primary shadow-[0_0_16px_rgba(0,212,255,0.35)]"
                      : "border-border/40 bg-background/50 text-muted-foreground hover:border-primary/50 hover:text-primary/80"
                  }`}
                >
                  {activeFilter === filter && (
                    <motion.span
                      layoutId="filter-pill"
                      className="absolute inset-0 border border-primary/60 bg-primary/10"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
                    />
                  )}
                  <span className="relative z-10">{filter}</span>
                </motion.button>
              ))}
            </motion.div>

            <AnimatePresence mode="popLayout">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                {projects
                  .filter((p) => activeFilter === "All" || p.tags.includes(activeFilter))
                  .map((project, index) => (
                    <motion.div
                      key={project.title}
                      layout
                      initial={{ opacity: 0, scale: 0.9, y: 30 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.85, y: -20 }}
                      whileHover={{ y: -6, scale: 1.02 }}
                      transition={{ duration: 0.35, delay: index * 0.08 }}
                      data-testid={`card-project-${index}`}
                      className="group relative bg-card border border-card-border p-8 overflow-hidden cursor-pointer"
                    >
                      {/* Animated top border */}
                      <div className="absolute top-0 left-0 w-0 h-[2px] bg-primary group-hover:w-full transition-all duration-500" />
                      <div className="absolute bottom-0 right-0 w-0 h-[2px] bg-primary group-hover:w-full transition-all duration-500" />

                      {/* Corner glow */}
                      <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-bl-3xl" />

                      {/* Project number */}
                      <div className="font-display text-5xl font-black text-primary/10 group-hover:text-primary/20 transition-colors duration-300 mb-4 leading-none">
                        {project.number}
                      </div>

                      <h3 className="font-display text-xl font-bold text-white mb-4 group-hover:text-primary transition-colors duration-300">
                        {project.title}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed mb-8">{project.description}</p>

                      <div className="flex items-center justify-between">
                        <div className="flex flex-wrap gap-2">
                          {project.tags.map((tag) => (
                            <span
                              key={tag}
                              onClick={(e) => { e.stopPropagation(); setActiveFilter(tag); }}
                              className={`text-xs font-mono px-2 py-1 border cursor-pointer transition-all duration-200 ${
                                activeFilter === tag
                                  ? "bg-primary/20 border-primary/60 text-primary"
                                  : "bg-background border-border/50 text-primary/80 hover:border-primary/40"
                              }`}
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        <ExternalLink className="w-4 h-4 text-muted-foreground/40 group-hover:text-primary transition-colors duration-300 flex-shrink-0 ml-2" />
                      </div>
                    </motion.div>
                  ))}
              </div>
            </AnimatePresence>

            {/* No results */}
            <AnimatePresence>
              {projects.filter((p) => activeFilter === "All" || p.tags.includes(activeFilter)).length === 0 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center py-16 text-muted-foreground font-mono text-sm tracking-wider"
                >
                  [ NO MISSIONS FOUND FOR "{activeFilter}" ]
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>

        {/* Testimonials Section */}
        <section id="testimonials" className="py-24 md:py-32 relative z-10 border-t border-border/10 overflow-hidden">
          <div className="container mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7 }}
              className="mb-16 text-center"
            >
              <div className="flex items-center gap-4 mb-4 max-w-3xl mx-auto">
                <div className="h-[2px] flex-1 bg-gradient-to-r from-transparent to-primary/50" />
                <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground tracking-widest uppercase whitespace-nowrap">
                  Intel Reports
                </h2>
                <div className="h-[2px] flex-1 bg-gradient-to-l from-transparent to-primary/50" />
              </div>
              <p className="text-muted-foreground">What teammates say after the mission</p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
              {testimonials.map((t, index) => (
                <motion.div
                  key={t.name}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -4, scale: 1.01 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: index * 0.12 }}
                  className="group relative bg-card border border-card-border p-7 overflow-hidden"
                >
                  {/* Top border glow on hover */}
                  <div className="absolute top-0 left-0 w-0 h-[2px] bg-primary group-hover:w-full transition-all duration-500" />

                  {/* Quote mark */}
                  <div className="font-display text-6xl leading-none text-primary/15 group-hover:text-primary/25 transition-colors duration-300 mb-3 select-none">"</div>

                  {/* Quote text */}
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6 italic">
                    {t.quote}
                  </p>

                  {/* Stars */}
                  <div className="flex gap-1 mb-5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>

                  {/* Author */}
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center font-display text-sm font-black text-background shrink-0`}>
                      {t.avatar}
                    </div>
                    <div>
                      <div className="font-display text-sm font-bold text-foreground tracking-wide">{t.name}</div>
                      <div className="text-xs text-muted-foreground/70 tracking-wider">{t.role}</div>
                    </div>
                  </div>

                  {/* Corner glow */}
                  <div className="absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-tl from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-tl-3xl" />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-24 md:py-32 bg-card/50 relative z-10 border-t border-border/20">
          <div className="container mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="max-w-2xl mx-auto"
            >
              {/* Heading */}
              <div className="text-center mb-10">
                <Mail className="w-12 h-12 text-primary mx-auto mb-6 opacity-80" />
                <h2 className="font-display text-4xl md:text-5xl font-black text-white tracking-widest uppercase mb-4">Initiate Comms</h2>
                <p className="text-muted-foreground text-lg">Looking for a player two? Drop a message — I'll respond fast.</p>
              </div>

              {/* Social row */}
              <div className="flex items-center justify-center gap-4 mb-10">
                {[
                  { icon: <SiGithub className="w-5 h-5" />, href: "https://github.com", label: "GitHub" },
                  { icon: <SiInstagram className="w-5 h-5" />, href: "https://instagram.com", label: "Instagram" },
                  { icon: <SiGmail className="w-5 h-5" />, href: `mailto:${EMAIL}`, label: "Gmail" },
                ].map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target={s.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    data-testid={`link-${s.label.toLowerCase()}-contact`}
                    className="flex flex-col items-center gap-2 group"
                  >
                    <div className="w-12 h-12 flex items-center justify-center border border-border/50 bg-background text-muted-foreground group-hover:text-primary group-hover:border-primary/50 group-hover:shadow-[0_0_20px_rgba(0,212,255,0.3)] transition-all duration-300">
                      {s.icon}
                    </div>
                    <span className="text-xs font-mono text-muted-foreground/60 group-hover:text-primary/80 transition-colors">{s.label}</span>
                  </a>
                ))}
              </div>

              {/* Contact Form */}
              <ContactForm />
            </motion.div>
          </div>
        </section>

        <CopyLinkButton />
        <BackToTop />

        {/* Futuristic Footer */}
        <footer className="relative z-10 border-t border-border/20 bg-background overflow-hidden">
          {/* Top accent line */}
          <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-primary/60 to-transparent" />

          <div className="container mx-auto px-6 py-10">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              {/* Logo */}
              <div className="flex items-center gap-3">
                <Terminal className="w-5 h-5 text-primary" />
                <span className="font-display text-xl font-bold text-primary neon-text tracking-widest">SG</span>
              </div>

              {/* Center */}
              <div className="text-center">
                <p className="font-mono text-sm text-muted-foreground/60">
                  Made by{" "}
                  <span className="text-primary font-display tracking-widest uppercase">Spidey Gamer</span>
                </p>
                <p className="font-mono text-xs text-muted-foreground/30 mt-1">
                  &copy; {new Date().getFullYear()} — All Systems Online
                </p>
              </div>

              {/* Social icons */}
              <div className="flex items-center gap-3">
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="link-github-footer"
                  className="w-9 h-9 flex items-center justify-center border border-border/30 text-muted-foreground/50 hover:text-primary hover:border-primary/50 hover:shadow-[0_0_10px_rgba(0,212,255,0.3)] transition-all duration-300"
                >
                  <SiGithub className="w-4 h-4" />
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="link-instagram-footer"
                  className="w-9 h-9 flex items-center justify-center border border-border/30 text-muted-foreground/50 hover:text-primary hover:border-primary/50 hover:shadow-[0_0_10px_rgba(0,212,255,0.3)] transition-all duration-300"
                >
                  <SiInstagram className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${EMAIL}`}
                  data-testid="link-gmail-footer"
                  className="w-9 h-9 flex items-center justify-center border border-border/30 text-muted-foreground/50 hover:text-primary hover:border-primary/50 hover:shadow-[0_0_10px_rgba(0,212,255,0.3)] transition-all duration-300"
                >
                  <SiGmail className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Visitor Counter */}
            <div className="border-t border-border/10 pt-6">
              <VisitorCounter />
            </div>

            {/* Bottom status bar */}
            <div className="mt-8 pt-6 border-t border-border/10 flex flex-wrap items-center justify-center gap-6">
              {["HTML", "CSS", "JavaScript", "UI Design", "Figma"].map((tech) => (
                <div key={tech} className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                  <span className="font-mono text-xs text-muted-foreground/40">{tech}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom glow */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-24 bg-primary/5 blur-3xl pointer-events-none" />
        </footer>
      </div>
    </>
  );
}
