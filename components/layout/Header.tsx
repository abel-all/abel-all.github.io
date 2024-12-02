import Image from "next/image";
import logo from "@/public/logo.svg";

const navLink = [
  { link = "#", nav = "About" },
  { link = "#", nav = "About" },
  { link = "#", nav = "About" },
  { link = "#", nav = "About" },
];

const Header = () => {
  return (
    <>
      <div>
        <Image src={logo} width={35} height={35} alt="abdessamad el allali" />
        <div>
          Abdessamad
          <br />
          El Allali
        </div>
      </div>
      <ul>
        <li></li>
        <li></li>
        <li></li>
        <li></li>
      </ul>
    </>
  );
};

export default Header;
