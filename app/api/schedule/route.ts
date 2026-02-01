import { fetchSchedule } from "@/lib/scraper";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const data = await fetchSchedule();

    // Pastikan kita mengecek array kosong
    if (!data || data.length === 0) {
      return NextResponse.json(
        { 
          status: "empty", 
          message: "Data tidak ditemukan. Selector mungkin tidak cocok dengan struktur web terbaru.",
          debug_url: "https://otakudesu.best/jadwal-rilis/" 
        },
        { status: 200 }
      );
    }

    return NextResponse.json(
      { status: "success", data },
      { headers: { "Access-Control-Allow-Origin": "*" } }
    );
  } catch (error) {
    return NextResponse.json(
      { status: "error", message: "Gagal mengambil jadwal rilis" },
      { status: 500 }
    );
  }
}