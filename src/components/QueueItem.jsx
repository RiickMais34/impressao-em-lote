import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical, FileText, X } from 'lucide-react';

const formatBytes = (bytes, decimals = 2) => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
};

const QueueItem = ({ fileObj, onRemove }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: fileObj.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 10 : 1,
    opacity: isDragging ? 0.8 : 1,
    boxShadow: isDragging ? 'var(--shadow-lg)' : undefined,
  };

  return (
    <li ref={setNodeRef} style={style} className="queue-item">
      <div className="queue-item-left">
        <div className="drag-handle" {...attributes} {...listeners}>
          <GripVertical size={20} />
        </div>
        <div className="file-icon">
          <FileText size={24} color="var(--accent-color)" />
        </div>
        <div className="file-info">
          <span className="file-name" title={fileObj.file.name}>{fileObj.file.name}</span>
          <span className="file-size">{formatBytes(fileObj.file.size)}</span>
        </div>
      </div>
      <button 
        className="remove-btn" 
        onClick={() => onRemove(fileObj.id)}
        aria-label="Remover PDF"
        title="Remover"
      >
        <X size={20} />
      </button>
    </li>
  );
};

export default QueueItem;
