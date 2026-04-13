import { useState, useCallback, useRef, useEffect } from 'react';
import HeroSection from '../components/home/HeroSection';
import ChatInput from '../components/home/ChatInput';
import StatsCards from '../components/home/StatsCards';
import ChatMessage from '../components/home/ChatMessage';

const HomePage = () => {
  const [inputValue, setInputValue] = useState('');
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [retryingMessageId, setRetryingMessageId] = useState(null);
  const [isVisible, setIsVisible] = useState(false);
  
  const [sessionId] = useState(() => {
    return 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
  });

  // Transisi saat halaman dimuat
  useEffect(() => {
    // Trigger fade-in after component mounts
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 50);
    
    return () => clearTimeout(timer);
  }, []);

  // Fungsi untuk mengirim pesan dengan retry logic
  const sendMessage = useCallback(async (message, retryCount = 0, originalMessageIndex = null) => {
    try {
      const response = await fetch('http://localhost:3001/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          message: message,
          sessionId: sessionId,
          retryCount: retryCount
        }),
      });
      
      const data = await response.json();
      
      if (response.ok) {
        const assistantMessage = { 
          role: 'assistant', 
          content: data.reply,
          timestamp: Date.now()
        };
        
        if (originalMessageIndex !== null) {
          // Update existing message (replace error with success)
          setMessages(prev => {
            const newMessages = [...prev];
            newMessages[originalMessageIndex + 1] = assistantMessage;
            return newMessages;
          });
        } else {
          // Add new assistant message
          setMessages(prev => [...prev, assistantMessage]);
        }
        return { success: true };
      } else {
        // Check if we can retry
        if (data.canRetry && retryCount < 3) {
          console.log(`Retrying... Attempt ${retryCount + 1}`);
          // Wait before retry
          await new Promise(resolve => setTimeout(resolve, 2000));
          return await sendMessage(message, retryCount + 1, originalMessageIndex);
        } else {
          // Show error message
          const errorMessage = { 
            role: 'assistant', 
            content: data.error || 'Maaf, terjadi kesalahan. Silakan coba lagi nanti.',
            isError: true,
            originalMessage: message,
            timestamp: Date.now()
          };
          
          if (originalMessageIndex !== null) {
            setMessages(prev => {
              const newMessages = [...prev];
              newMessages[originalMessageIndex + 1] = errorMessage;
              return newMessages;
            });
          } else {
            setMessages(prev => [...prev, errorMessage]);
          }
          return { success: false, error: data.error };
        }
      }
    } catch (error) {
      console.error('Network error:', error);
      
      // Retry on network error
      if (retryCount < 3) {
        console.log(`Network error, retrying... Attempt ${retryCount + 1}`);
        await new Promise(resolve => setTimeout(resolve, 2000));
        return await sendMessage(message, retryCount + 1, originalMessageIndex);
      }
      
      const errorMessage = { 
        role: 'assistant', 
        content: 'Maaf, tidak dapat terhubung ke server. Pastikan backend server berjalan di port 3001.',
        isError: true,
        originalMessage: message,
        timestamp: Date.now()
      };
      
      if (originalMessageIndex !== null) {
        setMessages(prev => {
          const newMessages = [...prev];
          newMessages[originalMessageIndex + 1] = errorMessage;
          return newMessages;
        });
      } else {
        setMessages(prev => [...prev, errorMessage]);
      }
      return { success: false };
    }
  }, [sessionId]);

  const handleSubmit = async (value) => {
    if (!value.trim() || isLoading) return;
    
    // Add user message
    const userMessage = { role: 'user', content: value, timestamp: Date.now() };
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);
    
    // Add temporary loading message
    const loadingMessage = { role: 'assistant', content: '', isLoading: true, timestamp: Date.now() };
    setMessages(prev => [...prev, loadingMessage]);
    const loadingIndex = messages.length + 1;
    
    const result = await sendMessage(value, 0, messages.length);
    
    // Remove loading message if something went wrong and we already have a response
    if (!result.success) {
      setMessages(prev => prev.filter((_, idx) => idx !== loadingIndex));
    }
    
    setIsLoading(false);
    setRetryingMessageId(null);
  };

  // Fungsi manual retry untuk pesan error
  const handleRetry = async (message, errorMessageIndex) => {
    if (isLoading) return;
    
    setIsLoading(true);
    setRetryingMessageId(errorMessageIndex);
    
    // Replace error message with loading
    setMessages(prev => {
      const newMessages = [...prev];
      newMessages[errorMessageIndex] = { role: 'assistant', content: '', isLoading: true, timestamp: Date.now() };
      return newMessages;
    });
    
    await sendMessage(message, 0, errorMessageIndex - 1);
    setIsLoading(false);
    setRetryingMessageId(null);
  };

  const clearChat = async () => {
    try {
      await fetch(`http://localhost:3001/api/chat/history/${sessionId}`, {
        method: 'DELETE',
      });
    } catch (error) {
      console.error('Error clearing history:', error);
    }
    setMessages([]);
  };

  return (
    <div className={`flex flex-col px-4 py-8 min-h-full transition-all duration-700 ease-out ${
      isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
    }`}>
      <div className="flex flex-col items-center justify-center flex-1">
        <HeroSection />
        
        {/* Chat Messages Area */}
        {messages.length > 0 && (
          <div className="w-full max-w-3xl mb-6 overflow-y-auto space-y-3">
            {messages.map((msg, idx) => (
              <ChatMessage 
                key={idx} 
                message={msg} 
                onRetry={msg.isError ? () => handleRetry(msg.originalMessage, idx) : undefined}
                isRetrying={retryingMessageId === idx}
              />
            ))}
          </div>
        )}
        
        <ChatInput 
          value={inputValue}
          onChange={setInputValue}
          onSubmit={handleSubmit}
          isLoading={isLoading}
        />
        
        {messages.length > 0 && (
          <button 
            onClick={clearChat}
            className="mt-4 text-xs text-gray-400 hover:text-gray-600 transition-colors"
          >
            Clear chat history
          </button>
        )}
        
        <StatsCards />
      </div>
      
      {/* Footer Note */}
      <footer className="p-4 text-center mt-8 w-full">
        <p className="text-xs text-gray-400">
          PortfolioAI Assistant • Powered by Google Gemini • Silakan gunakan menu sidebar untuk navigasi lengkap
        </p>
      </footer>
    </div>
  );
};

export default HomePage;