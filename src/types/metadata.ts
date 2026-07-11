export interface GeneralMetadata {
  fileName: string;
  fileSize: number;
  mimeType: string;
  lastModifiedDate: string;
  width?: number; // for images
  height?: number; // for images
}

export interface ExifMetadata {
  cameraMake?: string;
  cameraModel?: string;
  dateTaken?: string;
  iso?: number;
  lens?: string;
  focalLength?: string;
  orientation?: string;
  gpsLatitude?: number;
  gpsLongitude?: number;
}

export interface PdfMetadata {
  numPages?: number;
  pdfVersion?: string;
}

export interface FileMetadata {
  general: GeneralMetadata;
  exif?: ExifMetadata;
  pdf?: PdfMetadata;
  fileType: 'image' | 'pdf';
  previewUrl?: string;
}
