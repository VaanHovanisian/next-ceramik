import React from "react";
import { cn } from "@/lib/utils";

interface Props {
  className?: string;
}

export const Footer: React.FC<Props> = (props) => {
  const { className } = props;
  return (
    <footer className={cn("bg-[#3A3845] text-gray-300 mt-20 py-12", className)}>
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-2 mb-4"></div>
          <p className="text-sm mb-4">
            Lorem ipsum dolor sit amet consectetur adipiscing elit aliquam
            mauris sed ma
          </p>
          <button className="border border-gray-300 text-sm px-4 py-2 hover:bg-gray-800 transition">
            GET STARTED →
          </button>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">ABOUT US</h4>
          <ul className="space-y-2 text-sm">
            <li>Mission</li>
            <li>Our team</li>
            <li>Awards</li>
            <li>Testimonials</li>
            <li>Privacy policy</li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">SERVICES</h4>
          <ul className="space-y-2 text-sm">
            <li>Web design</li>
            <li>Web development</li>
            <li>Mobile design</li>
            <li>UI/UX design</li>
            <li>Branding design</li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">PORTFOLIO</h4>
          <ul className="space-y-2 text-sm">
            <li>Corporate websites</li>
            <li>E-commerce</li>
            <li>Mobile apps</li>
            <li>Landing pages</li>
            <li>UI/UX projects</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm">
        <p>
          Copyright © 2023 Moon | All Rights Reserved |
          <span className="text-gray-400 hover:underline ml-1 cursor-pointer">
            Terms and Conditions
          </span>
          |
          <span className="text-gray-400 hover:underline ml-1 cursor-pointer">
            Privacy Policy
          </span>
        </p>
      </div>
    </footer>
  );
};
