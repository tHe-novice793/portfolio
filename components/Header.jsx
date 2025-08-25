import { assets } from "@/assets/assets";
import Image from "next/image";
import React from "react";

const Header = () => {
  return (
    <div className="w-full h-screen flex items-center justify-center px-4">
      <div className="text-center max-w-3xl w-full flex flex-col items-center gap-6">
        {/* Profile Image */}
        <Image
          src={assets.profile_img}
          alt="Profile picture of Ankit Bhoi"
          className="rounded-full w-32 mx-auto"
        />

        {/* Greeting */}
        <h3 className="flex items-center justify-center gap-2 text-xl md:text-2xl font-ovo">
          Hi! I'm Ankit Bhoi
          <Image src={assets.hand_icon} alt="Waving hand" className="w-6" />
        </h3>

        {/* Main Heading */}
        <h1 className="text-3xl sm:text-6xl md:text-7xl lg:text-[66px] font-ovo">
          Aspiring Software Engineer
        </h1>

        {/* Description */}
        <p className="max-w-xl text-center font-ovo text-gray-700">
          I'm an aspiring software engineer from Odisha, India with a strong interest
          in web development and a focus on learning and growing through real-world projects.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-4">
          <a
            href="#contact"
            className="px-10 py-3 rounded-full border border-white bg-black text-white flex items-center gap-2"
          >
            Contact me
            <Image src={assets.right_arrow_white} alt="Right arrow" className="w-4" />
          </a>
          <a
            href="/sample-resume.pdf"
            download
            className="px-10 py-3 border rounded-full border-gray-500 flex items-center gap-2"
          >
            My resume
            <Image src={assets.download_icon} alt="Download icon" className="w-4" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default Header;
