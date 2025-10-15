import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import ChatMessage from '../components/chat/ChatMessage';
import ChatInput from '../components/chat/ChatInput';
import { initialChatMessages } from '../data/mockContent';

const Chat = () => {
  const { projectId } = useParams();
  const { projects } = useAppContext();
  const navigate = useNavigate();
  const [messages, setMessages] = useState(initialChatMessages);
  
  const project = projects.find(p => p.id === parseInt(projectId));
  
  if (!project) {
    return (
      <div className="p-8">
        <div className="text-center py-16">
          <span className="text-6xl mb-4 block">❌</span>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            Projeto não encontrado
          </h3>
          <button
            onClick={() => navigate('/')}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            Voltar para Dashboard
          </button>
        </div>
      </div>
    );
  }
  
  const handleSendMessage = (content) => {
    const newMessage = {
      id: messages.length + 1,
      sender: 'user',
      content
    };
    setMessages([...messages, newMessage]);
    
    // Simular resposta da IA
    setTimeout(() => {
      setMessages(prev => [...prev, {
        id: prev.length + 1,
        sender: 'ai',
        content: 'Esta é uma resposta simulada da IA. Em produção, aqui seria integrada uma API de IA real para responder às perguntas sobre licitações e auxiliar na elaboração de documentos.'
      }]);
    }, 1000);
  };
  
  return (
    <div className="h-[calc(100vh-80px)] flex flex-col">
      <div className="bg-white border-b border-gray-200 p-6">
        <button
          onClick={() => navigate(`/projeto/${projectId}`)}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4 transition-colors"
        >
          <span>←</span>
          <span className="text-sm font-medium">Voltar ao Projeto</span>
        </button>
        
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-ai-purple flex items-center justify-center text-white font-semibold text-xl">
            AI
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Assistente IA - {project.name}
            </h1>
            <p className="text-gray-600 text-sm">
              Tire dúvidas sobre licitações e elaboração de documentos
            </p>
          </div>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto bg-gray-50 p-6">
        <div className="max-w-4xl mx-auto">
          {messages.map(message => (
            <ChatMessage key={message.id} message={message} />
          ))}
        </div>
      </div>
      
      <div className="bg-white max-w-4xl mx-auto w-full">
        <ChatInput
          onSend={handleSendMessage}
          placeholder="Faça uma pergunta sobre licitações ou elaboração de documentos..."
        />
      </div>
    </div>
  );
};

export default Chat;
