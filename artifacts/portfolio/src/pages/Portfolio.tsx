import { motion, useScroll, useTransform } from "framer-motion";
import { Gamepad2, Code2, Monitor, Mail, Send, Terminal, Cpu, Menu, X, ChevronRight } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

const skills = [
  { name: "HTML", icon: <Code2 className="w-8 h-8" /> },
  { name: "CSS", icon: <Monitor className="w-8 h-8" /> },
  { name: "JavaScript", icon: <Terminal className="w-8 h-8" /> },
  { name: "UI Design", icon: <Gamepad2 className="w-8 h-8" /> },
  { name: "Figma", icon: <Cpu className="w-8 h-8" /> },
];

const projects = [
  {
    title: "Gaming Website",
    description: "A dark-themed gaming hub for tracking scores and connecting with players. Fully responsive UI with animated elements.",
    tags: ["HTML", "CSS", "JS"],
  },
  {
    title: "Portfolio Website",
    description: "An electric personal portfolio featuring smooth scroll animations and glowing effects. Built for speed and impact.",
    tags: ["UI Design", "Figma", "CSS"],
  },
  {
    title: "Login Page UI",
    description: "A cinematic login interface designed for an elite gaming client. Glassmorphism meets neon aesthetics.",
    tags: ["HTML", "CSS"],
  },
];

export default function Portfolio() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, 300]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-primary selection:text-primary-foreground">
      
      {/* Background Effects */}
      <div className="fixed inset-0 z-[-1] pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,212,255,0.03)_0%,transparent_70%)]"></div>
        <div className="absolute top-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>
        <div className="absolute bottom-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/20 to-transparent"></div>
        {/* Subtle grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#00d4ff05_1px,transparent_1px),linear-gradient(to_bottom,#00d4ff05_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
      </div>

      {/* Navbar */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 border-b border-transparent ${isScrolled ? 'bg-background/80 backdrop-blur-md border-border/50 py-3 shadow-lg shadow-primary/5' : 'bg-transparent py-5'}`}>
        <div className="container mx-auto px-6 flex items-center justify-between">
          <a href="#" className="font-display text-2xl font-bold tracking-wider text-primary neon-text flex items-center gap-2">
            <Terminal className="w-6 h-6" />
            SG
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-sm font-medium tracking-wide text-muted-foreground hover:text-primary transition-colors duration-300"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-foreground hover:text-primary transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden absolute top-full left-0 w-full bg-background/95 backdrop-blur-xl border-b border-border/50 py-4 px-6 flex flex-col gap-4"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-lg font-medium text-foreground hover:text-primary transition-colors py-2 border-b border-border/30"
              >
                {link.name}
              </a>
            ))}
          </motion.div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-[100dvh] flex items-center justify-center pt-20">
        <motion.div style={{ y, opacity }} className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-30">
          <div className="w-[80vw] h-[80vw] md:w-[40vw] md:h-[40vw] rounded-full bg-primary/10 blur-[120px]"></div>
        </motion.div>

        <div className="container mx-auto px-6 z-10 relative">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="inline-block mb-6 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/5 backdrop-blur-sm"
            >
              <span className="text-primary font-mono text-sm tracking-wider uppercase">Player One Ready</span>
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

            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
              className="text-xl md:text-2xl text-muted-foreground font-light tracking-wide mb-12 max-w-2xl mx-auto"
            >
              Future Web Developer & UI Designer
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
            >
              <Button asChild size="lg" className="h-14 px-10 bg-primary text-primary-foreground font-display text-lg tracking-wider hover:bg-primary/90 animate-pulse-glow border-none rounded-none skew-x-[-10deg]">
                <a href="#contact" className="flex items-center gap-2">
                  <span className="skew-x-[10deg]">Contact Me</span>
                  <ChevronRight className="w-5 h-5 skew-x-[10deg]" />
                </a>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 md:py-32 relative">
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
                I am learning <span className="text-primary font-semibold">HTML</span>, <span className="text-primary font-semibold">CSS</span> and <span className="text-primary font-semibold">JavaScript</span>. 
                Passionate about gaming and web design. I blend the immersive aesthetics of virtual worlds with the clean architecture of the modern web.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 md:py-32 bg-card/30 relative border-y border-border/10">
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

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 max-w-5xl mx-auto">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group p-6 rounded-xl bg-background border border-border flex flex-col items-center gap-4 transition-all duration-300 hover:-translate-y-2 hover:border-primary/50 neon-box-hover cursor-crosshair"
              >
                <div className="text-muted-foreground group-hover:text-primary transition-colors duration-300">
                  {skill.icon}
                </div>
                <span className="font-display tracking-wider font-semibold text-sm">{skill.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 md:py-32 relative">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="mb-16 text-center"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white tracking-widest uppercase mb-4">Missions</h2>
            <p className="text-muted-foreground">Recent quests and objectives completed</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="group relative bg-card border border-card-border p-8 overflow-hidden transition-all duration-500 hover:border-primary/50 neon-box-hover"
              >
                {/* Accent corner */}
                <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <h3 className="font-display text-xl font-bold text-white mb-4 group-hover:text-primary transition-colors">{project.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-8">{project.description}</p>
                
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-xs font-mono px-2 py-1 bg-background border border-border/50 text-primary/80">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 md:py-32 bg-card/50 relative border-t border-border/20">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="max-w-2xl mx-auto text-center"
          >
            <Mail className="w-12 h-12 text-primary mx-auto mb-6 opacity-80" />
            <h2 className="font-display text-4xl md:text-5xl font-black text-white tracking-widest uppercase mb-6">Initiate Comms</h2>
            <p className="text-muted-foreground mb-12 text-lg">Looking for a player two for your next web project? Send a transmission.</p>
            
            <div className="p-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent rounded-none max-w-md mx-auto skew-x-[-5deg]">
              <div className="bg-background py-6 px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
                <span className="font-mono text-primary skew-x-[5deg]">spideygamer@example.com</span>
                <Button asChild variant="outline" className="border-primary/50 text-primary hover:bg-primary hover:text-primary-foreground skew-x-[5deg] transition-all">
                  <a href="mailto:spideygamer@example.com" className="flex items-center gap-2">
                    <Send className="w-4 h-4" /> Send
                  </a>
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-border/10 bg-background text-center relative z-10">
        <div className="container mx-auto px-6">
          <p className="text-sm text-muted-foreground/60 font-mono flex items-center justify-center gap-2">
            Made by <span className="text-primary/80 font-display tracking-widest uppercase">Spidey Gamer</span>
          </p>
        </div>
      </footer>
    </div>
  );
}
