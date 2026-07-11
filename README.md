# Metascan

[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-blue?style=flat-square&logo=react)](https://react.dev/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-38bdf8?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)
[![Security](https://img.shields.io/badge/Privacy-100%25_In--Browser-success?style=flat-square&logo=shield)](https://github.com/AryanBaghel-1/metascan)

**FileLens** (repository: `metascan`) is a modern, light-speed, and secure in-browser metadata inspector for images and PDF documents. Built with a focus on privacy, aesthetics, and user experience, FileLens extracts rich metadata entirely within the client's browser using HTML5 File APIs. **Your files never touch any external server.**

---

## ✨ Features

- **🔒 100% Local & Private:** All processing is done on your local device. Files are parsed using local JavaScript libraries, ensuring sensitive information stays strictly on your computer.
- **📸 Deep EXIF Extraction:**
  - **Camera Details:** Brand, Model, Lens information, Orientation, and ISO speed.
  - **Settings:** Focal length, ISO, aperture, and more.
  - **GPS Parsing:** Coordinates (latitude and longitude) extracted and formatted to decimal degrees.
  - **Dimensions:** Automatic natural width and height detection.
- **📄 PDF Inspection:**
  - **Document Properties:** Page count and PDF version format.
  - **Robust Parsing:** Hybrid detection using standard metadata tags and fallback binary header inspection.
- **🎨 Premium Modern UI:**
  - Designed with Tailwind CSS v4.
  - Interactive drag-and-drop file uploader.
  - Beautiful dark-mode friendly card design using gradient badges and glassmorphism.
  - Live image previewing before parsing.

---

## 🛠️ Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router)
- **Library:** [React 19](https://react.dev/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Metadata Parsers:**
  - [exif-js](https://github.com/exif-js/exif-js) - Client-side EXIF reader
  - [pdfjs-dist](https://github.com/mozilla/pdf.js) - PDF parser
- **Iconography:** [Lucide React](https://lucide.dev/)

---

## 🚀 Getting Started

To run FileLens locally, follow these steps:

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) installed (v18+ recommended) or [Bun](https://bun.sh/).

### Installation

Clone the repository and install dependencies:

```bash
git clone https://github.com/AryanBaghel-1/metascan.git
cd metascan

# Install dependencies using Bun (recommended) or npm
bun install
# or
npm install
```

### Development Server

Run the local development server:

```bash
bun dev
# or
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

### Build and Production

Build the application for production:

```bash
bun run build
# or
npm run build
```

To run the built production server:

```bash
bun start
# or
npm start
```

---

## 🛡️ Privacy & Security Guarantee

FileLens processes files locally using HTML5 File APIs. When a file is dropped or selected, it is loaded into browser memory as an `ArrayBuffer` or read by local scripts. No analytics, tracking hooks, or backend server pipelines are configured to receive file uploads.

---
