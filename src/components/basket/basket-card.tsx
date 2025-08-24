/* eslint-disable @next/next/no-img-element */
import React from "react";
import { cn } from "@/lib/utils";
import { X } from "lucide-react";
import { IBasketCardCurrent } from "@/@types/basket";
import { CountButton } from "../count-button";

interface Props {
  className?: string;
  product: IBasketCardCurrent;
  remove: () => Promise<void>;
  countIncrement: () => Promise<void>;
  countDecrement: () => Promise<void>;
}

export const BasketCard: React.FC<Props> = (props) => {
  const { className, product, remove, countIncrement, countDecrement } = props;
  const [loading, setLoading] = React.useState(false);
  const removeProduct = async () => {
    setLoading(true);
    await remove();
  };
  return (
    <tr
      className={cn("", className, {
        "pointer-events-none opacity-50": loading,
      })}
    >
      <td>
        <button
          disabled={loading}
          onClick={removeProduct}
          className="cursor-pointer"
        >
          <X color="red" />
        </button>
      </td>
      <td className="text-center">
        <img
          className="mx-auto"
          width={120}
          height={140}
          src={product.imgUrl}
          alt={product.name}
        />
      </td>
      <td>{product.name}</td>
      <td className="text-center">${product.statickPrice}</td>
      <td className="text-center">
        <CountButton
          count={product.quantity}
          increment={countIncrement}
          decrement={countDecrement}
        />
      </td>
      <td className="text-center">${product.price}</td>
    </tr>
  );
};
