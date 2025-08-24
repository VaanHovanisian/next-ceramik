"use client";
import React from "react";
import { FilterCheckboxGroup } from "./filter-checkbox-group";
import { cn } from "@/lib/utils";
import { useFilter } from "@/hooks/filter";
import { useQueryFilter } from "@/hooks/query-filter";

interface Props {
  className?: string;
  value?: string;
}

export const Filters: React.FC<Props> = (props) => {
  const { className } = props;
  const filter = useFilter();
  useQueryFilter(filter)

  return (
    <div className={cn("", className)}>
      <div className="flex flex-col mt-10 mb-10">
        <FilterCheckboxGroup
          title="Category"
          items={[
            {
              name: "Dinnerware",
              id: "1",
            },
            {
              name: "Ceramic",
              id: "2",
            },
            {
              name: "Furninture",
              id: "3",
            },
            {
              name: "Decor Art",
              id: "4",
            },
            {
              name: "Gift sets",
              id: "5",
            },
          ]}
          selected={filter.selectedCategories}
          setSelected={filter.setSelectedCategories}
        />
      </div>
      <hr className="my-1" />

      <div className="flex gap-2 items-center mb-10">
        <FilterCheckboxGroup
          title="Price Range"
          items={[
            {
              name: "$10 - $50",
              id: "1",
            },
            {
              name: "$50 - $100",
              id: "2",
            },
            {
              name: "$100 - $200",
              id: "3",
            },
            {
              name: "$200 - $300",
              id: "4",
            },
            {
              name: "$300 - $500",
              id: "5",
            },
          ]}
          selected={filter.selectedPrices}
          setSelected={filter.setSelectedPrices}
        />
      </div>

      <hr className="my-3" />

      <div className="flex flex-col gap-4 mb-10 ">
        <FilterCheckboxGroup
          title="Colors"
          classNameList="flex  gap-2 items-center"
          items={[
            {
              name: (
                <>
                  <span className="w-5 h-5 bg-[#c69b7b]"></span>
                </>
              ),
              id: "1",
            },
            {
              name: (
                <>
                  <span className="w-5 h-5 bg-[#ccd8ce]"></span>
                </>
              ),
              id: "2",
            },
            {
              name: (
                <>
                  <span className="w-5 h-5 bg-[#b4555d]"></span>
                </>
              ),
              id: "3",
            },
            {
              name: (
                <>
                  <span className="w-5 h-5 bg-[#9b92a1]"></span>
                </>
              ),
              id: "4",
            },
          ]}
          selected={filter.selectedColors}
          setSelected={filter.setSelectedColors}
        />
      </div>
    </div>
  );
};
