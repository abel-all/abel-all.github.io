
const Footer = () => {

  return (
    <div className="border border-transparent border-t-borderColor mt-28">
      <div className="container mx-auto px-6 py-10 flex max-md:flex-col items-center justify-between max-md:justify-center gap-10">
        <div className="font-medium text-xl">
          made by Abdessamad El Allali
        </div>
        <div className="flex flex-col gap-2">
         <div className="font-medium text-lg">abdessamadelallali2@gmail.com</div>
         <div className="font-medium text-lg">+212691821246</div>
         <a href="https://github.com/abel-all" target="_blank" rel="noopener noreferrer" className="font-medium text-lg underline cursor-pointer">Github</a>
         <a href="http://www.linkedin.com/in/abdessamad-el-allali" target="_blank" rel="noopener noreferrer" className="font-medium text-lg underline cursor-pointer">LinkedIn</a>
        </div>
      </div>
    </div>
  )
};

export default Footer;
