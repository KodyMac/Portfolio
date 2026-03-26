import React, { useState, useEffect } from 'react';
import { 
  Github, 
  Mail, 
  ExternalLink, 
  Code2, 
  Database, 
  Cpu, 
  Layers, 
  GraduationCap, 
  Award, 
  ChevronRight,
  MapPin,
  Calendar,
  Languages
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Portfolio = () => {
  const [activeTab, setActiveTab] = useState('all');

  const resumeData = {
    name: "Robert (Kody) McNamara",
    title: "Full-Stack Software Engineer",
    location: "St. Peters, MO",
    email: "Kodymac920024@hotmail.com",
    github: "https://github.com/KodyMac",
    education: {
      school: "University of Missouri",
      degree: "B.S. in Computer Science",
      minors: ["Mathematics", "Japanese"],
      graduation: "May 2026",
      gpa: "3.462/4.0",
      honors: ["High Dean's List 2024", "Theater Club Master (2018-2021)"]
    },
    skills: [
      { name: "C# / C", icon: <Code2 size={18} /> },
      { name: "Python", icon: <Code2 size={18} /> },
      { name: "Java", icon: <Code2 size={18} /> },
      { name: "TypeScript / React", icon: <Layers size={18} /> },
      { name: "Next.js", icon: <Layers size={18} /> },
      { name: "MySQL / PostgreSQL", icon: <Database size={18} /> },
      { name: "Supabase", icon: <Database size={18} /> },
      { name: "Three.js", icon: <Cpu size={18} /> },
      { name: "OpenCV", icon: <Cpu size={18} /> },
      { name: "Linux / Assembly", icon: <Code2 size={18} /> }
    ],
    projects: [
      {
        title: "Fluentures",
        timeline: "Jan - Dec 2025",
        featured: true,
        description: "An immersive, AI-powered language learning platform featuring a 3D interactive map and generative storytelling.",
        longDesc: "Built as a senior capstone project with a 6-person Agile team. Integrated Google Gemini API for contextual story generation and Supabase for real-time data persistence.",
        tech: ["Next.js", "Three.js", "TypeScript", "Google Gemini API", "Supabase", "Tailwind CSS"],
        category: "Full-stack"
      },
      {
        title: "Pose & Gesture Estimation",
        description: "Utilized OpenCV and image processing techniques for real-time human movement tracking.",
        tech: ["Python", "OpenCV", "Machine Learning"],
        category: "Vision"
      },
      {
        title: "Fast Food Stock System",
        description: "Robust database management system for inventory tracking and predictive stock analysis.",
        tech: ["MySQL", "Relational Design"],
        category: "Backend"
      },
      {
        title: "Recipe Sharing Platform",
        description: "Full-stack social application for sharing culinary techniques and recipes.",
        tech: ["React", "CSS3", "HTTP/REST"],
        category: "Web"
      }
    ],
    experience: {
      company: "Christian Foods",
      role: "Floor Supervisor",
      period: "July 2019 - Present",
      bullets: [
        "Leading teams of 2-10 personnel in high-pressure environments.",
        "Optimizing operational speed while maintaining high quality standards.",
        "Facilitating cross-functional communication and conflict resolution."
      ]
    }
  };

  const containerVars = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVars = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-slate-200 selection:bg-blue-500/30 font-sans">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-[#0a0a0a]/80 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="font-bold tracking-tighter text-xl bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
            KODY.DEV
          </span>
          <div className="hidden md:flex gap-8 text-sm font-medium text-slate-400">
            <a href="#projects" className="hover:text-white transition-colors">Projects</a>
            <a href="#experience" className="hover:text-white transition-colors">Experience</a>
            <a href="#about" className="hover:text-white transition-colors">About</a>
          </div>
          <a 
            href={`mailto:${resumeData.email}`}
            className="px-4 py-2 rounded-full bg-white text-black text-sm font-bold hover:bg-blue-400 transition-colors"
          >
            Contact
          </a>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-6 pt-32 pb-20">
        
        {/* Hero Section */}
        <section className="mb-32">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              AVAILABLE FOR INTERNSHIPS & ROLES
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
              Building the next generation of <span className="text-slate-500">interactive web experiences.</span>
            </h1>
            <p className="text-lg text-slate-400 mb-8 leading-relaxed">
              I’m {resumeData.name}, a Computer Science student at Mizzou minoring in Mathematics and Japanese. 
              Currently specializing in AI-integrated platforms and 3D web interfaces.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href={resumeData.github} target="_blank" className="flex items-center gap-2 bg-zinc-900 border border-zinc-800 px-5 py-3 rounded-xl hover:bg-zinc-800 transition-all">
                <Github size={20} />
                <span>GitHub Profile</span>
              </a>
              <div className="flex items-center gap-4 px-5 py-3 text-slate-500 italic border-l border-zinc-800">
                <MapPin size={18} />
                {resumeData.location}
              </div>
            </div>
          </motion.div>
        </section>

        {/* Skills Grid */}
        <section className="mb-32">
          <h2 className="text-sm font-bold tracking-widest text-slate-500 uppercase mb-8">Technical Arsenal</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {resumeData.skills.map((skill, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -5 }}
                className="p-4 rounded-2xl bg-zinc-900/50 border border-white/5 flex items-center gap-3 transition-colors hover:border-blue-500/30 hover:bg-zinc-900"
              >
                <div className="text-blue-400">{skill.icon}</div>
                <span className="text-sm font-medium">{skill.name}</span>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Featured Project */}
        <section id="projects" className="mb-32">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-sm font-bold tracking-widest text-slate-500 uppercase mb-4">Featured Work</h2>
              <h3 className="text-4xl font-bold text-white tracking-tight italic">Fluentures</h3>
            </div>
            <div className="hidden md:block text-right">
              <span className="text-slate-500 text-sm">Senior Capstone Project</span>
              <p className="text-white font-mono">2025</p>
            </div>
          </div>

          <div className="group relative rounded-3xl overflow-hidden bg-zinc-900 border border-white/5">
            <div className="grid md:grid-cols-2">
              <div className="p-8 md:p-12 flex flex-col justify-center">
                <div className="flex gap-2 mb-6">
                  {resumeData.projects[0].tech.slice(0, 3).map(t => (
                    <span key={t} className="text-[10px] font-bold px-2 py-1 rounded bg-blue-500/10 text-blue-400 uppercase tracking-tighter border border-blue-500/20">
                      {t}
                    </span>
                  ))}
                </div>
                <p className="text-2xl text-white mb-6 leading-snug">
                  {resumeData.projects[0].description}
                </p>
                <ul className="space-y-4 mb-8">
                  {["3D Interactive Maps with Three.js", "AI Contextual Learning via Gemini API", "Agile Team Delivery"].map((feat, i) => (
                    <li key={i} className="flex items-center gap-3 text-slate-400 text-sm">
                      <ChevronRight size={14} className="text-blue-500" />
                      {feat}
                    </li>
                  ))}
                </ul>
                <button className="w-fit flex items-center gap-2 text-white font-bold group-hover:gap-4 transition-all">
                  View Case Study <ExternalLink size={18} className="text-blue-500" />
                </button>
              </div>
              <div className="bg-gradient-to-br from-blue-600/20 to-emerald-600/20 min-h-[300px] relative">
                {/* Placeholder for project UI/3D visual */}
                <div className="absolute inset-0 flex items-center justify-center">
                   <div className="w-2/3 h-2/3 border-2 border-white/10 rounded-xl bg-black/40 backdrop-blur-3xl p-4 rotate-3 group-hover:rotate-0 transition-transform duration-700">
                      <div className="w-full h-full bg-zinc-800 rounded-lg animate-pulse opacity-50 flex items-center justify-center">
                         <Languages size={48} className="text-zinc-700" />
                      </div>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Other Projects Grid */}
        <section className="mb-32">
          <div className="grid md:grid-cols-3 gap-6">
            {resumeData.projects.slice(1).map((project, idx) => (
              <div key={idx} className="p-8 rounded-3xl bg-zinc-900/30 border border-white/5 hover:bg-zinc-900 transition-all flex flex-col justify-between group">
                <div>
                  <div className="text-xs font-mono text-blue-500 mb-4 uppercase">{project.category}</div>
                  <h4 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">{project.title}</h4>
                  <p className="text-slate-400 text-sm leading-relaxed mb-6">
                    {project.description}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tech.map(t => (
                    <span key={t} className="text-[10px] text-slate-500 font-medium">#{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Education & Experience Bento */}
        <section className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-6">
            <div className="p-8 rounded-3xl bg-zinc-900 border border-white/5">
              <div className="flex items-center gap-4 mb-8">
                <div className="p-3 rounded-2xl bg-blue-500/10 text-blue-400">
                  <GraduationCap size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Education</h3>
                  <p className="text-slate-400 text-sm">{resumeData.education.school}</p>
                </div>
              </div>
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-bold text-lg text-white">{resumeData.education.degree}</h4>
                    <span className="text-blue-500 font-mono text-sm">{resumeData.education.graduation}</span>
                  </div>
                  <div className="flex gap-4 mb-4">
                    {resumeData.education.minors.map(m => (
                      <span key={m} className="text-xs px-2 py-1 rounded bg-zinc-800 text-slate-300">Minor in {m}</span>
                    ))}
                  </div>
                  <div className="p-4 rounded-xl bg-black/30 border border-white/5">
                    <div className="text-xs text-slate-500 mb-1">Cumulative GPA</div>
                    <div className="text-xl font-bold text-blue-400">{resumeData.education.gpa}</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-8 rounded-3xl bg-zinc-900 border border-white/5">
              <div className="flex items-center gap-4 mb-8">
                <div className="p-3 rounded-2xl bg-emerald-500/10 text-emerald-400">
                  <Layers size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Experience</h3>
                  <p className="text-slate-400 text-sm">{resumeData.experience.company}</p>
                </div>
              </div>
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h4 className="font-bold text-lg text-white">{resumeData.experience.role}</h4>
                  <div className="flex items-center gap-2 text-slate-500 text-sm">
                    <Calendar size={14} />
                    {resumeData.experience.period}
                  </div>
                </div>
                <ul className="space-y-4">
                  {resumeData.experience.bullets.map((b, i) => (
                    <li key={i} className="text-slate-400 text-sm leading-relaxed border-l-2 border-emerald-500/30 pl-4">
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="p-8 rounded-3xl bg-gradient-to-b from-blue-600/20 to-transparent border border-blue-500/10">
              <Award className="text-blue-400 mb-4" size={32} />
              <h3 className="text-xl font-bold text-white mb-6">Honors & Awards</h3>
              <div className="space-y-4">
                {resumeData.education.honors.map((honor, i) => (
                  <div key={i} className="pb-4 border-b border-white/5 last:border-0">
                    <p className="text-white text-sm font-medium">{honor}</p>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="p-8 rounded-3xl bg-zinc-900 border border-white/5">
               <h3 className="text-lg font-bold text-white mb-4 italic">Say Hello</h3>
               <p className="text-slate-400 text-sm mb-6">Interested in collaborating or discussing technical roles?</p>
               <a 
                 href={`mailto:${resumeData.email}`}
                 className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-white text-black font-bold hover:bg-blue-400 transition-all"
               >
                 <Mail size={18} />
                 Email Me
               </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/5 py-12">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-500 text-sm">
            © 2024 Robert McNamara. Built with React & Tailwind.
          </p>
          <div className="flex gap-6">
            <a href={resumeData.github} className="text-slate-400 hover:text-white transition-colors">GitHub</a>
            <a href="#" className="text-slate-400 hover:text-white transition-colors">LinkedIn</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;