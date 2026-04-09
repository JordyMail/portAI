import { Plus, Mic, AudioLines } from 'lucide-react';
import { suggestions } from '../../data/navigation';

const ChatInput = ({ value, onChange, onSubmit }) => {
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
          placeholder="Ask anything about my portfolio..." 
          className="flex-1 bg-transparent border-none focus:outline-none focus:ring-0 text-gray-900 px-4 py-3 text-base placeholder-gray-400"
          onKeyPress={(e) => {
            if (e.key === 'Enter' && value.trim()) {
              onSubmit(value);
            }
          }}
        />

        {/* Action Buttons */}
        <div className="flex items-center gap-1 mr-1">
          <button className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500">
            <Mic size={20} />
          </button>
          <button 
            onClick={() => value.trim() && onSubmit(value)}
            className="p-2.5 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-all flex items-center justify-center shadow-md hover:shadow-lg"
          >
            <AudioLines size={18} />
          </button>
        </div>
      </div>
      
      {/* Suggested Questions */}
      <div className="flex flex-wrap justify-center gap-2 mt-6">
        {suggestions.map((suggestion, idx) => (
          <button
            key={idx}
            onClick={() => onChange(suggestion)}
            className="px-3 py-1.5 bg-gray-50 hover:bg-gray-100 rounded-full text-sm text-gray-600 transition-colors border border-gray-200"
          >
            {suggestion}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ChatInput;