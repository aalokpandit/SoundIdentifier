'use client';

import { useState } from 'react';
import AudioRecorder from '@/components/AudioRecorder';

interface IdentificationResult {
  name: string;
  description: string;
  searchQuery: string;
}

export default function Home() {
  const [result, setResult] = useState<IdentificationResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAudioRecorded = async (audioBlob: Blob) => {
    setLoading(true);
    setError(null);
    setResult(null);

    const formData = new FormData();
    formData.append('audio', audioBlob);

    try {
      const response = await fetch('/api/identify', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Failed to identify sound');
      }

      const data = await response.json();
      if (data.error) {
        throw new Error(data.error);
      }
      
      setResult(data);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Failed to identify the sound. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 bg-gradient-to-br from-indigo-50 to-blue-100 dark:from-gray-900 dark:to-gray-800 text-gray-900 dark:text-gray-100">
      <div className="z-10 max-w-5xl w-full items-center justify-between font-mono text-sm lg:flex mb-12">
        <p className="fixed left-0 top-0 flex w-full justify-center border-b border-gray-300 bg-gradient-to-b from-zinc-200 pb-6 pt-8 backdrop-blur-2xl dark:border-neutral-800 dark:bg-zinc-800/30 dark:from-inherit lg:static lg:w-auto  lg:rounded-xl lg:border lg:bg-gray-200 lg:p-4 lg:dark:bg-zinc-800/30">
          Sound Identifier &nbsp;
          <code className="font-mono font-bold">Prototype</code>
        </p>
      </div>

      <div className="relative flex flex-col place-items-center">
        <h1 className="text-5xl font-extrabold mb-4 text-center bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-violet-600 dark:from-blue-400 dark:to-violet-400">
          What Animal Are You?
        </h1>
        <p className="mb-12 text-xl text-center max-w-2xl text-gray-600 dark:text-gray-300">
          Imitate an animal sound, and our AI will guess what it is! 🦁 🐸 🦅
        </p>

        <div className="mb-12 w-full max-w-md">
          <AudioRecorder onAudioRecorded={handleAudioRecorded} />
        </div>

        {loading && (
          <div className="mt-8 flex flex-col items-center animate-pulse">
            <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-4"></div>
            <p className="text-lg font-semibold text-blue-600 dark:text-blue-400">Listening and analyzing... 🤖</p>
          </div>
        )}

        {error && (
          <div className="mt-8 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg max-w-md text-center">
            <p className="font-bold">Oops!</p>
            <p>{error}</p>
          </div>
        )}

        {result && (
          <div className="mt-8 p-8 border border-gray-200 dark:border-gray-700 rounded-2xl bg-white dark:bg-gray-800 shadow-xl max-w-lg w-full transform transition-all hover:scale-105 duration-300">
            <div className="text-center">
              <h2 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-emerald-700 mb-4 capitalize">
                {result.name}
              </h2>
              <p className="text-lg text-gray-700 dark:text-gray-300 mb-8 leading-relaxed">
                {result.description}
              </p>
              
              <div className="pt-6 border-t border-gray-100 dark:border-gray-700">
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-4">Educational Resources</p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  {result.searchQuery && (
                    <>
                      <a 
                        href={`https://freesound.org/search/?q=${encodeURIComponent(result.searchQuery)}`} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 px-5 py-3 bg-amber-500 hover:bg-amber-600 text-white rounded-lg font-semibold transition-colors shadow-md hover:shadow-lg"
                      >
                        <span>🔊</span> Hear on Freesound
                      </a>
                      <a 
                        href={`https://www.youtube.com/results?search_query=${encodeURIComponent(result.searchQuery + ' animal sound')}`} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 px-5 py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg font-semibold transition-colors shadow-md hover:shadow-lg"
                      >
                        <span>📺</span> Watch on YouTube
                      </a>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
      
      <div className="mt-20 text-center text-sm text-gray-400">
        Powered by Google Gemini 1.5 Flash
      </div>
    </main>
  );
}
