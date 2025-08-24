import React from "react";
import { cn } from "@/lib/utils";
import Image from "next/image";

const products = [
  {
    name: "Porcelain Dinner Plate",
    price: "$49.00",
    image: "/c4335f5f330dbeec64ad59bf6a0b4fd4.svg",
    description:
      "Lorem ipsum dolor sit amet conse bolli tetur adipiscing elit tortor eu.",
  },
  {
    name: "Ophelia Matte Natural  Vase",
    price: "$49.00",
    image: "/valo-matte-white-vase.svg",
    description: "Lorem ipsum dolor sit amet conse bolli tetur.",
  },
  {
    name: "Porcelain Dinner Plate",
    price: "$49.00",
    image: "/julo-blue-salad-plate.svg",
    description:
      "Lorem ipsum dolor sit amet conse bolli tetur adipiscing elit tortor eu.",
  },
  {
    name: "Luana Bowl",
    price: "$49.00",
    image: "/mercer-black-rim-bowl.svg",
    description: "Lorem ipsum dolor sit amet conse.",
  },
];

interface Props {
  className?: string;
}

export const ProductGrid2: React.FC<Props> = (props) => {
  const { className } = props;
  return (
    <div
      className={cn(
        "grid grid-cols sm:grid-cols-2 lg:grid-cols-4 p-6",
        className
      )}
    >
      {products.map((product, index) => (
        <div
          key={index}
          className=" p-3 flex flex-col items-center text-center"
        >
          <Image
            src={product.image}
            alt={product.name}
            width={289}
            height={449}
            className=" object-contain"
          />
          <h3 className="font-semibold text-sm">{product.name}</h3>
          <p className="text-sm font-bold mt-1">{product.price}</p>
          <p className="text-xs text-gray-500 mt-1">{product.description}</p>
          <button className="mt-4 px-20 py-2 border border-black text-sm uppercase hover:bg-black hover:text-white transition">
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
};
