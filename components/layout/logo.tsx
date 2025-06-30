import Image from "next/image";
import logoIcon from "@/public/logo.svg";

const Logo = () => {
  return (
      <div className="flex flex-col gap-1 leading-3">
        <div className="font-bold">Abdessamad El Allali</div>
        <div className="text-sm text-blue-100">open to work</div>
      </div>
  );
};

export default Logo;
