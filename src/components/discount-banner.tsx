import { cn } from "@/lib/utils";
import Image from "next/image";

interface Props {
  className?: string;
  imgUrl: string;
  title: string;
  text: string;
  buttonText?: string;
}

export const DiscountBanner: React.FC<Props> = (props) => {
  const { className, imgUrl, title, text, buttonText } = props;
  return (
    <div
      className={cn(
        "flex flex-col md:flex-row items-center justify-center",
        className
      )}
    >
      <div className="flex flex-col justify-center items-center text-center p-8 bg-[#f7f6f5] space-y-4 w-[555px] h-[348px]">
        <h2 className="text-xl font-semibold tracking-widest">{title}</h2>
        <p className="text-gray-600 text-sm max-w-md">{text}</p>
        {buttonText && (
          <button className="uppercase text-sm font-bold underline hover:text-blue-600">
            {buttonText}
          </button>
        )}
      </div>

      <div className="  flex items-center justify-center w-[555px] h-[348px]">
        <Image src={imgUrl} alt="Christmas Plates" width={555} height={348} />
      </div>
    </div>
  );
};
