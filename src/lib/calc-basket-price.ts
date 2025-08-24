/* eslint-disable @typescript-eslint/no-explicit-any */
// import { BasketCartDTO } from "@/@types/basket";

export const calcBasketPrice = (item: any ): number => {
  return item.product.price * item.quantity;
};
