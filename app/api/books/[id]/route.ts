import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  const data = await req.json();
  const book = await prisma.book.update({
    where: { id: Number(params.id) },
    data,
  });
  return NextResponse.json(book);
}

export async function DELETE(_: Request, { params }: { params: { id: string } }) {
  await prisma.book.delete({ where: { id: Number(params.id) } });
  return NextResponse.json({ message: "Book deleted successfully" });
}
