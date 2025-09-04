import { Link } from "react-router-dom";

const HomeBottomText = () => {
  return (
    <div className="font-[font2] flex items-center justify-center gap-x-2 my-3 text-white">
      <div className="border-3  hover:text-amber-400 hover:border-amber-400 h-28 pt-2 rounded-full px-12 uppercase flex items-center">
         <Link
        to={"/projects"}
        className="text-[6.5vw] mt-5"
      >
        Projects
      </Link>
     </div>
     <div className="border-3 hover:text-amber-400 hover:border-amber-400 h-28 pt-2  rounded-full px-12 uppercase flex items-center cursor-pointer">
         <Link
        to={"/agents"}
        className="text-[6.5vw]  mt-5"
      >
        Agency
      </Link>
     </div>
    </div>
  );
};

export default HomeBottomText;
