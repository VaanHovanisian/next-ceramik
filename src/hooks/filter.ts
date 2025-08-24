import React from "react";
import { useSet } from "react-use";
import { useSearchParams } from "next/navigation";

export interface Filter {
  selectedCategories: Set<string>;
  selectedPrices: Set<string>;
  selectedColors: Set<string>;
  sort: string;
}

interface ReturnProps extends Filter {
  setSelectedCategories: (value: string) => void;
  setSelectedPrices: (value: string) => void;
  setSelectedColors: (value: string) => void;
  setSort: (value: string) => void;
}

export const useFilter = (): ReturnProps => {
  const searchParams = useSearchParams();

  const query = Object.fromEntries(Array.from(searchParams));


  const [selectedCategories, { toggle: setSelectedCategories }] = useSet(
    new Set<string>(searchParams.get("categories")?.split(",") || [])
  );
  const [selectedPrices, { toggle: setSelectedPrices }] = useSet(
    new Set<string>(searchParams.get("prices")?.split(",") || [])
  );
  const [selectedColors, { toggle: setSelectedColors }] = useSet(
    new Set<string>(searchParams.get("colors")?.split(",") || [])
  );
  const [sort, setSort] = React.useState<string>(query.sort || "popular");

  return {
    setSelectedCategories,
    setSelectedPrices,
    setSelectedColors,
    setSort,
    selectedCategories,
    selectedPrices,
    selectedColors,
    sort,
  };
};
