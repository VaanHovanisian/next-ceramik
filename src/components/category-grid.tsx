import Image from "next/image";

const categories = [
  { src: "/tableware.svg", label: "TABLEWARE" },
  { src: "/homedecor.svg", label: "HOME DECOR" },
  { src: "/holiday.svg", label: "HOLIDAY" },
  { src: "/collection.svg", label: "COLLECTION" },
];

export default function CategoryGrid() {
  return (
    <div className="flex flex-wrap justify-center gap-5 py-10 text-center">
      {categories.map((cat, idx) => (
        <div key={idx}>
          <Image
            src={cat.src}
            alt={cat.label}
            width={254}
            height={255}
            className="w-full h-auto object-cover "
          />
          <p className="mt-2 font-semibold">{cat.label}</p>
        </div>
      ))}
    </div>
  );
}
