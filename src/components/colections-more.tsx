import React from "react";
import { cn } from "@/lib/utils";
import { Footer } from "./footer";

interface Props {
  className?: string;
}

export const ColectionsMore: React.FC<Props> = (props) => {
  const { className } = props;
  return (
    <section className={cn("bg-white text-center py-12 ", className)}>
      <p className="text-sm text-gray-500 mb-2">Sign up for emails</p>
      <h2 className="text-2xl sm:text-3xl font-semibold tracking-wide text-gray-800 uppercase mb-6">
        FOR NEWS, COLLECTIONS & MORE
      </h2>
      <div className="max-w-md mx-auto">
        <input
          type="email"
          placeholder="Enter your email address"
          className="w-full border-b border-gray-400 px-4 py-3 text-center focus:outline-none mb-6"
        />
        <button className="border border-gray-600 px-6 py-2 text-sm uppercase tracking-wide hover:bg-gray-100 transition">
          Sign up
        </button>
      </div>
    </section>
  );
};
