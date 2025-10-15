import { useNavigate } from 'react-router-dom';
import { statusColors } from '../../utils/constants';
import { getProgressColor } from '../../utils/helpers';

const ProjectCard = ({ project }) => {
  const navigate = useNavigate();
  
  const handleClick = () => {
    navigate(`/projeto/${project.id}`);
  };
  
  return (
    <div
      onClick={handleClick}
      className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-all cursor-pointer"
    >
      <div className="flex items-start justify-between mb-4">
        <h3 className="text-xl font-bold text-gray-900 flex-1">{project.name}</h3>
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColors[project.status] || statusColors['pendente']}`}>
          {project.status}
        </span>
      </div>
      
      <div className="space-y-2 mb-4">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <span>🏛️</span>
          <span>{project.organ}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <span>📊</span>
          <span>{project.modality}</span>
        </div>
      </div>
      
      <div className="mb-4">
        <div className="flex items-center justify-between text-sm mb-2">
          <span className="text-gray-600">Progresso</span>
          <span className="font-semibold text-gray-900">{project.progress}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className={`h-2 rounded-full transition-all ${getProgressColor(project.progress)}`}
            style={{ width: `${project.progress}%` }}
          />
        </div>
      </div>
      
      <div className="flex items-center justify-between text-sm text-gray-600">
        <div className="flex items-center gap-1">
          <span>📅</span>
          <span>{project.createdAt}</span>
        </div>
        <div className="flex items-center gap-1">
          <span>📄</span>
          <span>{project.documents?.length || 0} documentos</span>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
