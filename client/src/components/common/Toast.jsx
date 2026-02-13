import { useEffect } from 'react';
import { FiX, FiCheckCircle, FiAlertCircle, FiInfo } from 'react-icons/fi';

const Toast = ({ toast, onRemove }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onRemove(toast.id);
    }, 5000);

    return () => clearTimeout(timer);
  }, [toast.id, onRemove]);

  const icons = {
    success: <FiCheckCircle className="w-6 h-6 text-green-500" />,
    error: <FiAlertCircle className="w-6 h-6 text-red-500" />,
    warning: <FiAlertCircle className="w-6 h-6 text-yellow-500" />,
    info: <FiInfo className="w-6 h-6 text-blue-500" />
  };

  const colors = {
    success: 'bg-green-50 border-green-200',
    error: 'bg-red-50 border-red-200',
    warning: 'bg-yellow-50 border-yellow-200',
    info: 'bg-blue-50 border-blue-200'
  };

  return (
    <div className={`flex items-center p-4 mb-4 rounded-lg border ${colors[toast.type]} shadow-lg`}>
      {icons[toast.type]}
      <p className="ml-3 flex-1">{toast.message}</p>
      <button onClick={() => onRemove(toast.id)} className="ml-4">
        <FiX className="w-5 h-5" />
      </button>
    </div>
  );
};

export default Toast;