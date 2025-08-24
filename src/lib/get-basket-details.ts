import { BasketDTO } from "@/@types/basket";
import { calcBasketPrice } from "./calc-basket-price";

export const getBasketDetails = (data: BasketDTO) => {
  const items = data?.products?.map((el) => ({
    id: el.id,
    name: el.product.name,
    price: calcBasketPrice(el),
    statickPrice: el.product.price,
    imgUrl: el.product.imgUrl,
    description: el.product.description,
    quantity: el.quantity,
  }));

  const totalAmount = data?.products?.reduce(
    (acc, el) => acc + calcBasketPrice(el),
    0
  );

  return {
    items,
    totalAmount,
  };
};
