import { createContext, useContext, useState } from 'react';
import { initialProjects } from '../data/projects';
import { initialTemplates } from '../data/templates';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [projects, setProjects] = useState(initialProjects);
  const [templates, setTemplates] = useState(initialTemplates);
  
  const addProject = (projectData) => {
    const newProject = {
      id: projects.length + 1,
      ...projectData,
      status: 'Em andamento',
      progress: 0,
      documents: projectData.templates?.map((templateId, index) => ({
        id: Date.now() + index,
        name: templates.find(t => t.id === templateId)?.name || 'Documento',
        status: 'pendente',
        type: templates.find(t => t.id === templateId)?.type || 'docx'
      })) || [],
      createdAt: new Date().toLocaleDateString('pt-BR')
    };
    setProjects([...projects, newProject]);
    return newProject.id;
  };
  
  const addTemplate = (templateData) => {
    const newTemplate = {
      id: templates.length + 1,
      ...templateData,
      status: 'ativo'
    };
    setTemplates([...templates, newTemplate]);
  };
  
  const updateProject = (projectId, updates) => {
    setProjects(projects.map(p => 
      p.id === projectId ? { ...p, ...updates } : p
    ));
  };

  const deleteTemplate = (templateId) => {
    setTemplates(templates.filter(t => t.id !== templateId));
  };

  const archiveTemplate = (templateId) => {
    setTemplates(templates.map(t => 
      t.id === templateId ? { ...t, status: 'inativo' } : t
    ));
  };
  
  return (
    <AppContext.Provider value={{
      projects,
      templates,
      addProject,
      addTemplate,
      updateProject,
      deleteTemplate,
      archiveTemplate
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
};
