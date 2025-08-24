import React from "react";
import { cn } from "@/lib/utils";
import { Title } from "../title";
import { Button } from "../ui";
import Link from "next/link";

interface Props {
  className?: string;
  totalAmount: number;
}

export const BasketTotails: React.FC<Props> = (props) => {
  const { className, totalAmount } = props;
  return (
    <div className={cn("", className)}>
      <Title size="s">Card totails</Title>
      <div>
        <span>Cart totals</span>
        <span>${totalAmount}</span>
      </div>
      <Link
        className="px-3 py-2 border-2 border-black block w-fit hover:bg-primary hover:text-white transition"
        href={"/checkout"}
      >
        Proceed to checkout
      </Link>
    </div>
  );
};
