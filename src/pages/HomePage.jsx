import { useState } from 'react';
import HeroSection from '../components/home/HeroSection';
import ChatInput from '../components/home/ChatInput';
import StatsCards from '../components/home/StatsCards';

const HomePage = () => {
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = (value) => {
    alert(`Demo: "${value}" - This is a portfolio demo. Silakan gunakan menu navigasi di sidebar.`);
    setInputValue('');
  };

  return (
    <div className="flex flex-col items-center justify-center px-4 py-8 min-h-full">
      <HeroSection />
      <ChatInput 
        value={inputValue}
        onChange={setInputValue}
        onSubmit={handleSubmit}
      />
      <StatsCards />
      
      {/* Footer Note */}
      <footer className="p-4 text-center mt-8 w-full">
        <p className="text-xs text-gray-400">
          PortfolioAI Assistant • Demo interaktif • Silakan gunakan menu sidebar untuk navigasi lengkap
        </p>
      </footer>
    </div>
  );
};

export default HomePage;