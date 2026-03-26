import React, { useState } from 'react';
import { 
  Mail, 
  ExternalLink, 
  Code2, 
  Database, 
  Cpu, 
  Layers, 
  GraduationCap, 
  ChevronRight,
  MapPin,
  Calendar,
  Languages 
} from 'lucide-react';
import { motion } from 'framer-motion';

// Custom SVG Icons to avoid library version errors
const GithubIcon = () => (
  <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="20" width="20" xmlns="http://www.w3.org/2000/svg"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.28 1.15-.28 2.35 0 3.5-.73 1.02-1.08 2.25-1 3.5 0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>
);

const LinkedinIcon = () => (
  <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="20" width="20" xmlns="http://www.w3.org/2000/svg"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect width="4" height="12" x="2" y="9"></rect><circle cx="4" cy="4" r="2"></circle></svg>
);

const App = () => {
  const resumeData = {
    name: "Kody McNamara",
    title: "Software Engineer",
    location: "St. Peters, MO",
    email: "Kodymac920024@hotmail.com",
    github: "https://github.com/KodyMac",
    linkedin: "https://www.linkedin.com/in/robert-mcnamara-930001220/",
    education: {
      school: "University of Missouri",
      degree: "B.S. Computer Science",
      minors: ["Mathematics", "Japanese"],
      graduation: "May 2026",
      gpa: "3.46",
    },
    projects: [
      { title: "Fluentures", category: "AI / 3D", desc: "Immersive language learning with Gemini AI & Three.js.", tech: ["Next.js", "Three.js", "Supabase"] },
      { title: "Pose Estimation", category: "Vision", desc: "Real-time movement tracking using OpenCV.", tech: ["Python", "OpenCV", "ML"] },
      { title: "Stock System", category: "Backend", desc: "Relational database for predictive inventory.", tech: ["MySQL", "Node.js"] },
    ],
    experience: {
      role: "Floor Supervisor",
      company: "Christian Foods",
      period: "2019 — Present",
      bullets: ["Leading teams of 10+", "Process optimization", "Conflict resolution"]
    }
  };

  return (
    <div className="min-h-screen bg-[#2a2018] text-white/90 font-sans selection:bg-amber-500/80">
      {/* Background Grid */}
      <div className="fixed inset-0 z-0 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`, backgroundSize: '50px 50px' }}>
      </div>
      {/*Ambient Glow Blobs */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute -top[10%] left-[10%]w-[40%] h-[40%] rounded-full bg-blue-600/10 blur-[120px]"></div>
        <div className="absolute top-[40%] right-[10%] w-[30%] h-[50%] rounded-full bg-emerald-600/10 blur-[120px]"></div>
        <div className="absolute -bottom-[10%] left-[20%] w-[50%] h-[30%] rounded-full bg-purple-600/10 blur-[120px]"></div>
      </div>

      <nav className="fixed top-0 w-full z-50 px-6 py-8 flex justify-between items-center mix-blend-difference">
        <span className="font-bold tracking-tighter text-xl">KODY.DEV</span>
        <div className="flex gap-6 text-[10px] font-mono tracking-widest uppercase opacity-50">
          <a href="#projects" className="hover:opacity-100 transition-opacity">Projects</a>
          <a href={`mailto:${resumeData.email}`} className="hover:opacity-100 transition-opacity">Contact</a>
        </div>
      </nav>

      <main className="relative z-10 max-w-5xl mx-auto px-6 pt-40 pb-32">
        {/* Hero */}
        <section className="mb-48">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex items-center gap-3 mb-8 font-mono text-[10px] tracking-[0.3em] text-amber-500 uppercase">
              <span className="w-12 h-[1px] bg-amber-500"></span>
              Full Stack & Systems
            </div>
            <h1 className="text-7xl md:text-9xl font-medium tracking-tighter mb-12 leading-[0.85]">
              Kody <br />
              <span className="text-white/40 italic">McNamara</span>
            </h1>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-12">
              <p className="max-w-md text-lg text-white/60 leading-relaxed">
                Computer Science at Mizzou. Building at the intersection of AI, 
                Human-Computer Interaction, and Japanese studies.
              </p>
              <div className="flex gap-4">
                <a href={resumeData.github} className="p-4 border border-white/10 rounded-full hover:bg-white hover:text-black transition-all">
                  <GithubIcon />
                </a>
                <a href={resumeData.linkedin} className="p-4 border border-white/10 rounded-full hover:bg-white hover:text-black transition-all">
                  <LinkedinIcon />
                </a>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Projects List Style  */}
        <section id="projects" className="mb-48">
          <h2 className="font-mono text-[10px] tracking-[0.3em] text-white/40 uppercase mb-12">Selected Projects</h2>
          <div className="border-t border-white/10">
            {resumeData.projects.map((p, i) => (
  <div 
    key={i} 
    className="group border-b border-white/10 py-16 flex flex-col md:flex-row md:items-center justify-between gap-8 hover:bg-white/[0.02] transition-all duration-500 px-4"
  >
    <div className="flex-1">
      {/* Category: Stays amber, but maybe gets brighter on hover */}
      <span className="font-mono text-[10px] text-amber-500/60 group-hover:text-amber-500 mb-4 block uppercase tracking-widest transition-colors">
        {p.category}
      </span>
      
      {/* Title: Starts dim, lights up and slides right on hover */}
      <h3 className="text-4xl md:text-5xl font-medium text-white/40 group-hover:text-white/90 group-hover:translate-x-4 transition-all duration-500">
        {p.title}
      </h3>
    </div>

    <div className="flex-1 max-w-sm">
      {/* Description: Starts very dim, becomes readable on hover */}
      <p className="text-white/20 group-hover:text-white/60 text-sm mb-6 transition-colors duration-500 leading-relaxed">
        {p.desc}
      </p>
      
      <div className="flex gap-3">
        {p.tech.map(t => (
          <span key={t} className="text-[9px] font-mono border border-white/10 px-2 py-1 opacity-20 group-hover:opacity-60 transition-opacity">
            {t}
          </span>
        ))}
      </div>
    </div>

    
    <ExternalLink 
      size={20} 
      className="text-white/10 group-hover:text-amber-500 group-hover:rotate-12 transition-all duration-500" 
    />
  </div>

            ))}
          </div>
        </section>

        {/* Education & Experience Split */}
        <section className="grid md:grid-cols-2 gap-24 border-t border-white/10 pt-24">
          <div>
            <h2 className="font-mono text-[10px] tracking-[0.3em] text-white/40 uppercase mb-12">Education</h2>
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-medium mb-2">{resumeData.education.school}</h3>
                <p className="text-white/60 mb-4">{resumeData.education.degree}</p>
                <div className="flex gap-4 font-mono text-[11px] text-amber-500">
                  <span>GPA {resumeData.education.gpa}</span>
                  <span>CLASS OF {resumeData.education.graduation.split(' ')[1]}</span>
                </div>
              </div>
            </div>
          </div>
          <div>
            <h2 className="font-mono text-[10px] tracking-[0.3em] text-white/40 uppercase mb-12">Experience</h2>
            <div>
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-2xl font-medium">{resumeData.experience.role}</h3>
                <span className="font-mono text-[11px] text-white/40">{resumeData.experience.period}</span>
              </div>
              <p className="text-white/60 text-sm mb-6">{resumeData.experience.company}</p>
              <ul className="space-y-3">
                {resumeData.experience.bullets.map((b, i) => (
                  <li key={i} className="text-xs text-white/50 flex gap-3 italic">
                    <span className="text-amber-500">—</span> {b}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>

      <footer className="p-12 border-t border-white/5 text-center">
        <p className="font-mono text-[9px] tracking-[0.2em] text-white/40 uppercase">
          Designed & Developed in Missouri © 2026
        </p>
      </footer>
    </div>
  );
};

export default App;