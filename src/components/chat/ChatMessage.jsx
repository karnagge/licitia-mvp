const ChatMessage = ({ message }) => {
  const isUser = message.sender === 'user';
  
  return (
    <div className={`flex gap-3 ${isUser ? 'justify-end' : ''} mb-4`}>
      {!isUser && (
        <div className="w-10 h-10 rounded-full bg-ai-purple flex items-center justify-center text-white font-semibold flex-shrink-0">
          AI
        </div>
      )}
      
      <div
        className={`max-w-[70%] px-4 py-3 rounded-lg ${
          isUser
            ? 'bg-blue-600 text-white'
            : 'bg-white border border-gray-200 text-gray-900'
        }`}
      >
        <p className="text-sm leading-relaxed">{message.content}</p>
        {message.timestamp && (
          <p className={`text-xs mt-2 ${isUser ? 'text-blue-100' : 'text-gray-500'}`}>
            {message.timestamp}
          </p>
        )}
      </div>
      
      {isUser && (
        <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-semibold flex-shrink-0">
          U
        </div>
      )}
    </div>
  );
};

export default ChatMessage;
