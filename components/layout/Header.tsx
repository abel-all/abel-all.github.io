"use client";
import Image from "next/image";
import arrow from "@/public/arrow-up-right.svg";
import download from "@/public/download.svg";
import { Fragment, useEffect, useState } from "react";
import Logo from "./logo";
import CustomButton from "../CustomButton";

const navLink = [
  { link: "#", nav: "About" },
  { link: "#teckStack", nav: "Skills" },
  { link: "#projects", nav: "Projects" },
  { link: "#certifications", nav: "Certifications" },
  { link: "#education", nav: "Education" },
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
          className="text-5xl cursor-pointer absolute right-5 transition-all duration-200 border border-transparent hover:border-borderColor px-3 rounded-full hover:px-4 hover:-mx-1"
        >
          &times;
        </div>
        <div className="flex flex-col gap-10">
          <div className="p-2 border border-transparent border-b-borderColor">
            <Logo />
          </div>
          <ul className="flex flex-col gap-4 px-5 py-4">
            {navLink.map(({ link, nav }) => (
              <Fragment key={nav}>
                <li
                  className={`cursor-pointer transition-all duration-200 border border-transparent hover:border-borderColor px-2 py-2 font-bold rounded-xl hover:px-3 hover:py-3 hover:-mx-1 hover:-my-1`}
                >
                  <a href={link}>{nav}</a>
                </li>
                <span className="h-[1px] w-full bg-borderColor"></span>
              </Fragment>
            ))}
          </ul>
        </div>
        <div className="px-5 py-4 border border-transparent border-t-borderColor">
          <CustomButton classeNames="w-full hover:bg-blue-100 text-foreground hover:text-black" title="Resume ⬇"/>
        </div>
      </div>
      <header
        className={`fixed z-10 left-1/2 transform -translate-x-1/2 w-full flex items-center max-md:justify-between gap-16 max-lg:gap-12 p-2 bg-background transition-all duration-500 ease-in-out ${
          isScrolled
            ? "top-6 rounded-full max-w-fit border border-borderColor"
            : "top-0 rounded-none max-w-full border border-borderColor"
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
              className={`rounded-full cursor-pointer transition-all duration-200 px-2 py-2 
              font-medium hover:bg-blue-100 hover:px-3 hover:py-3 hover:-mx-1 hover:-my-1 hover:text-black`}
            >
              <a href={link}>{nav}</a>
            </li>
          ))}
        </ul>
      </header>
    </>
  );
};

export default Header;
