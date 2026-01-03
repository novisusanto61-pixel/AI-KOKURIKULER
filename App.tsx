import React, { useState } from 'react';
import RPKForm from './components/RPKForm';
import RPKOutput from './components/RPKOutput';
import { RPKFormData } from './types';
import { generateRPK } from './services/geminiService';

const App: React.FC = () => {
  const [generatedHtml, setGeneratedHtml] = useState<string | null>(null);
  const [formData, setFormData] = useState<RPKFormData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFormSubmit = async (data: RPKFormData) => {
    setIsLoading(true);
    setError(null);
    setFormData(data);
    try {
      const htmlResult = await generateRPK(data);
      setGeneratedHtml(htmlResult);
    } catch (err) {
      console.error(err);
      setError("Terjadi kesalahan saat menghubungi layanan AI. Pastikan API Key valid atau coba lagi nanti.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setGeneratedHtml(null);
    setFormData(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      {/* Sticky Header */}
      <header className="bg-white shadow sticky top-0 z-50">
        <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="flex items-center gap-3">
             <div className="bg-blue-600 p-2 rounded-lg">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path></svg>
             </div>
             <div>
               <h1 className="text-xl font-bold text-gray-900 leading-tight">Generator RPK</h1>
               <p className="text-xs text-gray-500">Perencanaan Pembelajaran Kokurikuler AI</p>
             </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
        
        {error && (
          <div className="mb-6 bg-red-50 border-l-4 border-red-500 p-4 rounded shadow">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm text-red-700">{error}</p>
              </div>
            </div>
          </div>
        )}

        {!generatedHtml ? (
          <div className="space-y-6">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h2 className="font-semibold text-blue-800 mb-2">Selamat Datang di Generator RPK</h2>
              <p className="text-sm text-blue-700">
                Isi formulir di bawah ini untuk menghasilkan Rencana Pembelajaran Kokurikuler (RPK) lengkap dengan format standar, siap pakai. Aplikasi ini menggunakan kecerdasan buatan untuk merancang PjBL, Asesmen, dan Lembar Kerja.
              </p>
            </div>
            <RPKForm onSubmit={handleFormSubmit} isLoading={isLoading} />
          </div>
        ) : (
          formData && <RPKOutput content={generatedHtml} formData={formData} onReset={handleReset} />
        )}
      </main>
      
      <footer className="bg-white border-t mt-12 py-6">
        <div className="max-w-7xl mx-auto px-4 text-center text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} Generator RPK. Dibuat dengan Teknologi Gemini AI.
        </div>
      </footer>
    </div>
  );
};

export default App;
