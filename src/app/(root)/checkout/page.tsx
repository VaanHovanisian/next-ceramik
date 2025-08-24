"use client";

import { Container, FormCheckout, Order } from "@/components";

export default function CheckoutPage() {
  return (
    <>
      <Container className="flex items-start">
        <FormCheckout />
        <Order />
      </Container>
    </>
  );
}
