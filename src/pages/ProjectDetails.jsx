import { useParams, useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import DocumentCard from '../components/cards/DocumentCard';

const ProjectDetails = () => {
  const { id } = useParams();
  const { projects } = useAppContext();
  const navigate = useNavigate();
  
  const project = projects.find(p => p.id === parseInt(id));
  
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
  
  const handleEditDocument = (projectId, documentId) => {
    navigate(`/editor/${projectId}/${documentId}`);
  };
  
  const handleOpenChat = () => {
    navigate(`/chat/${id}`);
  };
  
  return (
    <div className="p-8">
      <div className="mb-8">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4 transition-colors"
        >
          <span>←</span>
          <span className="text-sm font-medium">Voltar para Projetos</span>
        </button>
        
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              {project.name}
            </h1>
            
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <p className="text-sm text-gray-600 mb-1">Órgão</p>
                <p className="font-medium text-gray-900 flex items-center gap-2">
                  <span>🏛️</span>
                  <span>{project.organ}</span>
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Modalidade</p>
                <p className="font-medium text-gray-900 flex items-center gap-2">
                  <span>📊</span>
                  <span>{project.modality}</span>
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Status</p>
                <p className="font-medium text-gray-900">{project.status}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Data de Criação</p>
                <p className="font-medium text-gray-900 flex items-center gap-2">
                  <span>📅</span>
                  <span>{project.createdAt}</span>
                </p>
              </div>
            </div>
            
            <div className="mb-6">
              <p className="text-sm text-gray-600 mb-2">Progresso Geral</p>
              <div className="flex items-center gap-3">
                <div className="flex-1 bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-blue-600 h-3 rounded-full transition-all"
                    style={{ width: `${project.progress}%` }}
                  />
                </div>
                <span className="font-semibold text-gray-900">{project.progress}%</span>
              </div>
            </div>
          </div>
          
          <button
            onClick={handleOpenChat}
            className="px-6 py-3 bg-ai-purple text-white rounded-lg hover:bg-purple-700 transition-colors font-medium flex items-center gap-2"
          >
            <span>💬</span>
            <span>Chat com IA</span>
          </button>
        </div>
      </div>
      
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Documentos do Projeto</h2>
        
        {project.documents && project.documents.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {project.documents.map(document => (
              <DocumentCard
                key={document.id}
                document={document}
                projectId={project.id}
                onEdit={handleEditDocument}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
            <span className="text-5xl mb-4 block">📄</span>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Nenhum documento criado ainda
            </h3>
            <p className="text-gray-600">
              Adicione templates ao criar o projeto ou crie documentos manualmente
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectDetails;
