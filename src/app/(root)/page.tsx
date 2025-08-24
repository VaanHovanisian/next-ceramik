import { DiscountBanner, Hero } from "@/components";
import { Arrivals } from "@/components/arrivals";
import CategoryGrid from "@/components/category-grid";
import { ColectionsMore } from "@/components/colections-more";
import { prisma } from "@/prisma/prisma-client";
export default async function Home() {
  const products = await prisma.product.findMany();
  return (
    <>
      <Hero bgUrl="/hero.svg">content</Hero>
      <CategoryGrid />
      <DiscountBanner
        imgUrl={"/Image.jpg"}
        title={"Up to 40% off our Christmas collection"}
        text={
          "Lorem ipsum dolor sit amet consectetur adipiscing eli mattis sit phasellus mollis sit aliquam sit nullam neque ultrices."
        }
      />
      {/* <ProductGrid /> */}
      <Arrivals items={products}/>
      <ColectionsMore/>
    </>
  );
}
