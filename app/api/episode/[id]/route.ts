import { fetchEpisode } from "@/lib/scraper";
import { NextResponse } from "next/server";

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params; // Membuka Promise params sesuai aturan Next.js 15
    const data = await fetchEpisode(id);

    if (!data) {
      return NextResponse.json({ 
        status: "empty", 
        message: "Gagal mengambil data. Server target mungkin memblokir request.",
        debug_id: id 
      }, { status: 404 });
    }

    // Mengirim response dengan format JSON yang sudah di-indentasi (Pretty Print)
    return new NextResponse(
      JSON.stringify(
        {
          status: "success",
          creator: "otakudrama",
          statusCode: 200,
          data: data,
        },
        null,
        2 // Angka 2 ini memberikan spasi indentasi agar tampilan rapi
      ),
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
  } catch (error) {
    return NextResponse.json(
      { status: "error", message: "Internal Server Error" },
      { status: 500 }
    );
  }
}