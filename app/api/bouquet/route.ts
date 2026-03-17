import { NextRequest, NextResponse } from "next/server";
import { getBouquetById, saveBouquet } from "@/db";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const { flowers, arrangement, wrapping, themeId, letter, recipientName, senderName } = body;

    if (!flowers || !arrangement || !wrapping || !themeId) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const result = await saveBouquet({
      flowers,
      arrangement,
      wrapping,
      themeId,
      letter,
      recipientName,
      senderName,
    });

    return NextResponse.json(result);
  } catch (error) {
    console.error("Error saving bouquet:", error);
    return NextResponse.json(
      { error: "Failed to save bouquet" },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json({ error: "Missing id" }, { status: 400 });
    }
    const bouquet = await getBouquetById(id);
    return NextResponse.json(bouquet);
  } catch (error) {
    console.error("Error fetching bouquet:", error);
    return NextResponse.json(
      { error: "Failed to fetch bouquet" },
      { status: 500 }
    );
  }
}
