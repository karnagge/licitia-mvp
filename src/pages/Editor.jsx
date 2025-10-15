import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import EditorSidebar from '../components/editor/EditorSidebar';
import EditorToolbar from '../components/editor/EditorToolbar';
import EditorContent from '../components/editor/EditorContent';
import EditorAssistant from '../components/editor/EditorAssistant';
import { mockDocumentContent, mockSections, mockComplianceChecks } from '../data/mockContent';
import { toast } from 'react-toastify';

const Editor = () => {
  const { projectId, documentId } = useParams();
  const { projects } = useAppContext();
  const navigate = useNavigate();
  
  const project = projects.find(p => p.id === parseInt(projectId));
  const document = project?.documents.find(d => d.id === parseInt(documentId));
  
  const [content, setContent] = useState(mockDocumentContent);
  const [activeSection, setActiveSection] = useState(3);
  
  if (!project || !document) {
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="text-center">
          <span className="text-6xl mb-4 block">❌</span>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            Documento não encontrado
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
  
  const handleSave = () => {
    toast.success('Documento salvo com sucesso!');
  };
  
  const handleAIImprove = () => {
    toast.info('Melhorando texto com IA... (funcionalidade simulada)');
  };
  
  const handleBack = () => {
    navigate(`/projeto/${projectId}`);
  };
  
  const handleAIAsk = (question) => {
    toast.info(`Pergunta recebida: "${question}" (funcionalidade simulada)`);
  };
  
  const handleQuickAction = (action) => {
    const messages = {
      structure: 'Analisando estrutura do documento...',
      legal: 'Verificando conformidade legal...',
      improve: 'Melhorando redação...'
    };
    toast.info(messages[action] || 'Ação executada');
  };
  
  return (
    <div className="flex h-screen">
      <EditorSidebar
        sections={mockSections}
        activeSection={activeSection}
        onSectionClick={setActiveSection}
        documentName={document.name}
        onBack={handleBack}
      />
      
      <div className="flex-1 flex flex-col">
        <EditorToolbar
          onSave={handleSave}
          onAIImprove={handleAIImprove}
        />
        <EditorContent
          content={content}
          onChange={setContent}
        />
      </div>
      
      <EditorAssistant
        onAsk={handleAIAsk}
        onQuickAction={handleQuickAction}
        complianceChecks={mockComplianceChecks}
      />
    </div>
  );
};

export default Editor;
