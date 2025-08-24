"use client";
import React from "react";
import { cn } from "@/lib/utils";
import { Input } from "./ui";
import { useBasket } from "@/hooks/basket";

interface Props {
  className?: string;
}

const SHIPPING = 15;

export const Order: React.FC<Props> = (props) => {
  const { className } = props;
  const { items, totalAmount } = useBasket();
  const total = SHIPPING + totalAmount;
  const [paymentMethod, setPaymentMethod] = React.useState("card");
  return (
    <div className={cn("", className)}>
      <h2 className="text-2xl font-bold mb-6">Your Order</h2>
      <div className="border-b pb-4 mb-4 space-y-2">
        {items.map((el) => (
          <div key={el.id} className="flex justify-between">
            <span>{el.name}</span>
            <span>${el.price}</span>
          </div>
        ))}
      </div>

      <div className="flex justify-between font-medium mb-2">
        <span>Subtotal</span>
        <span>${totalAmount}</span>
      </div>
      <div className="flex justify-between mb-2">
        <span>Shipping</span>
        <span>${SHIPPING.toFixed(2)}</span>
      </div>
      <div className="flex justify-between text-lg font-bold mb-6">
        <span>Total</span>
        <span>${total}</span>
      </div>

      <div className="bg-[#3A3845] text-white p-6 rounded-2xl space-y-5 shadow-md">
        <h3 className="text-lg font-semibold">Payment</h3>

        <label className="flex items-center gap-2 cursor-pointer">
          <Input
            type="radio"
            name="payment"
            value="card"
            checked={paymentMethod === "card"}
            onChange={(e) => setPaymentMethod(e.target.value)}
          />
          Credit card
        </label>

        {paymentMethod === "card" && (
          <div className="space-y-3">
            <Input
              type="text"
              placeholder="Card number"
              className="w-full p-3 rounded text-black"
            />
            <Input
              type="text"
              placeholder="Name on card"
              className="w-full p-3 rounded text-black"
            />
            <div className="flex gap-3">
              <Input
                type="text"
                placeholder="MM/YY"
                className="w-1/2 p-3 rounded text-black"
              />
              <Input
                type="text"
                placeholder="CVC"
                className="w-1/2 p-3 rounded text-black"
              />
            </div>
          </div>
        )}
        <label className="flex items-center gap-2 cursor-pointer">
          <Input
            type="radio"
            name="payment"
            value="paypal"
            checked={paymentMethod === "paypal"}
            onChange={(e) => setPaymentMethod(e.target.value)}
          />
          PayPal
        </label>

        <button className="w-full bg-[#3A3845] transition py-3  font-semibold border-2 border-white mt-4">
          PLACE ORDER
        </button>
      </div>
    </div>
  );
};
