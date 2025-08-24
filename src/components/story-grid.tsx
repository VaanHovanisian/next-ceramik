import React from "react";
import { cn } from "@/lib/utils";
import Image from "next/image";

interface Props {
  className?: string;
}

export const StoryGrid: React.FC<Props> = (props) => {
  const { className } = props;
  return (
    <div
      className={cn("flex flex-col justify-center items-center md:flex-row gap-4",className)}>
      <div className="flex flex-col gap-4">
        <div className="bg-gray-50 p-6 text-center h-full flex flex-col justify-center">
          <h2 className="text-xl font-semibold uppercase leading-tight">
            Made in Viet Nam <br /> Since 1450
          </h2>
          <p className="text-sm text-gray-600 mt-2">
            Lorem ipsum dolor sit amet consectetur adipiscing eli mattis sit
            phasellus mollis sit aliquam sit nullam neque ultrices.
          </p>
          <button className="mt-4 text-sm font-bold underline hover:text-blue-600">
            Learn More
          </button>
        </div>
        <Image
          src="/florenceleyret2.svg" 
          alt="Vietnam Detail"
          width={600}
          height={300}
          className="object-cover w-full h-full"
        />
      </div>

      <div className="flex flex-col gap-4">
        <Image
          src="/florenceleyret.svg" 
          alt="Pottery Hands"
          width={600}
          height={300}
          className="object-cover w-full h-full"
        />
        <div className="bg-gray-50 p-6 text-center h-full flex flex-col justify-center">
          <h2 className="text-xl font-semibold uppercase">Our History</h2>
          <p className="text-sm text-gray-600 mt-2">
            Lorem ipsum dolor sit amet consectetur adipiscing eli mattis sit
            phasellus mollis sit aliquam sit
          </p>
          <button className="mt-4 text-sm font-bold underline hover:text-blue-600">
            Learn More
          </button>
        </div>
      </div>
      </div>
  );
};
