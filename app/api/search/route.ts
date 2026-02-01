import { fetchSearch } from "@/lib/scraper";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  try {
    // 1. Ambil searchParams dari URL
    const { searchParams } = new URL(req.url);
    const query = searchParams.get("q");

    // 2. Validasi input: Jika query kosong atau hanya spasi
    if (!query || query.trim() === "") {
      return NextResponse.json(
        { 
          status: "error", 
          message: "Parameter 'q' (query pencarian) diperlukan" 
        }, 
        { status: 400 }
      );
    }

    // 3. Panggil fungsi scraper
    const data = await fetchSearch(query);

    // 4. Kirim response sukses
    return NextResponse.json(
      { 
        status: "success", 
        total_results: data.length,
        data 
      }, 
      {
        status: 200,
        headers: {
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Allow-Methods": "GET",
          "Access-Control-Allow-Headers": "Content-Type",
        },
      }
    );
  } catch (error: any) {
    // 5. Error handling jika scraper gagal
    console.error("Search API Error:", error.message);
    
    return NextResponse.json(
      { 
        status: "error", 
        message: "Gagal mengambil data dari sumber. Pastikan query benar atau coba lagi nanti." 
      }, 
      { status: 500 }
    );
  }
}