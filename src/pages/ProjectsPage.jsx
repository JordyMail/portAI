import React from 'react';
import { FolderGit2, ExternalLink, Code2 } from 'lucide-react';

const ProjectsPage = () => {
  const projects = [
    {
      title: "E-Commerce Platform",
      description: "Full-stack e-commerce platform dengan React, Node.js, dan MongoDB",
      tech: ["React", "Node.js", "MongoDB", "Tailwind"],
      image: "https://via.placeholder.com/400x200",
      demo: "#",
      github: "#"
    },
    {
      title: "Mobile Banking App",
      description: "Aplikasi mobile banking dengan fitur keamanan tinggi",
      tech: ["React Native", "Express", "PostgreSQL"],
      image: "https://via.placeholder.com/400x200",
      demo: "#",
      github: "#"
    },
    {
      title: "AI Content Generator",
      description: "Generator konten berbasis AI menggunakan OpenAI API",
      tech: ["Python", "FastAPI", "React", "OpenAI"],
      image: "https://via.placeholder.com/400x200",
      demo: "#",
      github: "#"
    },
    {
      title: "Portfolio Dashboard",
      description: "Dashboard analytics untuk portfolio investasi",
      tech: ["Next.js", "TypeScript", "Chart.js", "Tailwind"],
      image: "https://via.placeholder.com/400x200",
      demo: "#",
      github: "#"
    }
  ];

  return (
    <div className="min-h-full bg-white py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm mb-4">
            <FolderGit2 size={16} />
            <span>My Work</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-gray-900 via-gray-700 to-blue-600 bg-clip-text text-transparent">
            Featured Projects
          </h1>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Berikut adalah beberapa project yang telah saya kerjakan. Setiap project mewakili dedikasi saya dalam menciptakan solusi digital yang inovatif.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, idx) => (
            <div 
              key={idx}
              className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 animate-in fade-in zoom-in duration-500"
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              <div className="h-48 bg-gradient-to-br from-gray-100 to-gray-200 relative overflow-hidden">
                <div className="absolute inset-0 bg-blue-600/10 flex items-center justify-center">
                  <FolderGit2 size={48} className="text-blue-600/40" />
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{project.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex gap-3">
                  <a href={project.demo} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm">
                    <ExternalLink size={14} />
                    Live Demo
                  </a>
                  <a href={project.github} className="flex items-center gap-2 px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors text-sm">
                    <Code2 size={14} />
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectsPage;