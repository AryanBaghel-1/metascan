import React from 'react';
import { FileText, X, ImageIcon } from 'lucide-react';
import { formatBytes } from '../lib/utils';

interface FilePreviewProps {
  file: File;
  previewUrl?: string;
  onClear: () => void;
}

export default function FilePreview({ file, previewUrl, onClear }: FilePreviewProps) {
  const isImage = file.type.startsWith('image/');

  return (
    <div className="w-full max-w-2xl mx-auto px-4 mt-6">
      <div className="relative overflow-hidden rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-lg p-5">
        
        {/* Header/Actions */}
        <div className="absolute top-4 right-4 z-10">
          <button
            onClick={onClear}
            className="p-1.5 rounded-full bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200 transition-colors shadow-sm focus:outline-none"
            title="Inspect another file"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex flex-col md:flex-row items-center gap-5">
          {/* Visual Container */}
          <div className="w-full md:w-44 h-32 flex items-center justify-center bg-zinc-50 dark:bg-zinc-950 rounded-xl overflow-hidden border border-zinc-100 dark:border-zinc-900 flex-shrink-0 relative group">
            {isImage && previewUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={previewUrl}
                alt="Upload preview"
                className="w-full h-full object-contain p-2 transition-transform duration-500 group-hover:scale-105"
              />
            ) : isImage ? (
              <ImageIcon className="h-10 w-10 text-zinc-400" />
            ) : (
              <div className="flex flex-col items-center justify-center text-rose-500 dark:text-rose-400">
                <FileText className="h-12 w-12" />
                <span className="mt-1 text-[10px] uppercase font-bold tracking-wider opacity-85">PDF Doc</span>
              </div>
            )}
          </div>

          {/* Text Container */}
          <div className="flex-1 w-full text-center md:text-left min-w-0 pr-8">
            <h4 className="text-lg font-bold text-zinc-800 dark:text-zinc-100 truncate">
              {file.name}
            </h4>
            
            <div className="mt-2 flex flex-wrap items-center justify-center md:justify-start gap-x-4 gap-y-1 text-sm text-zinc-500 dark:text-zinc-400">
              <span>{formatBytes(file.size)}</span>
              <span className="hidden md:inline-block h-3.5 w-px bg-zinc-200 dark:bg-zinc-800"></span>
              <span className="capitalize">{file.type || 'Unknown MIME'}</span>
            </div>

            <div className="mt-3 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              Loaded Successfully
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
