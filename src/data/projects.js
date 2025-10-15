export const initialProjects = [
  {
    id: 1,
    name: 'Licitação - Reforma Escola Municipal',
    organ: 'Prefeitura Municipal',
    modality: 'Concorrência',
    status: 'Em andamento',
    progress: 65,
    documents: [
      { id: 1, name: 'Edital', status: 'completo', type: 'pdf' },
      { id: 2, name: 'Termo de Referência', status: 'completo', type: 'docx' },
      { id: 3, name: 'Planilha Orçamentária', status: 'em-andamento', type: 'xlsx' },
      { id: 4, name: 'Minuta de Contrato', status: 'pendente', type: 'docx' }
    ],
    createdAt: '15/09/2025'
  },
  {
    id: 2,
    name: 'Pregão - Equipamentos de Informática',
    organ: 'Secretaria de Educação',
    modality: 'Pregão Eletrônico',
    status: 'Em andamento',
    progress: 30,
    documents: [
      { id: 5, name: 'Edital', status: 'em-andamento', type: 'pdf' },
      { id: 6, name: 'Termo de Referência', status: 'pendente', type: 'docx' }
    ],
    createdAt: '10/10/2025'
  }
];
