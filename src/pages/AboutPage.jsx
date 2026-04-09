import React from 'react';
import { User, Code2, Palette, Rocket, Award, Coffee } from 'lucide-react';

const AboutPage = () => {
  return (
    <div className="min-h-full bg-white py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm mb-4">
            <User size={16} />
            <span>About Me</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-gray-900 via-gray-700 to-blue-600 bg-clip-text text-transparent">
            More About Me
          </h1>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Kenali saya lebih dalam - seorang developer yang passionate dalam menciptakan solusi digital
          </p>
        </div>

        {/* Bio Section */}
        <div className="bg-gray-50 rounded-xl p-8 mb-8 border border-gray-200 animate-in fade-in slide-in-from-left-5 duration-700">
          <div className="flex flex-col md:flex-row gap-8">
            <div className="md:w-1/3">
              <div className="w-48 h-48 mx-auto bg-gradient-to-br from-blue-600 to-blue-400 rounded-full flex items-center justify-center">
                <span className="text-6xl text-white">JM</span>
              </div>
            </div>
            <div className="md:w-2/3">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Jordy Mail</h2>
              <p className="text-gray-600 mb-4">
                Saya adalah Full Stack Developer dengan pengalaman lebih dari 4 tahun dalam pengembangan web. 
                Saya memiliki passion dalam membangun aplikasi yang tidak hanya berfungsi dengan baik, 
                tetapi juga memberikan pengalaman pengguna yang luar biasa.
              </p>
              <p className="text-gray-600 mb-4">
                Berpengalaman dalam berbagai teknologi modern seperti React, Node.js, TypeScript, dan database 
                management. Saya selalu bersemangat untuk belajar teknologi baru dan menerapkannya dalam project nyata.
              </p>
              <div className="flex gap-4 mt-6">
                <div className="flex items-center gap-2 text-gray-600">
                  <Code2 size={18} className="text-blue-600" />
                  <span className="text-sm">Clean Code</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Rocket size={18} className="text-blue-600" />
                  <span className="text-sm">Fast Learning</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Coffee size={18} className="text-blue-600" />
                  <span className="text-sm">Team Player</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-gray-50 rounded-xl p-6 text-center border border-gray-200 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 animate-in fade-in zoom-in duration-500">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Code2 size={24} className="text-blue-600" />
            </div>
            <h3 className="font-bold text-gray-900 mb-2">Quality Code</h3>
            <p className="text-sm text-gray-500">
              Menulis kode yang bersih, maintainable, dan mengikuti best practices
            </p>
          </div>
          
          <div className="bg-gray-50 rounded-xl p-6 text-center border border-gray-200 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 animate-in fade-in zoom-in duration-500 delay-100">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Palette size={24} className="text-blue-600" />
            </div>
            <h3 className="font-bold text-gray-900 mb-2">Creative Design</h3>
            <p className="text-sm text-gray-500">
              Menggabungkan fungsionalitas dengan desain yang menarik dan modern
            </p>
          </div>
          
          <div className="bg-gray-50 rounded-xl p-6 text-center border border-gray-200 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 animate-in fade-in zoom-in duration-500 delay-200">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Award size={24} className="text-blue-600" />
            </div>
            <h3 className="font-bold text-gray-900 mb-2">Problem Solver</h3>
            <p className="text-sm text-gray-500">
              Menyelesaikan tantangan teknis dengan pendekatan sistematis
            </p>
          </div>
        </div>

        {/* Fun Facts */}
        <div className="bg-gradient-to-r from-blue-50 to-gray-50 rounded-xl p-8 border border-gray-200">
          <h3 className="text-xl font-bold text-gray-900 mb-6 text-center">Fun Facts</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">50+</div>
              <p className="text-sm text-gray-500 mt-1">Coffee Cups</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">100+</div>
              <p className="text-sm text-gray-500 mt-1">Commits/Month</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">10+</div>
              <p className="text-sm text-gray-500 mt-1">Open Source</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">24/7</div>
              <p className="text-sm text-gray-500 mt-1">Learning</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;