import { User, Bot, RefreshCw, Loader2 } from 'lucide-react';

const ChatMessage = ({ message, onRetry, isRetrying }) => {
  const isUser = message.role === 'user';
  const isLoading = message.isLoading;
  const isError = message.isError;
  
  return (
    <div className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-2 duration-300`}>
      {!isUser && (
        <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${isError ? 'bg-red-100' : 'bg-blue-100'}`}>
          <Bot size={16} className={isError ? 'text-red-600' : 'text-blue-600'} />
        </div>
      )}
      
      <div className={`max-w-[80%] ${isUser ? 'bg-blue-600 text-white rounded-2xl rounded-tr-md' : isError ? 'bg-red-50 text-red-800 border border-red-200 rounded-2xl rounded-tl-md' : 'bg-gray-100 text-gray-800 rounded-2xl rounded-tl-md'} px-4 py-2`}>
        {isLoading ? (
          <div className="flex gap-1">
            <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
            <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
            <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
          </div>
        ) : (
          <>
            <p className="text-sm whitespace-pre-wrap">{message.content}</p>
            {isError && onRetry && (
              <button 
                onClick={onRetry}
                disabled={isRetrying}
                className="mt-2 flex items-center gap-1 text-xs text-red-600 hover:text-red-700 transition-colors disabled:opacity-50"
              >
                {isRetrying ? (
                  <Loader2 size={12} className="animate-spin" />
                ) : (
                  <RefreshCw size={12} />
                )}
                <span>Coba lagi</span>
              </button>
            )}
          </>
        )}
      </div>
      
      {isUser && (
        <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0">
          <User size={16} className="text-gray-600" />
        </div>
      )}
    </div>
  );
};

export default ChatMessage;