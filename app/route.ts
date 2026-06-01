import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { items, total, customerInfo } = body;

    // Консол дээр захиалгыг харах
    console.log("Шинэ захиалга ирлээ:", { items, total, customerInfo });

    return NextResponse.json(
      {
        message: "Захиалга амжилттай бүртгэгдлээ!",
        orderId: Math.floor(Math.random() * 10000),
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("API error:", error);
    return NextResponse.json({ error: "Алдаа гарлаа" }, { status: 400 });
  }
}
