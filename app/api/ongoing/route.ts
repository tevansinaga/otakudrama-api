import { fetchOngoing } from "../../../lib/scraper";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const data = await fetchOngoing();
    return NextResponse.json({ status: "success", data }, {
      headers: { "Access-Control-Allow-Origin": "*" } // CORS
    });
  } catch (error) {
    return NextResponse.json({ status: "error", message: "Gagal mengambil data" }, { status: 500 });
  }
}