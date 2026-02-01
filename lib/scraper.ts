import axios from "axios";
import * as cheerio from "cheerio";

const BASE_URL = process.env.OTAKUDESU_URL || "https://otakudesu.best";

const headers = {
  "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/121.0.0.0 Safari/537.36",
  "Referer": "https://otakudesu.best/",
};

// --- ONGOING ---
export const fetchOngoing = async () => {
  try {
    const { data } = await axios.get(`${BASE_URL}/ongoing-anime/`, { headers });
    const $ = cheerio.load(data);
    const anime: any[] = [];
    $(".venz ul li").each((_, el) => {
      anime.push({
        title: $(el).find("h2").text().trim(),
        id: $(el).find("a").attr("href")?.split("/").filter(Boolean).pop(),
        image: $(el).find("img").attr("src"),
        episode: $(el).find(".epz").text().trim(),
        day: $(el).find(".epztipe").text().trim(),
      });
    });
    return anime;
  } catch (error) { return []; }
};


// --- DETAIL ---
export const fetchDetail = async (id: string) => {
  try {
    const { data } = await axios.get(`${BASE_URL}/anime/${id}`, { headers });
    const $ = cheerio.load(data);
    const detail: any = {
      title: $(".fotoanime h1").text().trim(),
      poster: $(".fotoanime img").attr("src"),
      synopsis: $(".sinopc").text().trim(),
      episodeList: []
    };
    $(".episodelist ul li").each((_, el) => {
      const a = $(el).find("a");
      const episodeId = a.attr("href")?.split("/").filter(Boolean).pop();
      if (episodeId && !episodeId.includes("lengkap")) {
        detail.episodeList.push({ title: a.text().trim(), id: episodeId });
      }
    });
    return detail;
  } catch (error) { return null; }
};

// --- SEARCH ---
export const fetchSearch = async (query: string) => {
  try {
    const { data } = await axios.get(`${BASE_URL}/?s=${encodeURIComponent(query)}&post_type=anime`, { headers });
    const $ = cheerio.load(data);
    const anime: any[] = [];
    $(".chivsrc li, .venz ul li").each((_, el) => {
      const a = $(el).find("h2 a");
      const id = a.attr("href")?.split("/").filter(Boolean).pop();
      if (id) {
        anime.push({
          title: a.text().trim(),
          id,
          image: $(el).find("img").attr("src"),
        });
      }
    });
    return anime;
  } catch (error) { return []; }
};

export const fetchSchedule = async () => {
  try {
    const { data } = await axios.get(`${BASE_URL}/jadwal-rilis/`, { 
      headers: {
        ...headers,
        "Cache-Control": "no-cache",
        "Pragma": "no-cache"
      } 
    });
    const $ = cheerio.load(data);
    const scheduleData: any[] = [];

    // Pendekatan 1: Mencari berdasarkan class kg-rilis (Terbaru di .best)
    if ($(".kg-rilis").length > 0) {
      $(".kg-item").each((_, element) => {
        const day = $(element).find("h2").text().trim();
        const animeList: any[] = [];
        $(element).find("ul li a").each((_, a) => {
          const title = $(a).text().trim();
          const id = $(a).attr("href")?.split("/").filter(Boolean).pop();
          if (title && id) animeList.push({ title, id });
        });
        if (day && animeList.length > 0) scheduleData.push({ day, animeList });
      });
    }

    // Pendekatan 2: Jika masih kosong, cari berdasarkan kontainer umum .kuramanime
    if (scheduleData.length === 0) {
      $(".kuramanime .kotak").each((_, element) => {
        const day = $(element).find("h2, .kgjdl").first().text().trim();
        const animeList: any[] = [];
        $(element).find("ul li a").each((_, a) => {
          const id = $(a).attr("href")?.split("/").filter(Boolean).pop();
          if (id) animeList.push({ title: $(a).text().trim(), id });
        });
        if (day && animeList.length > 0) scheduleData.push({ day, animeList });
      });
    }

    // Pendekatan 3: Brute Force (Cari teks hari manual di seluruh halaman)
    if (scheduleData.length === 0) {
      const daysIndo = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu"];
      $("h2, b, .kgjdl").each((_, el) => {
        const text = $(el).text().trim();
        if (daysIndo.includes(text)) {
          const animeList: any[] = [];
          // Ambil list yang ada tepat setelah elemen hari ini
          $(el).nextAll("ul").first().find("li a").each((_, a) => {
            const id = $(a).attr("href")?.split("/").filter(Boolean).pop();
            if (id) animeList.push({ title: $(a).text().trim(), id });
          });
          if (animeList.length > 0) scheduleData.push({ day: text, animeList });
        }
      });
    }

    return scheduleData;
  } catch (error: any) {
    console.error("Scraper Error (Schedule):", error.message);
    return [];
  }
};

export const fetchGenres = async () => {
  try {
    // Kita coba akses halaman utama karena daftar genre biasanya ada di sidebar
    const { data } = await axios.get(`${BASE_URL}/genre-list/`, { headers });
    const $ = cheerio.load(data);
    const genres: any[] = [];

    // Selektor 1: Cari di kontainer .genres (standar Otakudesu)
    let genreElements = $(".genres ul li a, .genres a");

    // Selektor 2: Jika kosong, cari di sidebar (beberapa versi menggunakan ini)
    if (genreElements.length === 0) {
      genreElements = $(".widget_categories ul li a, .tagcloud a");
    }

    genreElements.each((_, el) => {
      const title = $(el).text().trim();
      const href = $(el).attr("href") || "";
      
      // Mengambil ID genre dari URL (misal: /genres/action/ -> action)
      const id = href.split("/").filter(Boolean).pop();

      // Hindari memasukkan data yang bukan genre (seperti link home)
      if (title && id && !id.includes("otakudesu")) {
        genres.push({ title, id });
      }
    });

    // Menghapus duplikat jika ada
    const uniqueGenres = Array.from(new Set(genres.map(g => g.id)))
      .map(id => genres.find(g => g.id === id));

    return uniqueGenres;
  } catch (error: any) {
    console.error("Scraper Error (Genres):", error.message);
    return [];
  }
};



export const fetchEpisode = async (id: string) => {
  try {
    const url = `${BASE_URL}/episode/${id}`;
    
    const { data } = await axios.get(url, { 
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
        "Referer": "https://otakudesu.best/",
        "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7",
        "Accept-Language": "id-ID,id;q=0.9,en-US;q=0.8,en;q=0.7",
        "Sec-Fetch-Dest": "document",
        "Sec-Fetch-Mode": "navigate",
        "Sec-Fetch-Site": "same-origin",
        "Sec-Fetch-User": "?1",
        "Upgrade-Insecure-Requests": "1"
      } 
    });
    
    const $ = cheerio.load(data);
    
    // Gunakan selector yang lebih fleksibel
    const title = $(".venone h1").text().trim() || $(".postent h1").text().trim() || $("h1").first().text().trim();
    
    if (!title || title === "") return null;

    // Ambil ID Episode untuk Navigasi
    const prevHref = $(".prevnext .flir a:contains('Previous')").attr("href") || $(".prevnext .flir a").first().attr("href");
    const nextHref = $(".prevnext .flir a:contains('Next')").attr("href") || $(".prevnext .flir a").last().attr("href");

    const result = {
      title,
      baseUrl: url,
      defaultStreamingUrl: $("#pembed iframe").attr("src") || "",
      hasPrevEpisode: !!prevHref && prevHref.includes("episode"),
      prevEpisodeId: prevHref?.split("/").filter(Boolean).pop() || null,
      hasNextEpisode: !!nextHref && nextHref.includes("episode"),
      nextEpisodeId: nextHref?.split("/").filter(Boolean).pop() || null,
      server: {
        qualities: [] as any[]
      }
    };

    // Scraper Server & Kualitas
    $(".download ul li").each((_, el) => {
      const quality = $(el).find("strong").text().trim();
      const serverList: any[] = [];

      $(el).find("a").each((_, a) => {
        serverList.push({
          title: $(a).text().trim(),
          url: $(a).attr("href")
        });
      });

      if (quality && serverList.length > 0) {
        result.server.qualities.push({
          quality,
          serverList
        });
      }
    });

    return result;
  } catch (error: any) {
    console.error("Scraper Error:", error.message);
    return null;
  }
};