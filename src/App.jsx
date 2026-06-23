import { useState } from 'react';

import { Printer, ChevronDown, Loader2, CheckCircle } from 'lucide-react';
import Dropzone from './components/Dropzone';
import SortableList from './components/SortableList';
import { mergePdfs } from './utils/pdfProcessor';
import './index.css';

function App() {
  const [queue, setQueue] = useState([]);
  const [blankPages, setBlankPages] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleFilesAdded = (files) => {
    const newItems = files.map(file => ({
      id: crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).substring(2, 15),
      file
    }));
    setQueue(prev => [...prev, ...newItems]);
  };

  const handleRemoveFile = (id) => {
    setQueue(prev => prev.filter(item => item.id !== id));
  };

  const handlePrint = async () => {
    if (queue.length === 0) return;
    
    setIsProcessing(true);
    try {
      const filesToMerge = queue.map(item => item.file);
      const mergedPdfUrl = await mergePdfs(filesToMerge, blankPages);
      
      // Open the merged PDF in a new window/tab and trigger print
      const printWindow = window.open(mergedPdfUrl, '_blank');
      
      // Some browsers might need a slight delay before printing, or just let the user use the browser's native print button
      // But we can try to call print() if it's an iframe, though a new tab with PDF usually has its own viewer
      if (printWindow) {
        setIsSuccess(true);
        setTimeout(() => setIsSuccess(false), 4000);

        printWindow.onload = () => {
          // If the browser allows executing scripts on the blob URL window
          try {
            printWindow.print();
          } catch (e) {
            console.log('Navegador bloqueou a execução automática do print, o usuário deverá clicar em imprimir.');
          }
        };
      }
      
    } catch (error) {
      console.error('Falha ao processar os PDFs:', error);
      alert('Ocorreu um erro ao processar e mesclar os PDFs.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="app-container">
      <header>
        <h1>Gerenciador de Impressões</h1>
        <p className="subtitle">Organize, mescle e imprima em lote</p>
      </header>

      <main>
        <Dropzone onFilesAdded={handleFilesAdded} />
        
        <div className="queue-container">
          <h3>Fila de Impressão ({queue.length})</h3>
          <SortableList 
            items={queue} 
            setItems={setQueue} 
            onRemove={handleRemoveFile} 
          />
        </div>

        <div className="actions-container glass">
          <div className="settings">
            <label htmlFor="blankPages">Páginas em branco divisórias:</label>
            <div className="select-wrapper">
              <select 
                id="blankPages" 
                value={blankPages} 
                onChange={(e) => setBlankPages(Number(e.target.value))}
              >
                <option value={0}>0 páginas</option>
                <option value={1}>1 página</option>
                <option value={2}>2 páginas</option>
              </select>
              <ChevronDown className="select-icon" size={16} />
            </div>
          </div>

          <button 
            className={`btn-primary ${isSuccess ? 'btn-success' : ''}`}
            onClick={handlePrint}
            disabled={queue.length === 0 || isProcessing || isSuccess}
          >
            {isProcessing ? (
              <>
                <Loader2 className="loader" size={20} />
                Processando...
              </>
            ) : isSuccess ? (
              <>
                <CheckCircle size={20} />
                Pronto para Imprimir!
              </>
            ) : (
              <>
                <Printer size={20} />
                Gerar Impressão
              </>
            )}
          </button>
        </div>
      </main>
    </div>
  );
}

export default App;
