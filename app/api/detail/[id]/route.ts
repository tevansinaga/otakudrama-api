import { fetchDetail } from "@/lib/scraper";
import { NextResponse } from "next/server";

// Next.js 15 mewajibkan params di-await
export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    // 1. Unwrapped params dengan await
    const { id } = await params; 

    // 2. Gunakan id yang sudah di-await
    const data = await fetchDetail(id);

    return NextResponse.json({ status: "success", data }, {
      headers: { "Access-Control-Allow-Origin": "*" }
    });
  } catch (error) {
    console.error("API Detail Error:", error);
    return NextResponse.json({ status: "error", message: "Detail tidak ditemukan" }, { status: 500 });
  }
}