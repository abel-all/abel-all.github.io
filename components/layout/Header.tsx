"use client";
import Image from "next/image";
import arrow from "@/public/arrow-up-right.svg";
import download from "@/public/download.svg";
import { useEffect, useState } from "react";
import Logo from "./logo";

const navLink = [
  { link: "#", nav: "About" },
  { link: "#", nav: "Projects" },
  { link: "#", nav: "Skills" },
  { link: "#", nav: "Certifications" },
  { link: "#", nav: "Education" },
];

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isClicked, setIsClicked] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 60 && window.innerWidth > 768) setIsScrolled(true);
      else setIsScrolled(false);
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return (
    <>
      <div
        className={`md:hidden fixed h-full z-20 top-0 left-0 duration-500 bg-background overflow-x-hidden flex flex-col justify-between ${
          isClicked ? "w-full" : "w-0"
        }`}
      >
        <div
          onClick={() => setIsClicked(false)}
          className="text-6xl cursor-pointer absolute right-4"
        >
          &times;
        </div>
        <div className="flex flex-col gap-10">
          <div className="p-2 border border-transparent border-b-[#343434]">
            <Logo />
          </div>
          <ul className="px-5 py-4">
            {navLink.map(({ link, nav }) => (
              <li
                key={nav}
                className={`cursor-pointer duration-300 px-2 py-4 font-medium hover:bg-[#343434] rounded-r-full`}
              >
                <a href={link}>{nav}</a>
              </li>
            ))}
          </ul>
        </div>
        <div className="px-5 py-4 border border-transparent border-t-[#343434] ">
          <div className="cursor-pointer duration-300 py-2 font-medium flex justify-center gap-1 bg-blue-200 rounded-full">
            <Image
              src={download}
              width={18}
              height={18}
              alt="download resume"
            />
            <div>Resume</div>
          </div>
        </div>
      </div>
      <header
        className={`fixed z-10 left-1/2 transform -translate-x-1/2 w-full flex items-center max-md:justify-between gap-16 max-lg:gap-12 p-2 bg-background transition-all duration-500 ease-in-out ${
          isScrolled
            ? "top-6 rounded-full max-w-fit border border-[#343434]"
            : "top-0 rounded-none max-w-full border border-[#343434]"
        }`}
      >
        {!isScrolled && <Logo />}
        <div
          onClick={() => setIsClicked(true)}
          className="md:hidden cursor-pointer flex flex-col items-end gap-2 group"
        >
          <div className="bg-foreground w-8 h-[0.125rem]"></div>
          <div className="bg-foreground w-4 group-hover:w-8 group-focus:w-8 h-[0.125rem] duration-300"></div>
          <div className="bg-foreground w-6 group-hover:w-8 group-focus:w-8 h-[0.125rem] duration-300"></div>
        </div>
        <ul className="flex max-md:hidden">
          {navLink.map(({ link, nav }) => (
            <li
              key={nav}
              className={`cursor-pointer duration-300 px-2 py-2 font-medium hover:bg-[#343434] ${
                isScrolled ? "rounded-full" : "rounded-md"
              }`}
            >
              <a href={link}>{nav}</a>
            </li>
          ))}
          <li
            className={`cursor-pointer duration-300 py-2 font-medium flex gap-1 ${
              isScrolled
                ? "bg-blue-200 px-6 rounded-full"
                : "hover:bg-blue-200 px-2 rounded-md"
            }
          `}
          >
            {isScrolled ? (
              <>
                <Image
                  src={download}
                  width={18}
                  height={18}
                  alt="download resume"
                />
                <div>Resume</div>
              </>
            ) : (
              <>
                <div>Resume</div>
                <Image
                  src={arrow}
                  width={18}
                  height={18}
                  alt="fullstack developer"
                />
              </>
            )}
          </li>
        </ul>
      </header>
    </>
  );
};

export default Header;
