/* eslint-disable @typescript-eslint/no-explicit-any */
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const books = await prisma.book.findMany({ orderBy: { id: "desc" } });
    return NextResponse.json(books);
  } catch (error: any) {
    console.error("GET /api/books error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const data = await req.json();
    const newBook = await prisma.book.create({ data });
    return NextResponse.json(newBook);
  } catch (error: any) {
    console.error("POST /api/books error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
