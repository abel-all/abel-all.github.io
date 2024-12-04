import HeroSection from "@/components/layout/HeroSection";
import Image from "next/image";
import circle from "@/public/circle.svg";

export default function Home() {
  return (
    <div className="container mx-auto flex flex-col gap-28 mt-28 h-[4000px]">
      <HeroSection />
      <div className="skills-container mt-40">
        <div className="skills-row-container flex flex-col gap-3">
          <div className="first-row flex gap-3">
            <a
              href="#"
              className="h-24 w-24 bg-blue-100 flex justify-center items-center"
            >
              <Image width={45} src={circle} alt="cirlce image" />
            </a>
            <a
              href="#"
              className="h-24 w-24 bg-blue-100 flex justify-center items-center"
            >
              <Image width={45} src={circle} alt="cirlce image" />
            </a>
            <a
              href="#"
              className="h-24 w-24 bg-blue-100 flex justify-center items-center"
            >
              <Image width={45} src={circle} alt="cirlce image" />
            </a>
            <a
              href="#"
              className="h-24 w-24 bg-blue-100 flex justify-center items-center"
            >
              <Image width={45} src={circle} alt="cirlce image" />
            </a>
            <a
              href="#"
              className="h-24 w-24 bg-blue-100 flex justify-center items-center"
            >
              <Image width={45} src={circle} alt="cirlce image" />
            </a>
            <a
              href="#"
              className="h-24 w-24 bg-blue-100 flex justify-center items-center"
            >
              <Image width={45} src={circle} alt="cirlce image" />
            </a>
          </div>
          <div className="second-row"></div>
          <div className="therd-row"></div>
        </div>
      </div>
    </div>
  );
}
