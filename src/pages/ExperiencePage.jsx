import React from 'react';
import { Briefcase, Calendar, MapPin, Award } from 'lucide-react';

const ExperiencePage = () => {
  const experiences = [
    {
      title: "Senior Frontend Developer",
      company: "Tech Corp Indonesia",
      location: "Jakarta, Indonesia",
      period: "2022 - Present",
      description: [
        "Memimpin pengembangan aplikasi web menggunakan React dan TypeScript",
        "Meningkatkan performa aplikasi hingga 40% melalui code optimization",
        "Mentoring 3 junior developer dan melakukan code review",
        "Berkolaborasi dengan tim design untuk implementasi UI/UX"
      ]
    },
    {
      title: "Full Stack Developer",
      company: "Digital Innovation Lab",
      location: "Bandung, Indonesia",
      period: "2020 - 2022",
      description: [
        "Mengembangkan RESTful API menggunakan Node.js dan Express",
        "Membangun dashboard admin dengan React dan Tailwind CSS",
        "Integrasi database MongoDB dan PostgreSQL",
        "Implementasi authentication menggunakan JWT"
      ]
    },
    {
      title: "Junior Web Developer",
      company: "Creative Studio",
      location: "Surabaya, Indonesia",
      period: "2019 - 2020",
      description: [
        "Membantu pengembangan website company profile",
        "Maintenance dan bug fixing pada existing projects",
        "Optimasi SEO dan performa website",
        "Kolaborasi dengan tim marketing untuk landing pages"
      ]
    }
  ];

  const skills = [
    { name: "React/Next.js", level: 90, category: "Frontend" },
    { name: "Node.js/Express", level: 85, category: "Backend" },
    { name: "TypeScript", level: 80, category: "Language" },
    { name: "Tailwind CSS", level: 90, category: "Frontend" },
    { name: "MongoDB", level: 75, category: "Database" },
    { name: "PostgreSQL", level: 70, category: "Database" }
  ];

  return (
    <div className="min-h-full bg-white py-8 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm mb-4">
            <Briefcase size={16} />
            <span>My Journey</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-gray-900 via-gray-700 to-blue-600 bg-clip-text text-transparent">
            Work Experience
          </h1>
          <p className="text-gray-500 max-w-2xl mx-auto">
            4+ years of experience in web development, working with various technologies and teams
          </p>
        </div>

        {/* Experience Timeline */}
        <div className="space-y-8 mb-16">
          {experiences.map((exp, idx) => (
            <div 
              key={idx}
              className="bg-gray-50 rounded-xl p-6 border border-gray-200 hover:shadow-lg transition-all duration-300 animate-in fade-in slide-in-from-bottom-4"
              style={{ animationDelay: `${idx * 150}ms` }}
            >
              <div className="flex flex-wrap justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-gray-900">{exp.title}</h3>
                  <p className="text-blue-600 font-semibold mt-1">{exp.company}</p>
                </div>
                <div className="flex gap-4 text-sm text-gray-500">
                  <span className="flex items-center gap-1">
                    <Calendar size={14} />
                    {exp.period}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin size={14} />
                    {exp.location}
                  </span>
                </div>
              </div>
              <ul className="space-y-2">
                {exp.description.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-gray-600">
                    <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0"></span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Skills Section */}
        <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <Award size={24} className="text-blue-600" />
            Technical Skills
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {skills.map((skill, idx) => (
              <div key={idx} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-medium text-gray-700">{skill.name}</span>
                  <span className="text-gray-500">{skill.level}%</span>
                </div>
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-blue-600 rounded-full transition-all duration-1000"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
                <p className="text-xs text-gray-400">{skill.category}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExperiencePage;