import React from 'react';
import { Search, Code2, Palette, Globe } from 'lucide-react';

const PortfolioPage = () => {
  return (
    <div className="min-h-full bg-white py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm mb-4">
            <Search size={16} />
            <span>My Portfolio</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-gray-900 via-gray-700 to-blue-600 bg-clip-text text-transparent">
            Portfolio Collection
          </h1>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Kumpulan karya terbaik saya dalam pengembangan web dan aplikasi
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[1, 2, 3, 4].map((item, idx) => (
            <div key={idx} className="bg-gray-50 rounded-xl p-6 border border-gray-200 hover:shadow-lg transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  {idx === 0 && <Code2 size={24} className="text-blue-600" />}
                  {idx === 1 && <Palette size={24} className="text-blue-600" />}
                  {idx === 2 && <Globe size={24} className="text-blue-600" />}
                  {idx === 3 && <Search size={24} className="text-blue-600" />}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {idx === 0 && "Web Development"}
                    {idx === 1 && "UI/UX Design"}
                    {idx === 2 && "Mobile Apps"}
                    {idx === 3 && "Consulting"}
                  </h3>
                  <p className="text-gray-600">
                    {idx === 0 && "Pengembangan website responsive dengan teknologi modern"}
                    {idx === 1 && "Desain antarmuka yang intuitif dan user-friendly"}
                    {idx === 2 && "Aplikasi mobile cross-platform dengan performa optimal"}
                    {idx === 3 && "Konsultasi teknis untuk solusi digital terbaik"}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PortfolioPage;