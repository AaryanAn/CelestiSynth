import React, { useCallback, useState } from 'react';
import { Upload, Image as ImageIcon, X } from 'lucide-react';

interface UploadCardProps {
  onFileSelect: (file: File) => void;
  selectedFile: File | null;
  onClear: () => void;
}

export const UploadCard: React.FC<UploadCardProps> = ({ onFileSelect, selectedFile, onClear }) => {
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    
    const files = Array.from(e.dataTransfer.files);
    const imageFile = files.find(file => file.type.startsWith('image/'));
    
    if (imageFile) {
      onFileSelect(imageFile);
    }
  }, [onFileSelect]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  }, []);

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onFileSelect(file);
    }
  }, [onFileSelect]);

  if (selectedFile) {
    return (
      <div className="glass-effect rounded-2xl p-6 cosmic-border cosmic-glow">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-slate-200">Selected Image</h3>
          <button
            onClick={onClear}
            className="p-2 hover:bg-white/10 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-slate-400" />
          </button>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 rounded-lg overflow-hidden bg-space-800 flex items-center justify-center">
            <img
              src={URL.createObjectURL(selectedFile)}
              alt="Preview"
              className="w-full h-full object-cover"
            />
          </div>
          
          <div className="flex-1">
            <p className="text-slate-200 font-medium">{selectedFile.name}</p>
            <p className="text-sm text-slate-400">
              {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`glass-effect rounded-2xl p-8 cosmic-border cosmic-glow transition-all duration-300 ${
        isDragOver ? 'border-cosmic-400 bg-cosmic-500/10' : ''
      }`}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
    >
      <div className="text-center">
        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-cosmic-500/20 flex items-center justify-center">
          <Upload className="w-8 h-8 text-cosmic-400" />
        </div>
        
        <h3 className="text-xl font-semibold text-slate-200 mb-2">
          Upload Your Universe
        </h3>
        
        <p className="text-slate-400 mb-6">
          Drag and drop an astronomy image here, or click to browse
        </p>
        
        <label className="inline-flex items-center px-6 py-3 bg-cosmic-600 hover:bg-cosmic-700 text-white font-medium rounded-lg cursor-pointer transition-colors">
          <ImageIcon className="w-5 h-5 mr-2" />
          Choose Image
          <input
            type="file"
            accept="image/*"
            onChange={handleFileInput}
            className="hidden"
          />
        </label>
        
        <p className="text-xs text-slate-500 mt-4">
          Supports JPEG, PNG up to 10MB
        </p>
      </div>
    </div>
  );
};
