import qs from "qs";
import React from "react";
import { Filter } from "./filter";
import { useRouter } from "next/navigation";

export const useQueryFilter = (filter: Filter) => {
  const router = useRouter();
  React.useEffect(() => {
    const query = qs.stringify(
      {
        categories: Array.from(filter.selectedCategories),
        prices: Array.from(filter.selectedPrices),
        colors: Array.from(filter.selectedColors),
        sort: filter.sort,
      },
      { arrayFormat: "comma", encode: false }
    );
    router.push(`?${query}`);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    filter.selectedCategories,
    filter.selectedPrices,
    filter.selectedColors,
    filter.sort,
  ]);
};
