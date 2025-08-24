import React from "react";
import { StoryGrid } from "./story-grid";
import { cn } from "@/lib/utils";
import { OurBlog } from "./our-blog";
import ProductGrid from "./product-grid";
import { Product } from "@prisma/client";

interface Props {
  className?: string;
  items?: Product[]
}

export const Arrivals: React.FC<Props> = (props) => {
  const { className, items } = props;
  return (
    <main className={cn("space-y-12 px4", className)}>
      <StoryGrid />
      <section className="text-center">
        <h2 className="text-xl md:text-2xl font-semibold uppercase tracking-wide mb-8">
          Discover New Arrivals
        </h2>
       <ProductGrid items={items || []} limit={4}/>
       <OurBlog/>
      </section>
    </main>
  );
};
