const EditorContent = ({ content, onChange }) => {
  return (
    <div className="flex-1 overflow-y-auto bg-gray-100 p-8">
      <div
        className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-12"
        style={{ minHeight: '800px' }}
      >
        <div
          className="prose max-w-none"
          contentEditable
          suppressContentEditableWarning
          dangerouslySetInnerHTML={{ __html: content }}
          onBlur={(e) => onChange(e.currentTarget.innerHTML)}
          style={{
            outline: 'none',
            minHeight: '700px'
          }}
        />
      </div>
    </div>
  );
};

export default EditorContent;
