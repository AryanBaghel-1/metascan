"use client";

import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';

interface MetadataCardProps {
  label: string;
  value: string | number | undefined | null;
}

export default function MetadataCard({ label, value }: MetadataCardProps) {
  const [copied, setCopied] = useState(false);

  // Check for empty, null, or undefined values
  const hasValue = value !== undefined && value !== null && String(value).trim() !== '';
  const displayValue = hasValue ? String(value).trim() : 'Not Available';

  const handleCopy = async () => {
    if (!hasValue) return;
    try {
      await navigator.clipboard.writeText(displayValue);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  return (
    <div className="relative group flex flex-col justify-between p-4 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800/80 shadow-sm hover:shadow-md transition-all duration-200 min-h-[90px]">
      
      {/* Label */}
      <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
        {label}
      </span>

      {/* Value */}
      <div className="mt-1 flex items-center justify-between gap-2">
        <span
          className={`text-sm font-semibold break-all leading-relaxed ${
            hasValue
              ? 'text-zinc-800 dark:text-zinc-200'
              : 'text-zinc-400 dark:text-zinc-600 italic font-normal'
          }`}
        >
          {displayValue}
        </span>

        {/* Copy Button (Only if value exists) */}
        {hasValue && (
          <button
            onClick={handleCopy}
            className="flex-shrink-0 p-1 rounded-md text-zinc-400 dark:text-zinc-600 hover:text-teal-500 dark:hover:text-teal-400 hover:bg-zinc-50 dark:hover:bg-zinc-950 opacity-0 group-hover:opacity-100 focus:opacity-100 transition-all duration-200"
            title="Copy value"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-emerald-500" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
          </button>
        )}
      </div>

    </div>
  );
}
