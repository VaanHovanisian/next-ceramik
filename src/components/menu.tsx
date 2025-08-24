import React from "react";
import { cn } from "@/lib/utils";
import { Sheet } from "./ui";
import { SheetContent, SheetTitle, SheetTrigger } from "./ui/sheet";
import { Nav } from "./nav";

interface Props {
  className?: string;
  children: React.ReactNode;
}

export const Menu: React.FC<Props> = (props) => {
  const { className, children } = props;
  return (
    <Sheet>
      <SheetTrigger className="md:hidden block">{children}</SheetTrigger>
      <SheetContent className={cn("", className)}>
        <SheetTitle />
        <Nav isColumn />
      </SheetContent>
    </Sheet>
  );
};
