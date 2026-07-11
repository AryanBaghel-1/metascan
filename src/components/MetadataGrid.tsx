import React from 'react';
import { FileMetadata } from '../types/metadata';
import MetadataCard from './MetadataCard';
import { formatDate, formatBytes } from '../lib/utils';
import { Info, Camera, FileText } from 'lucide-react';

interface MetadataGridProps {
  metadata: FileMetadata;
}

export default function MetadataGrid({ metadata }: MetadataGridProps) {
  const { general, exif, pdf, fileType } = metadata;

  return (
    <div className="w-full max-w-6xl mx-auto px-4 mt-10 space-y-10">
      
      {/* 1. General File Details */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 border-b border-zinc-200 dark:border-zinc-800 pb-2">
          <Info className="h-5 w-5 text-teal-500" />
          <h2 className="text-lg font-bold text-zinc-800 dark:text-zinc-200 tracking-tight">
            General Metadata
          </h2>
        </div>
        
        {/* Tailwind Grid: 1 col on mobile, 2 col on tablet, 4 col on desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <MetadataCard label="File Name" value={general.fileName} />
          <MetadataCard label="File Size" value={formatBytes(general.fileSize)} />
          <MetadataCard label="MIME Type" value={general.mimeType} />
          <MetadataCard label="Last Modified" value={formatDate(general.lastModifiedDate)} />
          
          {fileType === 'image' && (
            <>
              <MetadataCard label="Width" value={general.width ? `${general.width} px` : 'Not Available'} />
              <MetadataCard label="Height" value={general.height ? `${general.height} px` : 'Not Available'} />
            </>
          )}
        </div>
      </section>

      {/* 2. EXIF Metadata (Only for Images) */}
      {fileType === 'image' && (
        <section className="space-y-4">
          <div className="flex items-center gap-2 border-b border-zinc-200 dark:border-zinc-800 pb-2">
            <Camera className="h-5 w-5 text-emerald-500" />
            <h2 className="text-lg font-bold text-zinc-800 dark:text-zinc-200 tracking-tight">
              EXIF Metadata
            </h2>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <MetadataCard label="Camera Make" value={exif?.cameraMake} />
            <MetadataCard label="Camera Model" value={exif?.cameraModel} />
            <MetadataCard label="Date Taken" value={formatDate(exif?.dateTaken)} />
            <MetadataCard label="ISO" value={exif?.iso} />
            <MetadataCard label="Lens" value={exif?.lens} />
            <MetadataCard label="Focal Length" value={exif?.focalLength} />
            <MetadataCard label="Orientation" value={exif?.orientation} />
            <MetadataCard label="GPS Latitude" value={exif?.gpsLatitude} />
            <MetadataCard label="GPS Longitude" value={exif?.gpsLongitude} />
          </div>
        </section>
      )}

      {/* 3. PDF Metadata (Only for PDFs) */}
      {fileType === 'pdf' && (
        <section className="space-y-4">
          <div className="flex items-center gap-2 border-b border-zinc-200 dark:border-zinc-800 pb-2">
            <FileText className="h-5 w-5 text-indigo-500" />
            <h2 className="text-lg font-bold text-zinc-800 dark:text-zinc-200 tracking-tight">
              PDF Metadata
            </h2>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <MetadataCard label="Number of Pages" value={pdf?.numPages} />
            <MetadataCard label="PDF Version" value={pdf?.pdfVersion} />
          </div>
        </section>
      )}

    </div>
  );
}
