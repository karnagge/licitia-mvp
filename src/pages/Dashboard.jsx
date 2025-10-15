import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import ProjectCard from '../components/cards/ProjectCard';

const Dashboard = () => {
  const { projects } = useAppContext();
  const navigate = useNavigate();
  
  return (
    <div className="p-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Meus Projetos de Licitação
          </h1>
          <p className="text-gray-600">
            Gerencie todos os seus projetos de licitação em um só lugar
          </p>
        </div>
        <button
          onClick={() => navigate('/novo-projeto')}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center gap-2"
        >
          <span>➕</span>
          <span>Novo Projeto</span>
        </button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map(project => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
      
      {projects.length === 0 && (
        <div className="text-center py-16">
          <span className="text-6xl mb-4 block">📋</span>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            Nenhum projeto criado ainda
          </h3>
          <p className="text-gray-600 mb-6">
            Crie seu primeiro projeto de licitação para começar
          </p>
          <button
            onClick={() => navigate('/novo-projeto')}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium inline-flex items-center gap-2"
          >
            <span>➕</span>
            <span>Criar Primeiro Projeto</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
