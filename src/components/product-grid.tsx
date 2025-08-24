import { Card } from "./card";
import { Product } from "@prisma/client";

const products = [
  {
    name: "SMALL ECRU CERAMIC COMPOTE",
    price: "$49.00",
    image: "/mercer-grey-bowl.svg",
    description:
      "Lorem ipsum dolor sit amet conse bolli tetur adipiscing elit.",
  },
  {
    name: 'WARRICK WHITE VASE 14"',
    price: "$49.00",
    image: "/holden-vase.svg",
    description:
      "Lorem ipsum dolor sit amet conse bolli tetur adipiscing elit tortor eu.",
  },
  {
    name: "PORCELAIN DINNER PLATE",
    price: "$49.00",
    image: "/e327c66bdd7299132da8f4531c54cda7.svg",
    description: "Lorem ipsum dolor sit amet conse bolli tetur.",
  },
  {
    name: 'WARRICK WHITE VASE 20"',
    price: "$49.00",
    image: "/WarrickVase20inWhiteAVSSS22.svg",
    description:
      "Lorem ipsum dolor sit amet conse bolli tetur adipiscing elit tortor eu.",
  },
  {
    name: "ROUNDED DUAL HANDLED VASE",
    price: "$49.00",
    image: "/OpheliaVase17inWhiteAVSSS22.svg",
    description:
      "Lorem ipsum dolor sit amet conse bolli tetur adipiscing elit tortor eu.",
  },
  {
    name: "MARIN WHITE DINNER PLATE",
    price: "$49.00",
    image: "/marin-blue-salad-plate.svg",
    description: "Lorem ipsum dolor sit amet conse.",
  },
  {
    name: "TALL CREAM CERAMIC VASE",
    price: "$49.00",
    image: "/alura-cream-tall-vase.svg",
    description:
      "Lorem ipsum dolor sit amet conse bolli tetur adipiscing elit.",
  },
  {
    name: "LUANA BOWL",
    price: "$49.00",
    image: "/mercer-low-bowl.svg",
    description: "Lorem ipsum dolor sit amet conse bolli tetur.",
  },
];

export default function ProductGrid({
  items,
  limit,
}: {
  items: Product[];
  limit?: number;
}) {
  if (limit) {
    return (
      <div className="grid grid-cols sm:grid-cols-2 lg:grid-cols-4 p-6">
        {items.slice(0, limit).map((product) => (
          <Card key={product.id} product={product} />
        ))}
      </div>
    );
  }
  return (
    <div className="grid grid-cols sm:grid-cols-2 lg:grid-cols-4 p-6">
      {items.map((product) => (
        <Card key={product.id} product={product} />
      ))}
    </div>
  );
}
