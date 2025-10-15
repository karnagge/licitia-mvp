import { useRef } from 'react';
import { useAppContext } from '../context/AppContext';
import TemplateCard from '../components/cards/TemplateCard';
import { toast } from 'react-toastify';
import { formatFileSize } from '../utils/helpers';

const Templates = () => {
  const { templates, addTemplate, archiveTemplate, deleteTemplate } = useAppContext();
  const fileInputRef = useRef(null);
  
  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };
  
  const handleFileUpload = (event) => {
    const file = event.target.files?.[0];
    if (file) {
      const fileExtension = file.name.split('.').pop();
      addTemplate({
        name: file.name,
        description: 'Template enviado pelo usuário',
        type: fileExtension,
        size: formatFileSize(file.size)
      });
      toast.success(`Template "${file.name}" enviado com sucesso!`);
      // Resetar input
      event.target.value = '';
    }
  };
  
  const handleArchive = (templateId) => {
    archiveTemplate(templateId);
    toast.info('Template arquivado');
  };
  
  const handleDelete = (templateId) => {
    deleteTemplate(templateId);
    toast.success('Template excluído');
  };
  
  const activeTemplates = templates.filter(t => t.status === 'ativo');
  const inactiveTemplates = templates.filter(t => t.status === 'inativo');
  
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Biblioteca de Templates
        </h1>
        <p className="text-gray-600">
          Gerencie seus templates de documentos para licitações
        </p>
      </div>
      
      {/* Templates Ativos */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Templates Ativos</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Card de Upload */}
          <TemplateCard
            variant="upload"
            onUploadClick={handleUploadClick}
          />
          
          {activeTemplates.map(template => (
            <TemplateCard
              key={template.id}
              template={template}
              onArchive={handleArchive}
              onDelete={handleDelete}
            />
          ))}
        </div>
      </div>
      
      {/* Templates Inativos */}
      {inactiveTemplates.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Templates Arquivados</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {inactiveTemplates.map(template => (
              <TemplateCard
                key={template.id}
                template={template}
                onDelete={handleDelete}
              />
            ))}
          </div>
        </div>
      )}
      
      {/* Input oculto para upload */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf,.doc,.docx,.xls,.xlsx"
        onChange={handleFileUpload}
        className="hidden"
      />
    </div>
  );
};

export default Templates;
