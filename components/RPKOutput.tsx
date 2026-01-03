import React from 'react';
import { RPKFormData } from '../types';

interface RPKOutputProps {
  content: string; // HTML string
  formData: RPKFormData;
  onReset: () => void;
}

const RPKOutput: React.FC<RPKOutputProps> = ({ content, formData, onReset }) => {

  const handleCopyAndOpenDocs = async () => {
    try {
      // 1. Get the content div
      const element = document.getElementById('rpk-printable-area');
      if (!element) return;

      // 2. Prepare HTML wrapper for better clipboard handling
      // We add basic styles inline because clipboard HTML often strips external classes
      const htmlContent = `
        <!DOCTYPE html>
        <html>
        <head>
        <meta charset='utf-8'>
        <title>RPK Export</title>
        </head>
        <body style="font-family: Arial, sans-serif; font-size: 11pt; line-height: 1.5;">
          ${element.innerHTML}
        </body>
        </html>
      `;

      // 3. Write to clipboard as HTML
      const blob = new Blob([htmlContent], { type: 'text/html' });
      const clipboardItem = new ClipboardItem({ 'text/html': blob });
      await navigator.clipboard.write([clipboardItem]);

      // 4. Open Google Docs
      window.open('https://docs.new', '_blank');
      
      alert('Konten berhasil disalin! Silakan tekan CTRL+V (Paste) di tab Google Dokumen yang baru terbuka.');
    } catch (err) {
      console.error('Failed to copy: ', err);
      alert('Gagal menyalin otomatis. Silakan salin manual.');
    }
  };

  const handleDownloadWord = () => {
    const element = document.getElementById('rpk-printable-area');
    if (!element) return;

    const preHtml = `<!DOCTYPE html>
    <html>
    <head>
    <meta charset="utf-8">
    <title>RPK Export</title>
    <style>
      body { font-family: 'Times New Roman', serif; font-size: 12pt; line-height: 1.5; }
      table { width: 100%; border-collapse: collapse; margin-bottom: 1em; }
      th, td { border: 1px solid #000; padding: 8px; text-align: left; vertical-align: top; }
      h1, h2, h3 { color: #000; margin-top: 1em; margin-bottom: 0.5em; }
      ul, ol { margin-left: 20px; }
      p { margin-bottom: 0.5em; }
    </style>
    </head>
    <body>`;
    
    const postHtml = "</body></html>";
    
    // Combine content
    const html = preHtml + element.innerHTML + postHtml;

    // Create a Blob with Word MIME type
    const blob = new Blob(['\ufeff', html], {
        type: 'application/msword'
    });
    
    // Create download link
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    
    // Create a safe filename
    const safeSchool = formData.schoolName.replace(/[^a-zA-Z0-9]/g, '_').substring(0, 20);
    const safeTheme = formData.theme.replace(/[^a-zA-Z0-9]/g, '_').substring(0, 20);
    const filename = `RPK_${safeSchool}_${safeTheme}.doc`;
    
    link.download = filename;
    
    document.body.appendChild(link);
    link.click();
    
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col xl:flex-row justify-between items-center bg-green-50 p-4 rounded-lg border border-green-200 gap-4">
        <div className="w-full xl:w-auto text-center xl:text-left">
          <h3 className="text-lg font-medium text-green-800">RPK Berhasil Dibuat!</h3>
          <p className="text-sm text-green-600">Periksa hasil di bawah ini atau unduh dokumen.</p>
        </div>
        <div className="flex flex-wrap justify-center gap-3 w-full xl:w-auto">
           <button
            onClick={onReset}
            className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 transition-colors whitespace-nowrap"
          >
            Buat Baru
          </button>
          <button
            onClick={handleDownloadWord}
            className="flex items-center px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition-colors shadow-lg whitespace-nowrap"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Download Word
          </button>
          <button
            onClick={handleCopyAndOpenDocs}
            className="flex items-center px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors shadow-lg whitespace-nowrap"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
            </svg>
            Salin ke Google Docs
          </button>
        </div>
      </div>

      <div className="bg-white shadow-xl rounded-lg overflow-hidden border border-gray-200">
        {/* Printable Area */}
        <div id="rpk-printable-area" className="p-8 sm:p-12 rpk-preview text-gray-900">
          
          {/* Main AI Content */}
          <div dangerouslySetInnerHTML={{ __html: content }} />

          {/* Signatures Section - Added manually to ensure consistent placement */}
          <div style={{ marginTop: '50px', display: 'flex', justifyContent: 'space-between', pageBreakInside: 'avoid' }}>
            <div style={{ textAlign: 'center', width: '40%' }}>
              <p>Mengetahui,</p>
              <p>Kepala Sekolah</p>
              <br /><br /><br />
              <p style={{ fontWeight: 'bold', textDecoration: 'underline' }}>{formData.principalName}</p>
              <p>NIP. {formData.principalNip}</p>
            </div>
            
            <div style={{ textAlign: 'center', width: '40%' }}>
              <p>Guru Kelas/Mata Pelajaran</p>
              <br /><br /><br /><br />
              <p style={{ fontWeight: 'bold', textDecoration: 'underline' }}>{formData.teacherName}</p>
              <p>NIP. {formData.teacherNip}</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default RPKOutput;
