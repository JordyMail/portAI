const HeroSection = () => {
  return (
    <div className="text-center mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm mb-4">
        <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></div>
        <span>AI Assistant Active</span>
      </div>
      <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-gray-900 via-gray-700 to-blue-600 bg-clip-text text-transparent">
        Selamat datang di portfolio saya!
      </h1>
      <p className="text-gray-500 max-w-md mx-auto">
        Saya Jordy Mail - Full Stack Developer. Ada yang bisa saya bantu hari ini?
      </p>
    </div>
  );
};

export default HeroSection;