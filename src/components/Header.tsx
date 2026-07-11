import React from 'react';
import { Shield } from 'lucide-react';

export default function Header() {
  return (
    <header className="w-full text-center py-10 px-4 md:py-16">
      <div className="mx-auto max-w-4xl flex flex-col items-center">
        {/* Decorative Badge */}
        <div className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-teal-500/20 bg-teal-500/5 px-3 py-1 text-xs font-medium text-teal-600 dark:border-teal-400/20 dark:bg-teal-400/5 dark:text-teal-400 backdrop-blur-sm shadow-sm transition-all hover:scale-105 duration-300">
          <Shield className="h-3.5 w-3.5" />
          <span>100% In-Browser & Secure</span>
        </div>

        {/* Title */}
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl bg-gradient-to-r from-zinc-900 via-zinc-800 to-zinc-900 bg-clip-text text-transparent dark:from-zinc-100 dark:via-zinc-300 dark:to-zinc-100">
          File<span className="bg-gradient-to-r from-teal-500 to-emerald-500 bg-clip-text text-transparent font-black">Lens</span>
        </h1>

        {/* Subtitle */}
        <p className="mt-4 text-base font-normal text-zinc-500 dark:text-zinc-400 max-w-lg sm:text-lg">
          Inspect image and PDF metadata directly in your browser. Your files never touch a server.
        </p>
      </div>
    </header>
  );
}
