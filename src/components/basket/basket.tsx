/* eslint-disable @next/next/no-img-element */
"use client";
import React from "react";
import { cn } from "@/lib/utils";
import { Title } from "../title";
import { Trash, X } from "lucide-react";
import { BasketTotails } from "./basket-totails";
import { useBasket } from "@/hooks/basket";
import { BasketCard } from "./basket-card";

interface Props {
  className?: string;
}

export const Basket: React.FC<Props> = (props) => {
  const { className } = props;
  const { items, totalAmount, removeProduct, updateProduct } = useBasket();

  return (
    <div className={cn("", className)}>
      <Title size="m">{items.length} item</Title>
      <table className="w-full">
        <thead>
          <tr>
            <th>
              <button className="cursor-pointer">
                <Trash />
              </button>
            </th>
            <th>Photo</th>
            <th>Product</th>
            <th>Price</th>
            <th>Quanlity</th>
            <th>Subtotal</th>
          </tr>
        </thead>
        <tbody>
          {items.map((el) => (
            <BasketCard
              key={el.id}
              product={el}
              remove={async () => await removeProduct(el.id)}
              countIncrement={async () =>
                await updateProduct(el.id, el.quantity + 1)
              }
              countDecrement={async () =>
                await updateProduct(el.id, el.quantity - 1)
              }
            />
          ))}
        </tbody>
      </table>
      <BasketTotails totalAmount={totalAmount} />
    </div>
  );
};
