export const mockDocumentContent = `<h2>3. JUSTIFICATIVA DA CONTRATAÇÃO</h2>

<p>A presente contratação justifica-se pela necessidade de modernização do parque tecnológico da Secretaria de Educação Municipal, visando atender às demandas crescentes de informatização dos processos administrativos e pedagógicos.</p>

<p>Conforme disposto no art. 11 da Lei nº 14.133/2021, a contratação visa atender ao interesse público, sendo a aquisição dos equipamentos essencial para:</p>

<ul>
  <li>Garantir a continuidade dos serviços administrativos essenciais;</li>
  <li>Proporcionar melhor atendimento aos cidadãos através da digitalização de processos;</li>
  <li>Cumprir as diretrizes do Plano Municipal de Educação no que tange à inclusão digital.</li>
</ul>

<p><mark>Os equipamentos atualmente em uso encontram-se obsoletos</mark>, conforme laudo técnico anexo, apresentando constantes falhas que comprometem a produtividade e a segurança das informações.</p>

<div class="ai-suggestion bg-purple-50 border-l-4 border-purple-500 p-4 my-4">
  <p class="text-sm"><strong>💡 Sugestão da IA:</strong> Considere adicionar dados quantitativos sobre o impacto da obsolescência dos equipamentos.</p>
</div>`;

export const mockSections = [
  { id: 1, title: 'Definição do Objeto' },
  { id: 2, title: 'Fundamentação Legal' },
  { id: 3, title: 'Justificativa da Contratação' },
  { id: 4, title: 'Descrição da Solução' },
  { id: 5, title: 'Especificações Técnicas' },
  { id: 6, title: 'Estimativa de Valor' },
  { id: 7, title: 'Condições de Execução' },
  { id: 8, title: 'Obrigações da Contratada' },
  { id: 9, title: 'Obrigações da Contratante' }
];

export const mockComplianceChecks = [
  { item: 'Lei 14.133/21 citada', status: 'ok' },
  { item: 'Justificativa presente', status: 'ok' },
  { item: 'Adicione valores estimados', status: 'warning' }
];

export const initialChatMessages = [
  {
    id: 1,
    sender: 'ai',
    content: 'Olá! Sou seu assistente de IA especializado em licitações públicas. Estou aqui para ajudá-lo na elaboração de documentos conforme a Lei 14.133/2021. Como posso ajudar?',
  },
  {
    id: 2,
    sender: 'user',
    content: 'Preciso elaborar o Termo de Referência para aquisição de equipamentos de informática.',
  },
  {
    id: 3,
    sender: 'ai',
    content: 'Claro! Vou te ajudar com a estrutura do Termo de Referência. Ele deve conter: definição do objeto, justificativa, especificações técnicas, estimativa de valor, condições de execução e obrigações das partes. Qual seção gostaria de começar?',
  }
];
