import React from "react";
import { cn } from "@/lib/utils";
import Image from "next/image";

interface Props {
  className?: string;
}

export const OurBlog: React.FC<Props> = (props) => {
  const { className } = props;
  return (
    <div
      className={cn(
        "flex flex-col md:flex-row items-center justify-center",
        className
      )}
    >
      <div className="flex flex-col justify-center items-center text-center p-8 bg-[#f7f6f5] space-y-4 w-[555px] h-[348px]">
        <h2 className="text-xl font-semibold tracking-widest">
          THE SECRET TO A <br /> KITCHEN ROOM
        </h2>
        <p className="text-gray-600 text-sm max-w-md">
          Lorem ipsum dolor sit amet consectetur adipiscing <br /> eli mattis sit
          phasellus mollis sit aliquam sit nullam <br /> neque ultrices.
        </p>
        <button className="uppercase text-sm font-bold underline hover:text-blue-600">
          Read more
        </button>
      </div>

      <div className="  flex items-center justify-center  ">
        <Image
          src="/ourblog.svg"
          alt="Our Bloga"
          width={505}
          height={300}
        />
      </div>
    </div>
  );
};
