import { fetchGenres } from "@/lib/scraper";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const data = await fetchGenres();
    return NextResponse.json(
      { status: "success", data },
      { headers: { "Access-Control-Allow-Origin": "*" } }
    );
  } catch (error) {
    return NextResponse.json(
      { status: "error", message: "Gagal mengambil daftar genre" },
      { status: 500 }
    );
  }
}