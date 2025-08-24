import React from "react";
import { Container } from "@/components";
import { Filters } from "@/components/filter/filters";
import ProductGrid from "@/components/product-grid";
import { filterProducts, GetSearchParams } from "@/lib/filter-products";

export default async function ShopPage({searchParams}: {searchParams: GetSearchParams}) {
  const products = await filterProducts(searchParams);
  return (
    <Container>
      <div className="flex items-start gap-10">
        <Filters className="flex flex-col gap-4 w-[300px]" />
        <ProductGrid items={products}/>
      </div>
    </Container>
  );
}
