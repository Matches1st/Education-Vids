import React, { useState } from 'react';
import { Search } from 'lucide-react';

export default function App() {
  const [url, setUrl] = useState('');
  const [iframeSrc, setIframeSrc] = useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      const q = url.trim();
      if (!q) return;

      // Access ultraviolet config from global scope
      const uvConfig = (window as any).__uv$config;
      let targetUrl = q;
      
      if (!targetUrl.startsWith('http')) {
         if (targetUrl.includes('.') && !targetUrl.includes(' ')) {
             targetUrl = 'https://' + targetUrl;
         } else {
             targetUrl = 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
             // Ensure it's youtube if it's just a raw search
         }
      }

      const encodedUrl = uvConfig.prefix + uvConfig.encodeUrl(targetUrl);
      setIframeSrc(encodedUrl);
  };

  return (
    <div className="min-h-screen bg-[#8a0303] flex flex-col font-sans">
        <div className="w-full bg-[#6a0202]/95 backdrop-blur-md sticky top-0 z-50 shadow-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-red-900/50">
            <h1 className="text-white text-3xl font-extrabold tracking-tight drop-shadow-md hidden sm:block whitespace-nowrap">
                YT Viewer
            </h1>
            <form onSubmit={handleSearchSubmit} className="flex-1 max-w-4xl flex items-center relative w-full group">
                <input
                    type="text"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="Search for videos, channels, or paste a YouTube link..."
                    className="w-full pl-6 pr-14 py-3 bg-white/95 text-black text-lg font-medium rounded-full shadow-inner outline-none focus:ring-4 focus:ring-amber-50 focus:bg-white transition"
                />
                <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 bg-gray-100 hover:text-white hover:bg-[#8a0303] p-2 rounded-full transition shadow-sm group-focus-within:bg-[#8a0303] group-focus-within:text-white">
                   <Search size={22} />
                </button>
            </form>
            <div className="hidden lg:block w-32" />
        </div>

        <main className="flex-1 flex flex-col items-center p-6 lg:p-10">
            <div className="w-full max-w-[90vw] lg:max-w-7xl h-[75vh] md:h-[80vh] bg-[#eaeaea] border-[8px] border-[#cccccc] shadow-[0_15px_50px_rgba(0,0,0,0.6)] relative flex flex-col items-center justify-center overflow-hidden rounded-xl">
                 {iframeSrc ? (
                    <iframe
                        className="w-full h-full absolute inset-0 bg-white"
                        src={iframeSrc}
                        title="YouTube Viewer Proxy"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                        referrerPolicy="no-referrer"
                    ></iframe>
                 ) : (
                    <div className="text-black/50 text-xl font-medium">Search for something to begin</div>
                 )}
            </div>

            <p className="text-white/90 text-2xl md:text-3xl font-bold mt-10 mb-4 text-center drop-shadow-md">
                When watching a video, full screen it<br />like any normal vid
            </p>
        </main>
    </div>
  );
}
