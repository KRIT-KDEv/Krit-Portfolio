import React from 'react';
import Image from 'next/image';
import { Github, ExternalLink, Mail, Terminal, Database, Layout } from 'lucide-react';

const PortfolioMockup = () => {
  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans">
      {/* --- Navigation --- */}
      <nav className="sticky top-0 z-50 bg-slate-900/80 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">
          <span className="text-xl font-bold bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
            KRIT.DEV
          </span>
          <div className="space-x-8 hidden md:flex text-sm font-medium">
            <a href="#about" className="hover:text-blue-400 transition">About</a>
            <a href="#skills" className="hover:text-blue-400 transition">Skills</a>
            <a href="#projects" className="hover:text-blue-400 transition">Projects</a>
            <a href="#contact" className="hover:text-blue-400 transition">Contact</a>
          </div>
        </div>
      </nav>

      {/* --- Hero Section --- */}
      <header className="max-w-5xl mx-auto px-6 pt-24 pb-16 text-center md:text-left md:flex items-center">
        <div className="flex-1">
          <h2 className="text-blue-400 font-mono mb-4 text-lg underline decoration-emerald-500 underline-offset-8">Hello, I'm Krit Klinputsorn</h2>
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
            Full-stack <br /> <span className="text-slate-400">Developer Intern.</span>
          </h1>
          {/* <div className="flex flex-wrap gap-4 justify-center md:justify-start">
            <button className="bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-lg font-semibold transition shadow-lg shadow-blue-900/20">
              View My Work
            </button>
            <button className="border border-slate-700 hover:bg-slate-800 px-8 py-3 rounded-lg font-semibold transition">
              Resume (PDF)
            </button>
          </div> */}
        </div>
        <div className="hidden md:block flex-1 pl-12">
          <div className="relative w-64 h-64 mx-auto">
            {/* ใส่รูปโปรไฟล์ของคุณตรงนี้ */}
            <div className="absolute inset-0 bg-blue-500 rounded-full blur-3xl opacity-20 animate-pulse"></div>
            <div className="relative bg-slate-800 w-full h-full rounded-2xl border border-slate-700 overflow-hidden flex items-center justify-center">
              <Terminal size={80} className="text-blue-400 opacity-50" />
              <Image
                src="/Profile-rs.jpg"
                alt="Krit Klinputsorn Profile"
                fill
                className="object-cover object-top hover:scale-105 transition-transform duration-500"
                priority
              />
            </div>
          </div>
        </div>
      </header>

      {/* --- Skills Section --- */}
      <section id="skills" className="max-w-5xl mx-auto px-6 py-20">
        <h3 className="text-3xl font-bold mb-12 flex items-center gap-4">
          <span className="text-blue-400">01.</span> Tech Stack
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-6 bg-slate-800/50 rounded-xl border border-slate-800">
            <Layout className="text-emerald-400 mb-4" />
            <h4 className="font-bold mb-3 text-lg">Frontend</h4>
            <p className="text-sm text-slate-400 leading-6">React, Next.js,Nuxt.Js, Tailwind CSS, TypeScript</p>
          </div>
          <div className="p-6 bg-slate-800/50 rounded-xl border border-slate-800">
            <Terminal className="text-blue-400 mb-4" />
            <h4 className="font-bold mb-3 text-lg">Backend</h4>
            <p className="text-sm text-slate-400 leading-6">Node.js (Express), Python, Go, REST APIs</p>
          </div>
          <div className="p-6 bg-slate-800/50 rounded-xl border border-slate-800">
            <Database className="text-purple-400 mb-4" />
            <h4 className="font-bold mb-3 text-lg">Database & DevOps</h4>
            <p className="text-sm text-slate-400 leading-6">MySQL,PostgreSQL, MongoDB, Docker, Git</p>
          </div>
        </div>
      </section>

      {/* --- Projects Section --- */}
      <section id="projects" className="max-w-5xl mx-auto px-6 py-20">
        <h3 className="text-3xl font-bold mb-12 flex items-center gap-4">
          <span className="text-blue-400">02.</span> My Portfolio Projects
        </h3>
        <div className="grid grid-cols-1 gap-24">

          {/* Project 1: YouTube Clone (Image Left) */}
          <div className="group relative grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="bg-slate-800 rounded-xl h-64 overflow-hidden border border-slate-700 relative group-hover:border-red-500/50 transition-all shadow-lg">
              {/* Image Project */}
              <Image
                src="/Yt-clone-pj1.png"
                alt="YouTube Clone Preview"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
                priority
              />
              <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-transparent transition-colors duration-500"></div>
              <div className="w-full h-full bg-gradient-to-br from-red-600/10 to-slate-900 flex items-center justify-center text-slate-500">
                <span className="text-sm italic text-slate-600">[ YouTube Clone Preview ]</span>
              </div>
            </div>
            <div>
              <h4 className="text-2xl font-bold mb-4 text-white">YouTube Clone Full-stack</h4>
              <p className="text-slate-400 mb-6 bg-slate-800 p-6 rounded-lg md:-ml-12 relative z-10 shadow-2xl border border-slate-700/50 leading-relaxed">
                A comprehensive Full-stack development project built to master end-to-end web architecture. Developed a YouTube Clone featuring a React-based frontend and a Node.js/MySQL backend,
                focusing on complex state management, RESTful API integration, and efficient database schema design
              </p>
              <div className="flex gap-4 text-xs font-mono text-slate-500 mb-6">
                <span>React</span> <span>Node.js</span> <span>MySQL</span> <span>Express</span>
              </div>
              <div className="flex gap-6">
                <a href="https://github.com/KRIT-KDEv/YouTube-Clone-React-MySQL-Fullstack-Project"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-400 transition flex items-center gap-2 text-sm"><Github size={18} /> Repository</a>
                <a href="#" className="hover:text-blue-400 transition flex items-center gap-2 text-sm"><ExternalLink size={18} /> Demo</a>
              </div>
            </div>
          </div>

          {/* Project 2: Finance Bot (Text Left) */}
          <div className="group relative grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="order-last md:order-first">
              <h4 className="text-2xl font-bold mb-4 text-emerald-300 md:text-left text-right">Remote PC Control Bot </h4>
              <p className="text-slate-400 mb-6 bg-slate-800 p-6 rounded-lg md:-mr-12 relative z-10 shadow-2xl border border-slate-700/50 leading-relaxed md:text-left text-right">
                A remote PC management system integrated with the Telegram API, developed using Python. This bot enables users to monitor system status, capture screenshots, and execute power commands like
                Shutdown or Restart remotely through a secure chat interface.
              </p>
              <div className="flex gap-4 text-xs font-mono text-slate-500 mb-6 justify-end md:justify-start">
                <span>Python/Node.js</span><span>Telegram API</span>
              </div>
              <div className="flex gap-6 justify-end md:justify-start">
                <a href="https://github.com/KRIT-KDEv/Remote-PC-Control-Bot" 
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-emerald-400 transition flex items-center gap-2 text-sm"><Github size={18} /> Repository</a>
                <a href="#" className="hover:text-emerald-400 transition flex items-center gap-2 text-sm"><ExternalLink size={18} /> Bot Demo</a>
              </div>
            </div>
            <div className="bg-slate-800 rounded-xl h-64 overflow-hidden border border-slate-700 relative group-hover:border-emerald-500/50 transition-all shadow-lg">
              {/* Image Project */}
              <Image
                src="/Finance-bot-pj2.jpg"
                alt="YouTube Clone Preview"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
                priority
              />
              <div className="w-full h-full bg-gradient-to-br from-emerald-600/10 to-slate-900 flex items-center justify-center text-slate-500">
                <span className="text-sm italic text-slate-600">[ Finance Bot Preview ]</span>
              </div>
            </div>
          </div>

          {/* Project 3: MERN Stack Showcase (Image Left) */}
          <div className="group relative grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="bg-slate-800 rounded-xl h-64 overflow-hidden border border-slate-700 relative group-hover:border-blue-500/50 transition-all shadow-lg">
              {/* Image Project */}
              <Image
                src="/mernstack-pj3.png"
                alt="YouTube Clone Preview"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
                priority
              />
              <div className="w-full h-full bg-gradient-to-br from-blue-600/10 to-slate-900 flex items-center justify-center text-slate-500">
                <span className="text-sm italic text-slate-600">[ MERN Stack App Preview ]</span>
              </div>
            </div>
            <div>
              <h4 className="text-2xl font-bold mb-4 text-white">MERN Stack Post Application</h4>
              <p className="text-slate-400 mb-6 bg-slate-800 p-6 rounded-lg md:-ml-12 relative z-10 shadow-2xl border border-slate-700/50 leading-relaxed">
                A Full-stack Content Management application built using the MERN Stack (MongoDB, Express, React, Node.js). This project focuses on implementing a seamless request-response cycle between the client and server. It supports full CRUD operations for message posting with a persistent MongoDB database,
                demonstrating a solid understanding of RESTful API design and end-to-end data flow.
              </p>
              <div className="flex gap-4 text-xs font-mono text-slate-500 mb-6">
                <span>MongoDB</span> <span>Express</span> <span>React</span> <span>Node.js</span>
              </div>
              <div className="flex gap-6">
                <a href="https://github.com/KRIT-KDEv/MERN-STACK-reac-vite" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-400 transition flex items-center gap-2 text-sm"><Github size={18} /> Repository</a>
                <a href="#" className="hover:text-blue-400 transition flex items-center gap-2 text-sm"><ExternalLink size={18} /> Demo</a>
              </div>
            </div>
          </div>

          {/* Project 4: Auth.js Project (Text Left) */}
          <div className="group relative grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="order-last md:order-first">
              <h4 className="text-2xl font-bold mb-4 text-purple-300 md:text-left text-right">Secure Portal with Auth.js</h4>
              <p className="text-slate-400 mb-6 bg-slate-800 p-6 rounded-lg md:-mr-12 relative z-10 shadow-2xl border border-slate-700/50 leading-relaxed md:text-left text-right">
                A secure user management portal developed with Next.js and Auth.js (NextAuth). The project focuses on implementing a custom authentication flow, including user registration and credential-based login systems. It emphasizes secure Session Management
                and Protected Routing to ensure that sensitive data is only accessible to authorized users
              </p>
              <div className="flex gap-4 text-xs font-mono text-slate-500 mb-6 justify-end md:justify-start">
                <span>Next.js</span> <span>Auth.js</span> <span>JavaScript</span> <span>PostgreSQL</span>
              </div>
              <div className="flex gap-6 justify-end md:justify-start">
                <a href="https://github.com/KRIT-KDEv/NextAuth-Login" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-purple-400 transition flex items-center gap-2 text-sm"><Github size={18} /> Repository</a>
                <a href="#" className="hover:text-purple-400 transition flex items-center gap-2 text-sm"><ExternalLink size={18} /> Demo</a>
              </div>
            </div>
            <div className="bg-slate-800 rounded-xl h-64 overflow-hidden border border-slate-700 relative group-hover:border-purple-500/50 transition-all shadow-lg">
              {/* Image Project */}
              <Image
                src="/Authlogin-pj4.png"
                alt="YouTube Clone Preview"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
                priority
              />
              <div className="w-full h-full bg-gradient-to-br from-purple-600/10 to-slate-900 flex items-center justify-center text-slate-500">
                <span className="text-sm italic text-slate-600">[ Auth.js Project Preview ]</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* --- Footer & Contact --- */}
      <footer id="contact" className="border-t border-slate-800 py-20 text-center">
        <h3 className="text-3xl font-bold mb-6">Get In Touch</h3>
        <p className="text-slate-400 mb-10 max-w-md mx-auto">
          
        </p>
        <a
          href="/Krit-Resume.pdf"
          target="_blank"        
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 border border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-slate-900 px-8 py-4 rounded-lg font-bold transition duration-300"
        >
          <Mail size={20} /> View My Resume
        </a>
        <div className="mt-20 text-slate-600 text-sm">
          Built with React & Tailwind CSS | Deploy on Vercel
        </div>
      </footer>
    </div>
  );
};

export default PortfolioMockup;