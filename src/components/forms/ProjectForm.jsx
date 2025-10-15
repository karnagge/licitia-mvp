import { useState } from 'react';
import { organs, modalities } from '../../utils/constants';
import { useAppContext } from '../../context/AppContext';

const ProjectForm = ({ onSubmit, onCancel }) => {
  const { templates } = useAppContext();
  const [formData, setFormData] = useState({
    name: '',
    organ: '',
    modality: '',
    description: '',
    templates: []
  });
  
  const [errors, setErrors] = useState({});
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Limpar erro do campo quando usuário começar a digitar
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };
  
  const handleTemplateChange = (templateId) => {
    setFormData(prev => ({
      ...prev,
      templates: prev.templates.includes(templateId)
        ? prev.templates.filter(id => id !== templateId)
        : [...prev.templates, templateId]
    }));
  };
  
  const validate = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Nome do projeto é obrigatório';
    }
    
    if (!formData.organ) {
      newErrors.organ = 'Órgão é obrigatório';
    }
    
    if (!formData.modality) {
      newErrors.modality = 'Modalidade é obrigatória';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validate()) {
      onSubmit(formData);
    }
  };
  
  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Nome do Projeto *
        </label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className={`w-full px-4 py-2 border ${errors.name ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
          placeholder="Ex: Licitação - Reforma Escola Municipal"
        />
        {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Órgão *
        </label>
        <select
          name="organ"
          value={formData.organ}
          onChange={handleChange}
          className={`w-full px-4 py-2 border ${errors.organ ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
        >
          <option value="">Selecione um órgão</option>
          {organs.map(organ => (
            <option key={organ} value={organ}>{organ}</option>
          ))}
        </select>
        {errors.organ && <p className="mt-1 text-sm text-red-600">{errors.organ}</p>}
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Modalidade *
        </label>
        <select
          name="modality"
          value={formData.modality}
          onChange={handleChange}
          className={`w-full px-4 py-2 border ${errors.modality ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
        >
          <option value="">Selecione uma modalidade</option>
          {modalities.map(modality => (
            <option key={modality} value={modality}>{modality}</option>
          ))}
        </select>
        {errors.modality && <p className="mt-1 text-sm text-red-600">{errors.modality}</p>}
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Descrição
        </label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows={4}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="Descreva o objetivo da licitação..."
        />
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Templates Iniciais
        </label>
        <div className="space-y-2">
          {templates.filter(t => t.status === 'ativo').map(template => (
            <label key={template.id} className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.templates.includes(template.id)}
                onChange={() => handleTemplateChange(template.id)}
                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <div className="flex-1">
                <p className="font-medium text-gray-900">{template.name}</p>
                <p className="text-sm text-gray-600">{template.description}</p>
              </div>
            </label>
          ))}
        </div>
      </div>
      
      <div className="flex gap-3 pt-4">
        <button
          type="submit"
          className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
        >
          Criar Projeto
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors font-medium"
        >
          Cancelar
        </button>
      </div>
    </form>
  );
};

export default ProjectForm;
