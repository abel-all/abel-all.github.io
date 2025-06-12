import React from "react";
import StackIcon from "tech-stack-icons";

const FrameworkGrid = () => {
  const frameworks = [
    { name: "react"},
    { name: "nodejs"},
    { name: "expressjs"},
    { name: "typescript"},
    { name: "c++"},
    { name: "figma"},
    { name: "mongodb"},
    { name: "jest"},
    { name: "nextjs2"},
    { name: "cypress"},
    { name: "css3"},
    { name: "docker"},
    { name: "git"},
    { name: "html5"},
    { name: "jira"},
    { name: "js"},
    { name: "mariadb"},
    { name: "materialui"},
    { name: "linux"},
    { name: "postman"},
    { name: "redux"},
    { name: "tailwindcss"},
    { name: "vitejs"},
    { name: "shadcnui"},
  ];
  

  return (
    <div id="teckStack" className="flex flex-col gap-5 justify-center items-center">
      <div className="text-2xl font-medium text-foreground">
        Tech Stack
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-1 w-full">
            {frameworks.map(({name}, index) => (
            <div key={index} className="flex justify-center items-center h-20 bg-borderColor">
              <StackIcon className="cursor-pointer w-14 h-14 grayscale hover:grayscale-0 transition duration-300" name={name}/>
            </div>
            ))}
      </div>
    </div>
  );
};

export default FrameworkGrid;
