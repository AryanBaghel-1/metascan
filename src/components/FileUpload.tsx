"use client";

import React, { useState, useRef, DragEvent, ChangeEvent } from 'react';
import { Upload, FileCode, AlertCircle } from 'lucide-react';

interface FileUploadProps {
  onFileSelect: (file: File) => void;
  onError: (message: string) => void;
}

const ALLOWED_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.webp', '.pdf'];
const ALLOWED_MIME_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'application/pdf',
];

export default function FileUpload({ onFileSelect, onError }: FileUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const validateFile = (file: File): boolean => {
    const extension = file.name.substring(file.name.lastIndexOf('.')).toLowerCase();
    const isMimeAllowed = ALLOWED_MIME_TYPES.includes(file.type);
    const isExtensionAllowed = ALLOWED_EXTENSIONS.includes(extension);

    if (!isMimeAllowed && !isExtensionAllowed) {
      onError(
        `Unsupported file type "${file.name}". Please upload a JPG, JPEG, PNG, WEBP, or PDF file.`
      );
      return false;
    }
    return true;
  };

  const handleDrag = (e: DragEvent<HTMLDivElement>, dragActive: boolean) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(dragActive);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0];
      if (validateFile(file)) {
        onFileSelect(file);
      }
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      if (validateFile(file)) {
        onFileSelect(file);
      }
    }
  };

  const onButtonClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="w-full max-w-2xl mx-auto px-4">
      <div
        onDragEnter={(e) => handleDrag(e, true)}
        onDragOver={(e) => handleDrag(e, true)}
        onDragLeave={(e) => handleDrag(e, false)}
        onDrop={handleDrop}
        onClick={onButtonClick}
        className={`group relative flex flex-col items-center justify-center min-h-[220px] p-6 rounded-2xl border-2 border-dashed text-center cursor-pointer transition-all duration-300 ${
          isDragging
            ? 'border-teal-500 bg-teal-500/5 dark:bg-teal-500/10'
            : 'border-zinc-300 dark:border-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-700 bg-white/50 dark:bg-zinc-900/50 hover:bg-white/80 dark:hover:bg-zinc-900/80'
        } backdrop-blur-sm shadow-md hover:shadow-lg`}
      >
        <input
          ref={fileInputRef}
          type="file"
          className="hidden"
          accept={ALLOWED_EXTENSIONS.join(',')}
          onChange={handleFileChange}
        />

        <div className={`p-4 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 group-hover:scale-110 group-hover:bg-teal-500/10 group-hover:text-teal-500 transition-all duration-300 ${
          isDragging ? 'scale-110 bg-teal-500/10 text-teal-500' : ''
        }`}>
          <Upload className="h-7 w-7" />
        </div>

        <h3 className="mt-4 text-base font-semibold text-zinc-800 dark:text-zinc-200">
          Drag & drop your file here, or{' '}
          <span className="text-teal-500 hover:text-teal-600 dark:hover:text-teal-400 underline font-medium">
            browse
          </span>
        </h3>
        
        <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-500">
          Supports JPG, JPEG, PNG, WEBP, or PDF
        </p>

        <div className="mt-4 flex items-center justify-center gap-4 text-xs font-medium text-zinc-400">
          <span className="flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
            Images
          </span>
          <span className="h-4 w-px bg-zinc-200 dark:bg-zinc-800"></span>
          <span className="flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-500"></span>
            PDFs
          </span>
        </div>
      </div>
    </div>
  );
}
