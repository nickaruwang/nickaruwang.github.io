"use client";

import React, { useState, useEffect } from 'react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  FileText, 
  MapPin, 
  ExternalLink, 
  Code2, 
  Terminal, 
  Cpu, 
  Database,
  Briefcase,
  GraduationCap,
  ArrowUpRight,
  ChevronRight
} from 'lucide-react';

// --- Components ---

const BentoCard = ({ children, className = "", title, icon: Icon }) => (
  <div className={`bg-slate-900/50 backdrop-blur-md border border-slate-800 rounded-3xl p-6 flex flex-col transition-all duration-300 hover:border-slate-600 hover:shadow-2xl hover:shadow-slate-900/50 group ${className}`}>
    {(title || Icon) && (
      <div className="flex items-center gap-2 mb-4 text-slate-400 font-medium text-sm uppercase tracking-wider">
        {Icon && <Icon size={16} />}
        {title && <span>{title}</span>}
      </div>
    )}
    {children}
  </div>
);

const Badge = ({ children }) => (
  <span className="px-3 py-1 rounded-full text-xs font-medium bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
    {children}
  </span>
);

const TechBadge = ({ name }) => (
  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 border border-slate-700 text-sm hover:bg-slate-700 transition-colors cursor-default">
    <div className="w-1.5 h-1.5 rounded-full bg-indigo-400"></div>
    {name}
  </div>
);

export default function Portfolio() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 selection:bg-indigo-500/30 font-sans pb-20">
      {/* Background Gradients */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
        
        {/* Header / Nav (Simplified) */}
        <header className="flex justify-between items-center mb-12">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center text-white font-bold">N</div>
            <span className="font-bold text-xl tracking-tight">Nick Wang</span>
          </div>
          <a 
            href="mailto:nickjuwang@gmail.com"
            className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-all text-sm font-medium"
          >
            <Mail size={16} />
            Get in Touch
          </a>
        </header>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-4 gap-4 auto-rows-min">

          {/* 1. Hero Card - Spans 2 cols, 2 rows */}
          <BentoCard className="md:col-span-4 lg:col-span-2 lg:row-span-2 min-h-[400px] justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-20 group-hover:opacity-100 transition-opacity duration-500">
               <Terminal size={120} className="text-indigo-500 rotate-12" />
            </div>
            
            <div className="space-y-6 relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 text-green-400 border border-green-500/20 text-xs font-medium animate-pulse">
                <span className="w-2 h-2 rounded-full bg-green-400"></span>
                Open to Opportunities
              </div>
              
              <div className="space-y-2">
                <h1 className="text-4xl sm:text-5xl font-bold text-white tracking-tight leading-tight">
                  Software Engineer & <br/>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">
                    AI Researcher
                  </span>
                </h1>
                <p className="text-lg text-slate-400 max-w-md">
                  Constructing scalable infrastructure and fine-tuning LLMs. 
                  Currently transforming data into intelligence at IRKM Lab.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 mt-8">
              <a href="https://github.com/nickaruwang" target="_blank" rel="noreferrer" className="flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white transition-colors font-medium">
                <Github size={20} />
                GitHub
              </a>
              <a href="https://linkedin.com/in/nickjunwang" target="_blank" rel="noreferrer" className="flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-600/10 text-blue-400 hover:bg-blue-600/20 border border-blue-600/20 transition-colors font-medium">
                <Linkedin size={20} />
                LinkedIn
              </a>
            </div>
          </BentoCard>

          {/* 2. Location & Resume - Stacked on small, split on large */}
          <BentoCard className="md:col-span-2 lg:col-span-1 justify-center items-center text-center gap-3 group" title="Location">
             <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center mb-1 group-hover:scale-110 transition-transform duration-300">
               <MapPin size={24} className="text-indigo-400" />
             </div>
             <h3 className="text-xl font-bold text-white">Fremont, CA</h3>
             <p className="text-sm text-slate-500">Bay Area Native</p>
          </BentoCard>

          <BentoCard className="md:col-span-2 lg:col-span-1 justify-center items-center text-center gap-3 cursor-pointer group hover:bg-indigo-600/10 transition-colors" title="Resume">
             <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center mb-1 group-hover:scale-110 transition-transform duration-300 group-hover:bg-indigo-500 text-indigo-400 group-hover:text-white">
               <FileText size={24} />
             </div>
             <h3 className="text-xl font-bold text-white">Download CV</h3>
             <p className="text-sm text-slate-500 group-hover:text-indigo-300">PDF Format</p>
          </BentoCard>

          {/* 3. Metrics / Key Highlights - Wide */}
          <BentoCard className="md:col-span-6 lg:col-span-2" title="Impact Highlights">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-slate-800/50 border border-slate-700/50">
                <div className="text-3xl font-bold text-white mb-1">60%</div>
                <div className="text-sm text-slate-400">
                  Improvement in recommendation precision via PEFT strategies on Qwen3.
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-slate-800/50 border border-slate-700/50">
                <div className="text-3xl font-bold text-white mb-1">40%</div>
                <div className="text-sm text-slate-400">
                  Boost in inference speed for Llama3 by integrating vLLM & custom generation.
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-slate-800/50 border border-slate-700/50">
                <div className="text-3xl font-bold text-white mb-1">3x</div>
                <div className="text-sm text-slate-400">
                  More relevant responses on IM-RAG models via PPO training.
                </div>
              </div>
               <div className="p-4 rounded-2xl bg-slate-800/50 border border-slate-700/50">
                <div className="text-3xl font-bold text-white mb-1">70%</div>
                <div className="text-sm text-slate-400">
                  Reduction in failing unit tests by optimizing CI/CD pipelines.
                </div>
              </div>
            </div>
          </BentoCard>

          {/* 4. Experience Timeline - Vertical - Tall Card */}
          <BentoCard className="md:col-span-3 lg:col-span-2 lg:row-span-2 overflow-y-auto custom-scrollbar" title="Professional Experience" icon={Briefcase}>
            <div className="space-y-8 mt-2">
              
              {/* Job 1 */}
              <div className="relative pl-6 border-l border-slate-800">
                <div className="absolute left-[-5px] top-0 w-2.5 h-2.5 rounded-full bg-indigo-500 ring-4 ring-slate-900" />
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline mb-2">
                  <h3 className="text-lg font-semibold text-white">Software Engineer Intern</h3>
                  <span className="text-xs font-mono text-slate-500">Oct 2024 - Present</span>
                </div>
                <div className="text-sm text-indigo-400 mb-3">IRKM Lab</div>
                <ul className="list-disc list-outside ml-4 space-y-2 text-sm text-slate-400">
                  <li>Implemented Parameter-Efficient Fine-Tuning (PEFT) on Qwen3, improving precision by 60%.</li>
                  <li>Developed TravelPlanner multi-agent system from scratch using Docker and high-reasoning LLMs.</li>
                  <li>Curated high-quality datasets via web scraping for conversational AI fine-tuning.</li>
                </ul>
              </div>

              {/* Job 2 */}
              <div className="relative pl-6 border-l border-slate-800">
                <div className="absolute left-[-5px] top-0 w-2.5 h-2.5 rounded-full bg-slate-600 ring-4 ring-slate-900" />
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline mb-2">
                  <h3 className="text-lg font-semibold text-white">Software Dev Intern</h3>
                  <span className="text-xs font-mono text-slate-500">Oct 2024 - Jan 2025</span>
                </div>
                <div className="text-sm text-indigo-400 mb-3">Bosch</div>
                <ul className="list-disc list-outside ml-4 space-y-2 text-sm text-slate-400">
                  <li>Optimized Llama3 inference speed by 40% (5.8s to 3.7s) using vLLM.</li>
                  <li>Migrated PPO training code to PPOv2 for GPU optimization.</li>
                  <li>Integrated custom LoRA weights to elevate LLM response complexity.</li>
                </ul>
              </div>

              {/* Job 3 */}
              <div className="relative pl-6 border-l border-slate-800">
                <div className="absolute left-[-5px] top-0 w-2.5 h-2.5 rounded-full bg-slate-600 ring-4 ring-slate-900" />
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline mb-2">
                  <h3 className="text-lg font-semibold text-white">Software Engineer Intern</h3>
                  <span className="text-xs font-mono text-slate-500">Jun 2023 - Sep 2023</span>
                </div>
                <div className="text-sm text-indigo-400 mb-3">Lawrence Berkeley National Lab</div>
                <ul className="list-disc list-outside ml-4 space-y-2 text-sm text-slate-400">
                  <li>Fixed 70% of failing unit tests for PDC API.</li>
                  <li>Streamlined researcher onboarding by 3+ hours through improved documentation.</li>
                </ul>
              </div>

               {/* Job 4 */}
              <div className="relative pl-6 border-l border-slate-800">
                 <div className="absolute left-[-5px] top-0 w-2.5 h-2.5 rounded-full bg-slate-600 ring-4 ring-slate-900" />
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline mb-2">
                  <h3 className="text-lg font-semibold text-white">AI/ML Research Intern</h3>
                  <span className="text-xs font-mono text-slate-500">Apr 2023 - Apr 2024</span>
                </div>
                <div className="text-sm text-indigo-400 mb-3">AIEA Lab</div>
                <p className="text-sm text-slate-400">
                  Increased accuracy of explainable AI driving system behavior by 10%.
                </p>
              </div>

            </div>
          </BentoCard>

          {/* 5. Tech Stack - Dense Grid */}
          <BentoCard className="md:col-span-3 lg:col-span-2" title="Technical Arsenal" icon={Code2}>
             <div className="flex flex-wrap gap-2">
               {['Python', 'C++', 'TypeScript', 'JavaScript', 'Java', 'Go', 'React', 'Angular', 'Flask', 'Django', 'AWS', 'Google Cloud', 'Docker', 'Kubernetes', 'PostgreSQL', 'Redis', 'TensorFlow', 'NumPy'].map((tech) => (
                 <TechBadge key={tech} name={tech} />
               ))}
             </div>
          </BentoCard>

          {/* 6. Education */}
          <BentoCard className="md:col-span-3 lg:col-span-2" title="Education" icon={GraduationCap}>
             <div className="space-y-4">
               <div className="flex justify-between items-start">
                 <div>
                   <h4 className="font-semibold text-white">M.S. Computer Science</h4>
                   <p className="text-sm text-indigo-400">University of California, Santa Cruz</p>
                 </div>
                 <div className="text-right">
                   <Badge>Dec 2025</Badge>
                 </div>
               </div>
               <div className="w-full h-px bg-slate-800" />
               <div className="flex justify-between items-start">
                 <div>
                   <h4 className="font-semibold text-white">B.S. Computer Science</h4>
                   <p className="text-sm text-indigo-400">University of California, Santa Cruz</p>
                 </div>
                 <div className="text-right">
                   <span className="text-xs text-slate-500">Jun 2024</span>
                 </div>
               </div>
             </div>
          </BentoCard>

          {/* 7. Projects - Carousel style or grid */}
          <BentoCard className="md:col-span-6 lg:col-span-4" title="Selected Projects" icon={Cpu}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-2">
              
              {/* Project 1 */}
              <div className="group relative rounded-xl overflow-hidden bg-slate-950 border border-slate-800 hover:border-indigo-500/50 transition-all p-5">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-2 bg-indigo-500/20 rounded-lg text-indigo-400">
                    <Database size={24} />
                  </div>
                  <a href="https://github.com/nickaruwang/PantryPal" target="_blank" rel="noreferrer" className="text-slate-500 hover:text-white transition-colors">
                    <ExternalLink size={20} />
                  </a>
                </div>
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-indigo-400 transition-colors">PantryPal</h3>
                <p className="text-sm text-slate-400 mb-4 line-clamp-2">
                  Mobile app for personal recipe curation using AI. Generate ingredient lists, discover trending dishes, and share meals with a social community.
                </p>
                <div className="flex gap-2">
                  <Badge>Mobile App</Badge>
                  <Badge>Social</Badge>
                </div>
              </div>

              {/* Project 2 */}
              <div className="group relative rounded-xl overflow-hidden bg-slate-950 border border-slate-800 hover:border-indigo-500/50 transition-all p-5">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-2 bg-emerald-500/20 rounded-lg text-emerald-400">
                    <ArrowUpRight size={24} />
                  </div>
                   <a href="https://github.com/nickaruwang/exchange_server" target="_blank" rel="noreferrer" className="text-slate-500 hover:text-white transition-colors">
                    <ExternalLink size={20} />
                  </a>
                </div>
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-emerald-400 transition-colors">Stock Trading Bot</h3>
                <p className="text-sm text-slate-400 mb-4 line-clamp-2">
                  Full-stack stock market app utilizing LLMs to execute trading algorithms based on natural language requests and trend analysis.
                </p>
                <div className="flex gap-2">
                  <Badge>FinTech</Badge>
                  <Badge>LLM</Badge>
                  <Badge>Full Stack</Badge>
                </div>
              </div>

            </div>
          </BentoCard>

        </div>

        <footer className="mt-20 text-center text-slate-600 text-sm">
          <p>© {new Date().getFullYear()} Nick Wang. Built with Next.js & Tailwind.</p>
        </footer>
      </div>
    </div>
  );
}