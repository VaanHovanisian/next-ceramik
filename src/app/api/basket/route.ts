import { CreateBasketCartValues } from "@/@types/basket";
import { findOrCreateBasket } from "@/lib/find-or-create-basket";
import { updateBasketTotalAmount } from "@/lib/update-basket-total-amount";
import { prisma } from "@/prisma/prisma-client";
import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";

export async function GET(req: NextRequest) {
  try {
    const token = req.cookies.get("basketToken")?.value;

    if (!token) {
      return NextResponse.json({ items: [], totalAmount: 0 });
    }

    const userBasket = await prisma.cart.findFirst({
      where: {
        token,
      },
      include: {
        products: {
          orderBy: { createdAt: "desc" },
          include: {
            product: {
              include: {
                category: true,
                color: true,
              },
            },
          },
        },
      },
    });

    return NextResponse.json(userBasket);
  } catch (error) {
    console.log("BASKET_GET Server-Error", error);
    return NextResponse.json({ message: "basket not found" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    let token = req.cookies.get("basketToken")?.value;

    if (!token) {
      token = crypto.randomUUID();
    }

    const userBasket = await findOrCreateBasket(token);

    const data = (await req.json()) as CreateBasketCartValues;

    const findCart = await prisma.cartProduct.findFirst({
      where: {
        cartId: userBasket.id,
        product: {
          colorId: data.colorId,
          id: data.productId,
        },
      },
    });

    if (findCart) {
      await prisma.cartProduct.update({
        where: {
          id: findCart.id,
        },
        data: {
          quantity: findCart.quantity + 1,
        },
      });
    } else {
      await prisma.cartProduct.create({
        data: {
          cartId: userBasket.id,
          productId: data.productId,
          quantity: 1,
        },
      });
    }

    const updateBasket = updateBasketTotalAmount(token);

    const response = NextResponse.json(updateBasket);

    response.cookies.set("basketToken", token);
    return response;
  } catch (error) {
    console.log("BASKET_POST Server-Error", error);
    return NextResponse.json(
      { message: "basket card not create" },
      { status: 500 }
    );
  }
}
