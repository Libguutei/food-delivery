import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { userId, items, totalPrice } = body;

    if (!userId || !items || !totalPrice) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    const newOrder = await prisma.order.create({
      data: {
        userId,
        items,
        totalPrice,
        status: "PENDING",
      },
    });

    return NextResponse.json(newOrder, { status: 201 });
  } catch (error) {
    console.error("Order creation failed:", error);
    return NextResponse.json(
      { error: "Failed to place order" },
      { status: 500 },
    );
  }
}
