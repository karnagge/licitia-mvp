const EditorToolbar = ({ onSave, onAIImprove }) => {
  return (
    <div className="bg-white border-b border-gray-200 p-3 flex items-center gap-2">
      <div className="flex items-center gap-1 border-r border-gray-300 pr-3">
        <button className="p-2 hover:bg-gray-100 rounded transition-colors font-bold" title="Negrito">
          B
        </button>
        <button className="p-2 hover:bg-gray-100 rounded transition-colors italic" title="Itálico">
          I
        </button>
        <button className="p-2 hover:bg-gray-100 rounded transition-colors underline" title="Sublinhado">
          U
        </button>
      </div>
      
      <select className="px-3 py-1 border border-gray-300 rounded text-sm">
        <option>Normal</option>
        <option>Título 1</option>
        <option>Título 2</option>
        <option>Título 3</option>
      </select>
      
      <div className="flex-1"></div>
      
      <button
        onClick={onAIImprove}
        className="px-4 py-2 bg-ai-purple text-white rounded-lg hover:bg-purple-700 transition-colors font-medium flex items-center gap-2"
      >
        <span>✨</span>
        <span>Melhorar com IA</span>
      </button>
      
      <button
        onClick={onSave}
        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center gap-2"
      >
        <span>💾</span>
        <span>Salvar</span>
      </button>
    </div>
  );
};

export default EditorToolbar;
