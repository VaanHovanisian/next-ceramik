import { prisma } from "@/prisma/prisma-client";

export interface GetSearchParams {
  sort?: string;
  colors?: string;
  prices?: string;
  categories?: string;
}

export const filterProducts = async (searchParams: GetSearchParams) => {
  const colors = searchParams.colors?.split(",").map(Number);
  const prices = searchParams.prices?.split(",").map(Number);
  const categorie = searchParams.categories?.split(",").map(Number);
  const sort = Number(searchParams.sort);

  const products = await prisma.product.findMany({
    orderBy: {
      id: "desc",
    },

    where: {
      category: {
        id: {
          in: categorie,
        },
      },
      color: {
        id: {
          in: colors,
        },
      },
    },

    include: {
      category: true,
      color: true,
    },

    //       where: {
    //         ingredients: ingredients
    //           ? {
    //               some: {
    //                 id: { in: ingredients },
    //               },
    //             }
    //           : undefined,

    //         variants: {
    //           some: {
    //             pizzaType: { in: types },
    //             size: { in: sizes },
    //             price: { gte: priceFrom, lte: priceTo },
    //           },
    //         },
    //       },
    //       include: {
    //         ingredients: true,
    //         variants: true,
    //       },
    //     },
    //   },
    // };
  });
  return products;
};
