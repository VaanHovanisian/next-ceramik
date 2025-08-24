"use client";
import React from "react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { CircleUser, Heart, Search, ShoppingCart } from "lucide-react";
import { useBasket } from "@/hooks/basket";

interface Props {
  className?: string;
  isColumn?: boolean;
}

export const Nav: React.FC<Props> = (props) => {
  const { className, isColumn } = props;

  const { items } = useBasket();

  return (
    <nav
      className={cn(
        "flex flex-1 justify-around items-center",
        { "flex-col": isColumn },
        className
      )}
    >
      <ul
        className={cn(
          "flex items-center justify-center gap-[30px] xl:gap-[70px] py5",
          { "flex-col": isColumn },
          className
        )}
      >
        <li>
          <Link href="/">Home</Link>
        </li>
        <li>
          <Link href="/shop">Shop</Link>
        </li>
        <li>
          <Link href="/about">About</Link>
        </li>
        <li>
          <Link href="/contact">Contact</Link>
        </li>
      </ul>
      <div className="flex items-center justify-end gap-7">
        <Search />
        <Link href="/login">
          <CircleUser />
        </Link>
        <Link href="/wishlist">
          <Heart />
        </Link>
        <Link className="relative" href="/basket">
          <ShoppingCart />
          <span className="absolute bottom-[-15px] right-[-15px] bg-black text-white rounded-full w-5 h-5 flex items-center justify-center">
            {items.length}
          </span>
        </Link>
      </div>
    </nav>
  );
};
