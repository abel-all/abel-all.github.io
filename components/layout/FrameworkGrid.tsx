import React from "react";
import Image from "next/image";

const FrameworkGrid = () => {
  const frameworks = [
    { name: "React", icon: "/icons/react.svg" },
    { name: "Vue", icon: "/icons/vue.svg" },
    { name: "Next.js", icon: "/icons/nextjs.svg" },
    { name: "Angular", icon: "/icons/angular.svg" },
    // Add more frameworks or tools with their respective icons
  ];

  return (
    <div className="bg-black text-white py-16">
      <div className="text-center mb-8">
        <h2 className="text-lg font-semibold">Powering your favorite frameworks and tools</h2>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-6 justify-items-center">
        {frameworks.map((framework) => (
          <div key={framework.name} className="flex flex-col items-center">
            <Image
            width={48}
            height={48}
              src={framework.icon}
              alt={framework.name}
              className=" object-contain skill-image"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default FrameworkGrid;
