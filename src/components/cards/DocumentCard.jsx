import { statusColors, fileTypeIcons } from '../../utils/constants';

const DocumentCard = ({ document, projectId, onEdit }) => {
  const handleEdit = (e) => {
    e.stopPropagation();
    onEdit(projectId, document.id);
  };
  
  const handleDownload = (e) => {
    e.stopPropagation();
    // Placeholder - em produção implementaria download real
    alert(`Download de "${document.name}" - Funcionalidade em desenvolvimento`);
  };
  
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-all">
      <div className="flex flex-col items-center mb-4">
        <span className="text-6xl mb-3">{fileTypeIcons[document.type] || '📄'}</span>
        <h4 className="text-lg font-semibold text-gray-900 text-center">{document.name}</h4>
      </div>
      
      <div className="flex justify-center mb-4">
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColors[document.status]}`}>
          {document.status}
        </span>
      </div>
      
      <div className="flex gap-2">
        <button
          onClick={handleEdit}
          className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium flex items-center justify-center gap-1"
        >
          <span>✏️</span>
          <span>Editar</span>
        </button>
        <button
          onClick={handleDownload}
          className="flex-1 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors text-sm font-medium flex items-center justify-center gap-1"
        >
          <span>💾</span>
          <span>Download</span>
        </button>
      </div>
    </div>
  );
};

export default DocumentCard;
