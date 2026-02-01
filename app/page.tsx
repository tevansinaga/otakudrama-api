import React from 'react';

export default function ApiDocumentation() {
  const endpoints = [
    {
      name: "Get Ongoing Anime",
      method: "GET",
      url: "/api/ongoing",
      description: "Mengambil daftar anime yang sedang tayang (ongoing) saat ini dari halaman utama.",
      sample: { 
        status: "success", 
        creator: "otakudrama", 
        data: [{ title: "Anime Title", id: "anime-id", thumb: "https://..." }] 
      }
    },
    {
      name: "Search Anime",
      method: "GET",
      url: "/api/search?q=query",
      description: "Mencari anime berdasarkan judul atau kata kunci tertentu.",
      sample: { 
        status: "success", 
        creator: "otakudrama", 
        data: [{ title: "Result Title", id: "anime-id", thumb: "https://..." }] 
      }
    },
    {
      name: "Anime Detail",
      method: "GET",
      url: "/api/detail/[id]",
      description: "Mendapatkan informasi detail anime, sinopsis, genre, dan daftar episode.",
      sample: { 
        status: "success",
        creator: "otakudrama",
        data: { title: "Title", synopsis: "...", episodeList: [{ title: "Eps 1", id: "eps-1-id" }] } 
      }
    },
    {
      name: "Get Episode & Streaming",
      method: "GET",
      url: "/api/episode/[id]",
      description: "Mendapatkan link streaming iframe dan daftar link download (mirror) per kualitas.",
      sample: { 
        status: "success",
        creator: "otakudrama",
        data: { 
          title: "Episode Title", 
          defaultStreamingUrl: "https://...", 
          server: { qualities: [{ quality: "720p", serverList: [] }] } 
        } 
      }
    },
    {
      name: "Get Release Schedule",
      method: "GET",
      url: "/api/schedule",
      description: "Mengambil jadwal rilis anime mingguan (Senin sampai Minggu).",
      sample: { 
        status: "success", 
        creator: "otakudrama", 
        data: [{ day: "Senin", animeList: [] }] 
      }
    },
    {
      name: "Get Genre List",
      method: "GET",
      url: "/api/genres",
      description: "Mengambil semua daftar genre anime yang tersedia untuk navigasi kategori.",
      sample: { 
        status: "success", 
        creator: "otakudrama", 
        data: [{ title: "Action", id: "action" }] 
      }
    }
  ];

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-300 font-sans p-8">
      {/* Hero Section */}
      <div className="max-w-5xl mx-auto mb-12 border-b border-slate-800 pb-10 text-center md:text-left">
        <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4 tracking-tight">
          OtakuDrama <span className="text-orange-500">API Docs</span>
        </h1>
        <p className="text-lg text-slate-400 max-w-2xl">
          Dokumentasi resmi API OtakuDrama. Data real-time, cepat, dan terstruktur untuk membangun platform anime modern.
        </p>
        <div className="mt-6 flex flex-wrap justify-center md:justify-start gap-3">
          <span className="flex items-center gap-2 bg-green-500/10 text-green-400 border border-green-500/20 px-4 py-1.5 rounded-full text-sm font-semibold">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            Status: Online
          </span>
          <span className="bg-blue-500/10 text-blue-400 border border-blue-500/20 px-4 py-1.5 rounded-full text-sm font-semibold">
            Version: 1.0.0
          </span>
          <span className="bg-orange-500/10 text-orange-400 border border-orange-500/20 px-4 py-1.5 rounded-full text-sm font-semibold">
            Format: JSON
          </span>
        </div>
      </div>

      {/* Endpoint List */}
      <main className="max-w-5xl mx-auto space-y-8">
        <h2 className="text-2xl font-bold text-white mb-6">Available Endpoints</h2>
        {endpoints.map((ep, i) => (
          <div key={i} className="group bg-[#1e293b] rounded-2xl border border-slate-800 overflow-hidden shadow-2xl transition-all hover:border-orange-500/30">
            <div className="p-6 md:p-8">
              <div className="flex flex-wrap items-center gap-4 mb-5">
                <span className="bg-orange-600 text-white px-4 py-1 rounded-lg text-xs font-black tracking-widest uppercase">
                  {ep.method}
                </span>
                <code className="text-orange-400 font-mono text-sm md:text-base bg-black/30 px-3 py-1 rounded border border-white/5">
                  {ep.url}
                </code>
              </div>
              <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-orange-400 transition-colors">
                {ep.name}
              </h3>
              <p className="text-slate-400 mb-8 leading-relaxed">
                {ep.description}
              </p>
              
              <div className="bg-[#0b1120] rounded-xl p-5 border border-slate-700/50 shadow-inner relative">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-[10px] uppercase font-black text-slate-500 tracking-widest">
                    Response Sample
                  </span>
                  <button className="text-[10px] text-slate-400 hover:text-white transition-colors">
                    COPY JSON
                  </button>
                </div>
                <pre className="text-xs md:text-sm font-mono text-blue-300 overflow-x-auto leading-relaxed">
                  {JSON.stringify(ep.sample, null, 2)}
                </pre>
              </div>
            </div>
          </div>
        ))}
      </main>

      <footer className="max-w-5xl mx-auto mt-20 text-center text-slate-500 border-t border-slate-800 pt-10 mb-10">
        <p className="font-medium tracking-wide">
          &copy; 2026 <span className="text-orange-500 font-bold">OtakuDrama</span> API
        </p>
        <p className="text-sm mt-2">Dibuat dengan dedikasi untuk komunitas pengembang anime Indonesia.</p>
      </footer>
    </div>
  );
}