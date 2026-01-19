import React from 'react';
import { Minus, Square, X } from 'lucide-react';

const TitleBar = () => {
  const handleMinimize = () => {
    window.electron.ipcRenderer.invoke('minimize-window');
  };

  const handleMaximize = () => {
    window.electron.ipcRenderer.invoke('maximize-window');
  };

  const handleClose = () => {
    window.electron.ipcRenderer.invoke('close-window');
  };

  return (
    <div className="h-8 bg-gray-900 flex items-center justify-between px-2 draggable select-none border-b border-gray-800">
      <div className="flex items-center space-x-2">
        <span className="text-gray-400 text-xs font-semibold px-2">FEDAI</span>
      </div>
      <div className="flex items-center space-x-1 no-drag">
        <button onClick={handleMinimize} className="p-1 hover:bg-gray-700 rounded text-gray-400 hover:text-white transition-colors">
          <Minus size={14} />
        </button>
        <button onClick={handleMaximize} className="p-1 hover:bg-gray-700 rounded text-gray-400 hover:text-white transition-colors">
          <Square size={12} />
        </button>
        <button onClick={handleClose} className="p-1 hover:bg-red-600 rounded text-gray-400 hover:text-white transition-colors">
          <X size={14} />
        </button>
      </div>
    </div>
  );
};

export default TitleBar;
