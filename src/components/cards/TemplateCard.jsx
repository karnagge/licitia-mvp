import { statusColors, fileTypeIcons } from '../../utils/constants';

const TemplateCard = ({ template, variant = 'default', onUploadClick, onArchive, onDelete }) => {
  if (variant === 'upload') {
    return (
      <div
        onClick={onUploadClick}
        className="bg-white rounded-lg border-2 border-dashed border-gray-300 p-6 hover:border-blue-500 hover:bg-blue-50 transition-all cursor-pointer flex flex-col items-center justify-center min-h-[250px]"
      >
        <span className="text-6xl mb-3">📤</span>
        <p className="text-lg font-semibold text-gray-700">Adicionar Novo Template</p>
        <p className="text-sm text-gray-500 mt-2">Clique para fazer upload</p>
      </div>
    );
  }
  
  const handleArchive = (e) => {
    e.stopPropagation();
    if (onArchive) onArchive(template.id);
  };
  
  const handleDelete = (e) => {
    e.stopPropagation();
    if (confirm(`Tem certeza que deseja excluir "${template.name}"?`)) {
      if (onDelete) onDelete(template.id);
    }
  };
  
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-all">
      <div className="flex items-start justify-between mb-3">
        <span className="text-4xl">{fileTypeIcons[template.type] || '📄'}</span>
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColors[template.status]}`}>
          {template.status}
        </span>
      </div>
      
      <h4 className="text-lg font-semibold text-gray-900 mb-2">{template.name}</h4>
      <p className="text-sm text-gray-600 mb-4 line-clamp-2">{template.description}</p>
      
      <div className="flex gap-2 mb-4 text-xs">
        <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded">{template.type.toUpperCase()}</span>
        <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded">{template.size}</span>
      </div>
      
      <div className="grid grid-cols-2 gap-2">
        <button className="px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
          Visualizar
        </button>
        <button className="px-3 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors text-sm font-medium">
          Editar
        </button>
        <button
          onClick={handleArchive}
          className="px-3 py-2 bg-yellow-100 text-yellow-700 rounded-lg hover:bg-yellow-200 transition-colors text-sm font-medium"
        >
          Arquivar
        </button>
        <button
          onClick={handleDelete}
          className="px-3 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors text-sm font-medium"
        >
          Excluir
        </button>
      </div>
    </div>
  );
};

export default TemplateCard;
