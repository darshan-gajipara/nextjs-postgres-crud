import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function PUT(req: NextRequest, context: { params: Promise<{ id: string }> }) {
    const { id } = await context.params;
    const data = await req.json();
    const book = await prisma.book.update({
        where: { id: Number(id) },
        data,
    });
    return NextResponse.json(book);
}

export async function DELETE(req: NextRequest, context: { params: Promise<{ id: string }> }) {
    const { id } = await context.params;
    await prisma.book.delete({ where: { id: Number(id) } });
    return NextResponse.json({ message: "Book deleted successfully" });
}
