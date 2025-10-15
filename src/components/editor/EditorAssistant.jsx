import { useState } from 'react';

const EditorAssistant = ({ onAsk, onQuickAction, complianceChecks }) => {
  const [question, setQuestion] = useState('');
  
  const quickActions = [
    { id: 'structure', label: 'Sugerir estrutura', icon: '📋' },
    { id: 'legal', label: 'Verificar conformidade', icon: '⚖️' },
    { id: 'improve', label: 'Melhorar redação', icon: '✍️' }
  ];
  
  const handleAsk = (e) => {
    e.preventDefault();
    if (question.trim()) {
      onAsk(question);
      setQuestion('');
    }
  };
  
  return (
    <aside className="w-80 bg-white border-l border-gray-200 overflow-y-auto">
      <div className="p-4 space-y-6">
        {/* Pergunte à IA */}
        <div>
          <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
            <span>✨</span>
            <span>Pergunte à IA</span>
          </h3>
          <form onSubmit={handleAsk} className="space-y-2">
            <input
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Como posso ajudar?"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-ai-purple focus:border-transparent"
            />
            <button
              type="submit"
              disabled={!question.trim()}
              className="w-full px-4 py-2 bg-ai-purple text-white rounded-lg hover:bg-purple-700 transition-colors text-sm font-medium disabled:opacity-50"
            >
              Perguntar
            </button>
          </form>
        </div>
        
        {/* Ações Rápidas */}
        <div>
          <h3 className="font-semibold text-gray-900 mb-3">Ações Rápidas</h3>
          <div className="space-y-2">
            {quickActions.map(action => (
              <button
                key={action.id}
                onClick={() => onQuickAction(action.id)}
                className="w-full px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors text-sm font-medium text-gray-700 flex items-center gap-2"
              >
                <span>{action.icon}</span>
                <span>{action.label}</span>
              </button>
            ))}
          </div>
        </div>
        
        {/* Conformidade Legal */}
        <div>
          <h3 className="font-semibold text-gray-900 mb-3">Conformidade Legal</h3>
          <div className="space-y-2">
            {complianceChecks.map((check, index) => (
              <div key={index} className="flex items-start gap-2 text-sm">
                <span className={check.status === 'ok' ? 'text-green-600' : 'text-yellow-600'}>
                  {check.status === 'ok' ? '✓' : '⚠'}
                </span>
                <span className="text-gray-700">{check.item}</span>
              </div>
            ))}
          </div>
        </div>
        
        {/* Referências */}
        <div>
          <h3 className="font-semibold text-gray-900 mb-3">Referências</h3>
          <div className="space-y-2">
            <a href="#" className="block text-sm text-blue-600 hover:underline">
              📘 Lei 14.133/2021 (Nova Lei de Licitações)
            </a>
            <a href="#" className="block text-sm text-blue-600 hover:underline">
              📗 Guia de Elaboração de Termos de Referência
            </a>
            <a href="#" className="block text-sm text-blue-600 hover:underline">
              📙 Jurisprudência do TCU
            </a>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default EditorAssistant;
