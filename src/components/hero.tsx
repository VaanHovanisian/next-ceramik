import React from "react";
import { cn } from "@/lib/utils";
import { Container } from "./container";

interface Props {
  className?: string;
  bgUrl: string;
  children: React.ReactNode;
}

export const Hero: React.FC<Props> = (props) => {
  const { className, bgUrl, children } = props;
  return (
    <section
      style={{ backgroundImage: `url(${bgUrl})` }}
      className={cn(
        "bg-center bg-no-repeat bg-cover min-h-[640px] flex justify-start",
        className
      )}
    >
      <Container className="min-h-full w-full">
        <div className="h-full max-w-[420px] text-center flex items-center justify-center bg-[#826f66]">
          <div className="max-w-[275px] w-full flex flex-col items-center">
            {children}
          </div>
        </div>
      </Container>
    </section>
  );
};
