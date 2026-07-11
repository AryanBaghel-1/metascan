import EXIF from 'exif-js';
import { ExifMetadata } from '../types/metadata';

/**
 * Extracts EXIF metadata from an image file.
 * Returns a promise resolving to ExifMetadata.
 */
export function extractExif(file: File): Promise<ExifMetadata> {
  return new Promise((resolve) => {
    try {
      // EXIF.getData expects an Image element or File object.
      EXIF.getData(file as any, function (this: any) {
        try {
          const allTags = EXIF.getAllTags(this);
          if (!allTags || Object.keys(allTags).length === 0) {
            resolve({});
            return;
          }

          // Camera Make & Model
          const cameraMake = allTags.Make ? String(allTags.Make).trim() : undefined;
          const cameraModel = allTags.Model ? String(allTags.Model).trim() : undefined;
          
          // Date Taken
          const dateTaken = allTags.DateTimeOriginal || allTags.DateTime || undefined;

          // ISO
          const iso = allTags.ISOSpeedRatings ? Number(allTags.ISOSpeedRatings) : undefined;

          // Lens Model
          // Tag 0xa434 is LensModel. LensMake is 0xa433.
          const lens = allTags.LensModel || allTags.LensInfo || allTags.UndefinedTag_0xa434 || undefined;

          // Focal Length
          let focalLength = undefined;
          if (allTags.FocalLength) {
            const fl = allTags.FocalLength;
            if (typeof fl === 'number') {
              focalLength = `${fl}mm`;
            } else if (fl && typeof fl === 'object' && 'numerator' in fl && 'denominator' in fl) {
              const num = Number(fl.numerator);
              const den = Number(fl.denominator);
              if (den !== 0) {
                focalLength = `${(num / den).toFixed(1)}mm`;
              } else {
                focalLength = `${num}mm`;
              }
            } else {
              focalLength = `${fl}mm`;
            }
          }

          // Orientation
          let orientation = undefined;
          if (allTags.Orientation) {
            const orientations: Record<number, string> = {
              1: 'Normal (Horizontal)',
              2: 'Mirror Horizontal',
              3: 'Rotate 180°',
              4: 'Mirror Vertical',
              5: 'Mirror Horizontal & Rotate 270° CW',
              6: 'Rotate 90° CW',
              7: 'Mirror Horizontal & Rotate 90° CW',
              8: 'Rotate 270° CW',
            };
            const val = Number(allTags.Orientation);
            orientation = orientations[val] || `Orientation ${val}`;
          }

          // GPS Coordinates
          let gpsLatitude = undefined;
          let gpsLongitude = undefined;
          if (allTags.GPSLatitude && allTags.GPSLatitudeRef) {
            gpsLatitude = convertDMSToDD(
              allTags.GPSLatitude,
              String(allTags.GPSLatitudeRef)
            );
          }
          if (allTags.GPSLongitude && allTags.GPSLongitudeRef) {
            gpsLongitude = convertDMSToDD(
              allTags.GPSLongitude,
              String(allTags.GPSLongitudeRef)
            );
          }

          resolve({
            cameraMake,
            cameraModel,
            dateTaken: dateTaken ? String(dateTaken).trim() : undefined,
            iso,
            lens: lens ? String(lens).trim() : undefined,
            focalLength,
            orientation,
            gpsLatitude,
            gpsLongitude,
          });
        } catch (err) {
          console.error("Error parsing EXIF tags:", err);
          resolve({});
        }
      });
    } catch (err) {
      console.error("Error loading image for EXIF data:", err);
      resolve({});
    }
  });
}

/**
 * Extracts natural width and height from an image File.
 */
export function getImageDimensions(file: File): Promise<{ width: number; height: number }> {
  return new Promise((resolve) => {
    try {
      const img = new Image();
      img.onload = () => {
        resolve({ width: img.naturalWidth, height: img.naturalHeight });
        URL.revokeObjectURL(img.src);
      };
      img.onerror = () => {
        resolve({ width: 0, height: 0 });
        URL.revokeObjectURL(img.src);
      };
      img.src = URL.createObjectURL(file);
    } catch (err) {
      console.error("Error measuring image dimensions:", err);
      resolve({ width: 0, height: 0 });
    }
  });
}

function convertDMSToDD(dms: any, ref: string): number | undefined {
  if (!dms || !Array.isArray(dms) || dms.length < 3) return undefined;
  
  const getVal = (val: any): number => {
    if (typeof val === 'number') return val;
    if (val && typeof val === 'object' && 'numerator' in val && 'denominator' in val) {
      const den = Number(val.denominator);
      return den === 0 ? 0 : Number(val.numerator) / den;
    }
    return Number(val) || 0;
  };

  const degrees = getVal(dms[0]);
  const minutes = getVal(dms[1]);
  const seconds = getVal(dms[2]);

  let dd = degrees + minutes / 60 + seconds / 3600;

  if (ref === 'S' || ref === 'W') {
    dd = -dd;
  }
  return Number(dd.toFixed(6));
}
