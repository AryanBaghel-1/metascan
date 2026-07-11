"use client";

import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import FileUpload from '../components/FileUpload';
import FilePreview from '../components/FilePreview';
import MetadataGrid from '../components/MetadataGrid';
import { FileMetadata } from '../types/metadata';
import { extractExif, getImageDimensions } from '../lib/exif';
import { extractPdfMetadata } from '../lib/pdf';
import { AlertCircle, RefreshCw, Info } from 'lucide-react';

export default function Home() {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | undefined>(undefined);
  const [metadata, setMetadata] = useState<FileMetadata | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Clean up Object URL when component unmounts or previewUrl changes
  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const handleFileSelect = async (selectedFile: File) => {
    setLoading(true);
    setError(null);
    setMetadata(null);
    setFile(selectedFile);

    // Revoke old URL if it exists
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
      setPreviewUrl(undefined);
    }

    try {
      const isImage = selectedFile.type.startsWith('image/');
      const isPdf = selectedFile.type === 'application/pdf';

      if (isImage) {
        // Create new preview URL
        const objectUrl = URL.createObjectURL(selectedFile);
        setPreviewUrl(objectUrl);

        // Get Dimensions & EXIF concurrently
        const [dimensions, exifData] = await Promise.all([
          getImageDimensions(selectedFile),
          extractExif(selectedFile),
        ]);

        setMetadata({
          fileType: 'image',
          previewUrl: objectUrl,
          general: {
            fileName: selectedFile.name,
            fileSize: selectedFile.size,
            mimeType: selectedFile.type || 'image/unknown',
            lastModifiedDate: new Date(selectedFile.lastModified).toISOString(),
            width: dimensions.width || undefined,
            height: dimensions.height || undefined,
          },
          exif: exifData,
        });
      } else if (isPdf) {
        // Extract PDF details
        const pdfData = await extractPdfMetadata(selectedFile);
        
        setMetadata({
          fileType: 'pdf',
          general: {
            fileName: selectedFile.name,
            fileSize: selectedFile.size,
            mimeType: selectedFile.type || 'application/pdf',
            lastModifiedDate: new Date(selectedFile.lastModified).toISOString(),
          },
          pdf: pdfData,
        });
      } else {
        throw new Error('Unsupported file format selected.');
      }
    } catch (err: any) {
      console.error('File parsing failed:', err);
      setError(
        err.message || 'Failed to inspect file metadata. The file may be corrupted or invalid.'
      );
      setFile(null);
      setMetadata(null);
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
        setPreviewUrl(undefined);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setFile(null);
    setMetadata(null);
    setError(null);
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
      setPreviewUrl(undefined);
    }
  };

  const handleErrorMessage = (message: string) => {
    setError(message);
    setFile(null);
    setMetadata(null);
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
      setPreviewUrl(undefined);
    }
  };

  return (
    <div className="flex-1 w-full max-w-7xl mx-auto flex flex-col py-6 pb-20">
      
      {/* 1. Header */}
      <Header />

      {/* Main Container */}
      <main className="flex-1 flex flex-col items-center">
        
        {/* Error Alert */}
        {error && (
          <div className="w-full max-w-2xl px-4 mb-6">
            <div className="flex items-start gap-3 p-4 rounded-xl border border-rose-500/20 bg-rose-500/5 dark:bg-rose-500/10 text-rose-600 dark:text-rose-400 text-sm">
              <AlertCircle className="h-5 w-5 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <span className="font-semibold">Error:</span> {error}
              </div>
              <button 
                onClick={() => setError(null)}
                className="text-xs underline hover:no-underline font-medium cursor-pointer"
              >
                Dismiss
              </button>
            </div>
          </div>
        )}

        {/* 2. File Upload / Inspector Section */}
        {!file && !loading && (
          <FileUpload onFileSelect={handleFileSelect} onError={handleErrorMessage} />
        )}

        {/* Loading Spinner */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-16 gap-3">
            <RefreshCw className="h-8 w-8 text-teal-500 animate-spin" />
            <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
              Extracting metadata in-browser...
            </p>
          </div>
        )}

        {/* 3. File Preview & Metadata Summary */}
        {file && !loading && (
          <div className="w-full space-y-8 animate-fade-in">
            <FilePreview file={file} previewUrl={previewUrl} onClear={handleClear} />
            
            {metadata && (
              <MetadataGrid metadata={metadata} />
            )}
          </div>
        )}

        {/* Browser Security Info Banner when no file is uploaded */}
        {!file && !loading && (
          <div className="w-full max-w-2xl px-4 mt-12">
            <div className="flex gap-3 p-4 rounded-xl bg-zinc-50 dark:bg-zinc-900/40 border border-zinc-100 dark:border-zinc-800/60 text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
              <Info className="h-4 w-4 text-zinc-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-zinc-700 dark:text-zinc-300">Privacy & Security</p>
                <p className="mt-1">
                  FileLens operates entirely client-side. Your images and documents are processed locally on your device within your web browser using HTML5 File APIs. No file contents, images, or metadata are ever uploaded to any external server.
                </p>
              </div>
            </div>
          </div>
        )}

      </main>
    </div>
  );
}
