import { prisma } from "@/prisma/prisma-client";

export const findOrCreateBasket = async (token: string) => {
  let userBasket = await prisma.cart.findFirst({
    where: {
      token,
    },
    // include: {
    //   products: {
    //     include: {
    //       color: {
    //         include: {
    //           products: true,
    //         },
    //       },
    //     },
    //   },
    // },
  });
  if (!userBasket) {
    userBasket = await prisma.cart.create({
      data: {
        token,
      },
    //   include: {
    //     products: {
    //       include: {
    //         color: {
    //           include: {
    //             products: true,
    //           },
    //         },
    //       },
    //     },
    //   },
    });
  }
  return userBasket;
};
