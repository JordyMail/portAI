// ChatInput.jsx
import { Plus, Mic, Send, Loader2 } from 'lucide-react';
import { suggestions } from '../../data/navigation';
import { useState, useEffect, useRef } from 'react';

const ChatInput = ({ value, onChange, onSubmit, isLoading }) => {
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0);
  
  const phrases = [
    "Ask anything about my portfolio...",
    "View my latest projects...",
    "Learn about my skills & technologies...",
    "Ask about my experience...",
    "Discuss my career...",
    "Explore my achievements..."
  ];

  useEffect(() => {
    let timer;
    const currentPhrase = phrases[currentPhraseIndex];
    
    if (isDeleting) {
      if (displayText === '') {
        setIsDeleting(false);
        setCurrentPhraseIndex((prev) => (prev + 1) % phrases.length);
        timer = setTimeout(() => {}, 500);
      } else {
        timer = setTimeout(() => {
          setDisplayText(prev => prev.slice(0, -1));
        }, 50);
      }
    } else {
      if (displayText === currentPhrase) {
        timer = setTimeout(() => {
          setIsDeleting(true);
        }, 2000);
      } else {
        timer = setTimeout(() => {
          setDisplayText(currentPhrase.slice(0, displayText.length + 1));
        }, 100);
      }
    }
    
    return () => clearTimeout(timer);
  }, [displayText, isDeleting, currentPhraseIndex, phrases]);

  return (
    <div className="w-full max-w-3xl relative group animate-in fade-in slide-in-from-bottom-6 duration-700 delay-200">
      <div className="relative flex items-center bg-white rounded-2xl p-2 border border-gray-200 shadow-lg transition-all focus-within:shadow-xl focus-within:border-blue-300">
        
        {/* Plus Button */}
        <button className="p-2 ml-1 hover:bg-gray-100 rounded-full transition-colors text-gray-500">
          <Plus size={22} />
        </button>

        <input 
          type="text" 
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={displayText}
          className="flex-1 bg-transparent border-none focus:outline-none focus:ring-0 text-gray-900 px-4 py-3 text-base placeholder-gray-400"
          onKeyPress={(e) => {
            if (e.key === 'Enter' && value.trim() && !isLoading) {
              onSubmit(value);
            }
          }}
          disabled={isLoading}
        />

        {/* Cursor animation for placeholder */}
        <style jsx>{`
          input::placeholder {
            opacity: 0.7;
            transition: opacity 0.3s ease;
          }
          input:focus::placeholder {
            opacity: 0.5;
          }
        `}</style>

        {/* Action Buttons */}
        <div className="flex items-center gap-1 mr-1">
          <button className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500">
            <Mic size={20} />
          </button>
          <button 
            onClick={() => value.trim() && !isLoading && onSubmit(value)}
            disabled={isLoading}
            className="p-2.5 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-all flex items-center justify-center shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
          </button>
        </div>
      </div>
      
      {/* Suggested Questions */}
      <div className="flex flex-wrap justify-center gap-2 mt-6">
        {suggestions.map((suggestion, idx) => (
          <button
            key={idx}
            onClick={() => !isLoading && onChange(suggestion)}
            disabled={isLoading}
            className="px-3 py-1.5 bg-gray-50 hover:bg-gray-100 rounded-full text-sm text-gray-600 transition-colors border border-gray-200 disabled:opacity-50"
          >
            {suggestion}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ChatInput;