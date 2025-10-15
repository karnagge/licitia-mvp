import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import ProjectForm from '../components/forms/ProjectForm';
import { toast } from 'react-toastify';

const NewProject = () => {
  const { addProject } = useAppContext();
  const navigate = useNavigate();
  
  const handleSubmit = (formData) => {
    addProject(formData);
    toast.success('Projeto criado com sucesso!');
    navigate('/');
  };
  
  const handleCancel = () => {
    navigate('/');
  };
  
  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Criar Novo Projeto de Licitação
        </h1>
        <p className="text-gray-600">
          Preencha as informações abaixo para iniciar um novo projeto
        </p>
      </div>
      
      <div className="bg-white rounded-lg border border-gray-200 p-8">
        <ProjectForm onSubmit={handleSubmit} onCancel={handleCancel} />
      </div>
    </div>
  );
};

export default NewProject;
