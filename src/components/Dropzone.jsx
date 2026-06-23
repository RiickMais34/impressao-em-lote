import { useState, useRef } from 'react';
import { UploadCloud } from 'lucide-react';

const Dropzone = ({ onFilesAdded }) => {
  const [isDragActive, setIsDragActive] = useState(false);
  const inputRef = useRef(null);

  const handleDragEnter = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const droppedFiles = Array.from(e.dataTransfer.files);
      const pdfFiles = droppedFiles.filter(file => file.type === 'application/pdf');
      
      if (pdfFiles.length > 0) {
        onFilesAdded(pdfFiles);
      } else {
        alert('Por favor, adicione apenas arquivos PDF.');
      }
      e.dataTransfer.clearData();
    }
  };

  const handleClick = () => {
    inputRef.current.click();
  };

  const handleChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      const selectedFiles = Array.from(e.target.files);
      onFilesAdded(selectedFiles);
      // Reset input value to allow selecting the same file again if needed
      e.target.value = null;
    }
  };

  return (
    <div 
      className={`dropzone ${isDragActive ? 'active' : ''}`}
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      onClick={handleClick}
    >
      <input 
        type="file" 
        multiple 
        accept="application/pdf"
        ref={inputRef}
        onChange={handleChange}
        style={{ display: 'none' }}
      />
      <div className="dropzone-icon">
        <UploadCloud size={48} />
      </div>
      {isDragActive ? (
        <p>Solte os arquivos PDF aqui...</p>
      ) : (
        <p>Arraste e solte seus PDFs aqui, ou <span className="highlight">clique para selecionar</span></p>
      )}
    </div>
  );
};

export default Dropzone;
