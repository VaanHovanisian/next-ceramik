import { PageProps } from "@/@types/params";
import { updateBasketTotalAmount } from "@/lib/update-basket-total-amount";
import { prisma } from "@/prisma/prisma-client";
import { NextRequest, NextResponse } from "next/server";

export async function PATCH(req: NextRequest, { params }: PageProps) {
  try {
    const token = req.cookies.get("basketToken")?.value;
    const data = (await req.json()) as { quantity: number };
    const { id } = await params;

    if (!token) {
      return NextResponse.json({ message: "token not found" }, { status: 404 });
    }

    const basketCard = await prisma.cartProduct.findFirst({
      where: {
        id: Number(id),
      },
      include: {
        product: {
          include: {
            color: true,
            category: true,
          },
        },
      },
    });

    if (!basketCard) {
      return NextResponse.json(
        { message: "basket card not found" },
        { status: 404 }
      );
    }

    await prisma.cartProduct.update({
      where: {
        id: basketCard.id,
      },
      data: {
        quantity: data.quantity,
      },
    });

    const updateBasket = updateBasketTotalAmount(token);

    return NextResponse.json(updateBasket);
  } catch (error) {
    console.log("BASKET_PATCH Server-Error", error);
    return NextResponse.json({ message: "basket not update" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, { params }: PageProps) {
  try {
    const token = req.cookies.get("basketToken")?.value;
    const { id } = await params;

    if (!token) {
      return NextResponse.json({ message: "token not found" }, { status: 404 });
    }

    const basketCard = await prisma.cartProduct.findFirst({
      where: {
        id: Number(id),
      },
      include: {
        product: {
          include: {
            color: true,
            category: true,
          },
        },
      },
    });

    if (!basketCard) {
      return NextResponse.json(
        { message: "basket card not found" },
        { status: 404 }
      );
    }

    await prisma.cartProduct.delete({
      where: {
        id: basketCard.id,
      },
    });

    const updateBasket = updateBasketTotalAmount(token);

    return NextResponse.json(updateBasket);
  } catch (error) {
    console.log("BASKET_DELETE Server-Error", error);
    return NextResponse.json({ message: "basket not delete" }, { status: 500 });
  }
}
