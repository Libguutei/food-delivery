import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { items, total, customerInfo } = body;

    // Энд өгөгдлийн санд (Database) хадгалах логик орно
    console.log("Шинэ захиалга ирлээ:", { items, total, customerInfo });

    return NextResponse.json(
      {
        message: "Захиалга амжилттай бүртгэгдлээ!",
        orderId: Math.floor(Math.random() * 10000),
      },
      { status: 201 },
    );
  } catch (error) {
    return NextResponse.json(
      { error: "Захиалга авахад алдаа гарлаа" },
      { status: 400 },
    );
  }
}
