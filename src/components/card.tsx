"use client";
/* eslint-disable @next/next/no-img-element */
import React from "react";
import { cn } from "@/lib/utils";
import { useBasket } from "@/hooks/basket";
import { Product } from "@prisma/client";
import { Button } from "./ui";
interface Props {
  className?: string;
  product: Product;
}

export const Card: React.FC<Props> = (props) => {
  const { className, product } = props;
  const [loading, setLoading] = React.useState(false);
  const { addProduct } = useBasket();

  const onSubmit = async () => {
    setLoading(true);
    await addProduct({
      productId: product.id,
      colorId: product.colorId,
      categoryId: product.categoryId,
    });
    setLoading(false);
  };


  
  return (
    <div
      className={cn(" p-3 flex flex-col items-center text-center", className)}
    >
      <img
        src={product.imgUrl}
        alt={product.name}
        width={289}
        height={449}
        className=" object-contain"
      />
      <h3 className="font-semibold text-sm">{product.name}</h3>
      <p className="text-sm font-bold mt-1">{product.price}</p>
      <p className="text-xs text-gray-500 mt-1">{product.description}</p>
      <Button
        disabled={loading}
        onClick={onSubmit}
        className="mt-4 px-20 py-2 border border-black text-sm uppercase hover:bg-black hover:text-white transition"
      >
        Add to Cart
      </Button>
    </div>
  );
};
