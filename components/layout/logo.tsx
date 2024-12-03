import Image from "next/image";
import logoIcon from "@/public/logo.svg";

const Logo = () => {
  return (
    <div className="flex items-center gap-2">
      <Image src={logoIcon} width={35} height={35} alt="abdessamad el allali" />
      <div className="flex flex-col leading-3">
        <div className="font-bold">Abdessamad El Allali</div>
        <div className="text-sm text-blue-100">open to work</div>
      </div>
    </div>
  );
};

export default Logo;
