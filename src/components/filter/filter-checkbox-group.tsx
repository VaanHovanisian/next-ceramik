"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import { FilterCheckbox } from "./filter-checkbox";
import { cn } from "@/lib/utils";
import { Title } from "../title";

interface Props {
  className?: string;
  classNameList?: string;
  title: string;
  items: any[];
  limit?: number;
  selected: Set<string>;
  setSelected: (value: string) => void;
}

export const FilterCheckboxGroup: React.FC<Props> = (props) => {
  const { className, title, items, selected, setSelected, classNameList } = props;

  return (
    <div className={cn("", className)}>
      <Title mb-3 size={"s"}>
        {title}{" "}
      </Title>

      <ul className={classNameList}>
        {items.map((item, index) => (
          <li key={index}>
            <FilterCheckbox
              text={item.name}
              value={item.id}
              onCheckedChange={() => setSelected(item.id.toString())}
              cheacked={selected?.has(item.id.toString())}
              style={!!classNameList}
            />
          </li>
        ))}
      </ul>
    </div>
  );
};
