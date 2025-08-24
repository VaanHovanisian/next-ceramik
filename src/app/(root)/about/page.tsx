import { ColectionsMore } from "@/components/colections-more";
import Image from "next/image";

export default function AboutPage() {
  return (
    <section>
      <div className="flex flex-col gap-4 items-center mt-10">
        <h1 className="font-bold text-2xl">About Moon</h1>
        <p className="text-center">
          Moons handmade ceramic products have been around <br /> since 1650,
          lets explore our journey
        </p>
      </div>
      <div className="flex flex-wrap justify-center mt-10">
        <Image
          src="/Row.svg"
          alt="About"
          width={1000}
          height={500}
          className=""
        />
        <Image
          src="/Row (2).svg"
          alt="About"
          width={1000}
          height={500}
          className=""
        />
      </div>
      <div className="flex gap-4 items-center justify-center">
        <Image
          src="/image 124.svg"
          alt="About"
          width={500}
          height={500}
          className="mt-10"
        />
        <div className="flex flex-col gap-4 items-center bg-[#f7f6f5] w-[500px] h-[370px]">
          <h1 className="">How we works</h1>
          <p>
            Lorem ipsum dolor sit amet consectetur adipiscing eli mattis <br />{" "}
            sit phasellus mollis.
          </p>
        </div>
      </div>
      <h1 className="font-sans-serif text-2xl text-center mt-10">
        Meet Our Team
      </h1>
      <div className="flex flex-wrap justify-center mt-10 gap-6">
        <div>
          <Image
            src="/korea.svg"
            alt="About"
            width={255}
            height={382}
            className="mt-10"
          />
          <p>Bernie PATTERSON</p>
        </div>
        <div>
          <Image
            src="/image 116.svg"
            alt="About"
            width={255}
            height={382}
            className="mt-10"
          />
          <p>Ophelia Vase</p>
        </div>
        <div>
          <Image
            src="/image 114.svg"
            alt="About"
            width={255}
            height={382}
            className="mt-10"
          />
          <p>CorbiN HOSSAIN</p>
        </div>
        <div>
          <Image
            src="/image 118.svg"
            alt="About"
            width={255}
            height={382}
            className="mt-10"
          />
          <p>Seren Bowl</p>
        </div>
        <ColectionsMore/>
      </div>
    </section>
  );
}
