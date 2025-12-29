"use client";

import { useState } from "react";
import { motion } from "framer-motion";
// ✅ 所有引入的图标现在都会被用到
import { Github, Twitter, Mail, ExternalLink, Code2, Cpu, Globe, Loader2, CheckCircle2, AlertCircle } from "lucide-react";

// --- Hero Section ---
export function Hero() {
  return (
    <section className="h-screen flex flex-col justify-center items-center text-center relative px-4">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="z-10 max-w-4xl">
        <div className="mb-4 inline-block px-3 py-1 border border-purple-500/30 rounded-full bg-purple-500/10 text-xs tracking-widest text-purple-400 uppercase">Welcome to the Nebula</div>
        <h1 className="text-5xl md:text-8xl font-extrabold tracking-tight mb-6">I am <span className="text-gradient">Cosmo Li</span></h1>
        <p className="text-xl md:text-2xl text-muted-foreground mb-8 font-light">Exploring the Universe of AI, One Prompt at a Time.</p>
        <div className="flex gap-4 justify-center">
          <a href="#projects" className="px-8 py-3 bg-foreground text-background font-bold rounded-full hover:scale-105 transition-transform">View Work</a>
        </div>
      </motion.div>
    </section>
  );
}

// --- Skills Section ---
export function Skills() {
  const skills = [{ name: "Next.js 15", icon: <Globe /> }, { name: "React", icon: <Code2 /> }, { name: "TypeScript", icon: <Code2 /> }, { name: "Tailwind", icon: <Code2 /> }, { name: "AI Ops", icon: <Cpu /> }, { name: "Node.js", icon: <Code2 /> }];
  return (
    <section id="skills" className="py-20 px-6">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-5xl font-bold mb-12 text-center">Tech <span className="text-gradient">Stack</span></h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {skills.map((skill, idx) => (
            <motion.div key={idx} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="p-6 rounded-xl bg-white/5 border border-white/10 flex flex-col items-center gap-4 hover:border-purple-500/50 transition-all">
              <div className="text-purple-400">{skill.icon}</div>
              <span className="font-medium">{skill.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// --- Projects Section ---
export function Projects() {
  const projects = [
    { title: "AI Prompt Nexus", desc: "Community for LLM prompts.", tags: ["Next.js", "AI"], link: "#" },
    { title: "Neon Dashboard", desc: "Cyberpunk analytics.", tags: ["React", "D3"], link: "#" },
    { title: "Cosmo Blog", desc: "My personal thoughts.", tags: ["MDX", "Vercel"], link: "#" },
  ];
  return (
    <section id="projects" className="py-20 px-6 bg-black/20">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-3xl md:text-5xl font-bold mb-16 text-center">Selected <span className="text-gradient">Projects</span></h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((p, idx) => (
            <motion.div key={idx} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="group relative rounded-2xl bg-card border border-white/10 overflow-hidden neon-border">
              <div className="h-48 bg-gradient-to-br from-purple-900/20 to-cyan-900/20" />
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">{p.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">{p.desc}</p>
                <div className="flex flex-wrap gap-2 mb-6">{p.tags.map(t => <span key={t} className="text-xs px-2 py-1 rounded bg-white/5 border border-white/10">{t}</span>)}</div>
                
                {/* ✅ 这里使用了 ExternalLink 图标 */}
                <a href={p.link} className="inline-flex items-center text-sm font-medium hover:text-purple-400">
                  View Project <ExternalLink className="ml-2 h-3 w-3" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// --- Contact Section ---
export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form)
      });
      if (!res.ok) throw new Error("Failed");
      setStatus("success");
      setForm({ name: "", email: "", message: "" });
      setTimeout(() => setStatus("idle"), 3000);
    } catch (err) { 
      // ✅ 修复：在这里使用了 err 变量 (打印到控制台)
      console.error(err);
      setStatus("error"); 
      setTimeout(() => setStatus("idle"), 3000); 
    }
  };

  return (
    <section id="contact" className="py-20 px-6">
      <div className="container mx-auto max-w-2xl text-center">
        <h2 className="text-3xl md:text-5xl font-bold mb-8">Let&apos;s <span className="text-gradient">Connect</span></h2>
        
        <form onSubmit={handleSubmit} className="space-y-4 text-left relative">
           {status === "success" && (
             <div className="absolute inset-0 z-10 bg-background/90 flex flex-col items-center justify-center text-green-500">
               <CheckCircle2 size={48} /><p>Signal Sent!</p>
             </div>
           )}
           
           <div className="grid md:grid-cols-2 gap-4">
             <input required placeholder="Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="w-full p-3 rounded-lg bg-white/5 border border-white/10 focus:border-purple-500 outline-none" />
             <input required type="email" placeholder="Email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} className="w-full p-3 rounded-lg bg-white/5 border border-white/10 focus:border-purple-500 outline-none" />
           </div>
           <textarea required rows={5} placeholder="Message" value={form.message} onChange={e => setForm({...form, message: e.target.value})} className="w-full p-3 rounded-lg bg-white/5 border border-white/10 focus:border-purple-500 outline-none" />
           
           <button disabled={status === "loading"} className="w-full py-4 bg-purple-600 text-white font-bold rounded-lg hover:bg-purple-700 transition-colors flex justify-center gap-2">
             {status === "loading" ? <Loader2 className="animate-spin" /> : "Send Signal"}
           </button>

           {/* ✅ 这里使用了 AlertCircle 图标 */}
           {status === "error" && (
             <div className="flex items-center justify-center gap-2 text-red-500 text-sm mt-2">
               <AlertCircle size={16} /> Transmission Failed
             </div>
           )}
        </form>

        {/* ✅ 这里使用了 Github, Twitter, Mail 图标 */}
        <div className="flex justify-center gap-6 mt-12">
          <a href="#" className="text-muted-foreground hover:text-white transition-colors"><Github /></a>
          <a href="#" className="text-muted-foreground hover:text-white transition-colors"><Twitter /></a>
          <a href="#" className="text-muted-foreground hover:text-white transition-colors"><Mail /></a>
        </div>
      </div>
    </section>
  );
}