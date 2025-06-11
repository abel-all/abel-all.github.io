import React from "react";

interface CustomButtonProps {
  classeNames?: string;
  title: string;
}

const CustomButton = ({ classeNames = "font-bold", title }: CustomButtonProps) => {
  return (
    <button
      className={`${classeNames} max-sm:scale-90 text-[18px] px-[1.75rem] py-[0.75rem] border-2 rounded-full hover:px-[2rem] hover:py-[0.85rem] hover:-mx-[0.25rem] hover:-my-[0.1rem] transition-all duration-200`}
    >
      {title}
    </button>
  );
};

export default CustomButton;
