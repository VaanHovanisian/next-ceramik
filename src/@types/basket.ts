import { Cart, Product } from "@prisma/client";

export type CreateBasketCartValues = {
  colorId: number;
  categoryId: number;
  productId: number;
};

export type IBasketCard = {
  quantity: number & Product;
};

export type BasketDTO = Cart & {
  products: {
    id: number;
    quantity: number;
    product: Product;
  }[];
};

export interface IBasketCardCurrent {
  id: number;
  name: string;
  price: number;
  imgUrl: string;
  description: string;
  quantity: number;
  statickPrice: number;
}
