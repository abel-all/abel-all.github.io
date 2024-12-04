import Image from "next/image";
import profileImage from "@/public/profile1.svg";

const HeroSection = () => {
  return (
    <div className="hero-section-container flex flex-col items-center justify-center relative">
      <Image
        className="max-sm:w-[20.08875rem] max-md:w-[26.785rem]"
        src={profileImage}
        alt="profile image"
      />
      <div className="text-container absolute bottom-[-8.625rem] max-md:bottom-[-12.25rem] max-sm:bottom-[-10.3125rem] flex flex-col items-center">
        <div className="name-text font-bold text-[4.5rem] tracking-[-0.22rem] leading-[5.25rem] max-md:text-[4rem] max-md:tracking-[-0.15625rem] max-md:leading-[4.5rem] max-sm:text-[3rem] max-sm:tracking-[-0.125rem] max-sm:leading-[3.25rem] text-center text-blue-100">
          Software developer
          <br />
          <span className="flex max-md:flex-col items-center justify-center max-md:gap-4 gap-6 text-foreground">
            specializing in
            <video
              className="h-16 rounded-full"
              src="/skillsvideo.mp4"
              autoPlay
              loop
              muted
            ></video>
          </span>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
