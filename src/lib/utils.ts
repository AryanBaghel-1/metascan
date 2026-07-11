/**
 * Formats a size in bytes into a human-readable string (e.g. KB, MB, GB).
 */
export function formatBytes(bytes: number, decimals = 2): string {
  if (bytes === 0) return '0 Bytes';
  
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
  
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
}

/**
 * Formats a Date object, string, or timestamp into a human-readable local date string.
 * Supports normalizing EXIF format dates ("YYYY:MM:DD HH:MM:SS").
 */
export function formatDate(dateInput: string | number | Date | undefined): string {
  if (!dateInput) return 'Not Available';

  try {
    let date: Date;

    // Handle EXIF specific date format: "YYYY:MM:DD HH:MM:SS"
    if (typeof dateInput === 'string' && /^\d{4}:\d{2}:\d{2}/.test(dateInput)) {
      // Replaces the colons in the date portion (first 10 chars) with dashes
      const datePart = dateInput.substring(0, 10).replace(/:/g, '-');
      const timePart = dateInput.substring(11);
      date = new Date(`${datePart}T${timePart}`);
    } else {
      date = new Date(dateInput);
    }

    if (isNaN(date.getTime())) {
      return String(dateInput);
    }

    return date.toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch (err) {
    console.error("Error formatting date:", err);
    return String(dateInput);
  }
}

/**
 * Simple utility to merge classNames conditionally.
 */
export function cn(...classes: (string | undefined | null | boolean)[]): string {
  return classes.filter(Boolean).join(' ');
}
