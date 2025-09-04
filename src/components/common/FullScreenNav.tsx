import { useState } from "react";
import image1 from "/navElements/WS---K72.ca---MenuThumbnail-640x290.jpg";
import { motion } from "motion/react";
const FullScreenNav = () => {
  const navItems = [
    {
      title: "Work",
      subtext: "see everything",
    },
    {
      title: "Work",
      subtext: "see everything",
    },
    {
      title: "Work",
      subtext: "see everything",
    },
  ];
  const [hover, setHover] = useState<number | null>(null);
  return (
    <div
      id="fullscreenav"
      className="text-white flex flex-col justify-center items-center h-screen py-80 w-full absolute bg-black z-10"
    >
      <div id="all-links" className="font-semibold">
        {navItems.map((item, idx) => (
          <div
            key={`${item.title}-${idx}`}
            onMouseEnter={() => setHover(idx)}
            onMouseLeave={() => setHover(null)}
            className="link group relative   overflow-hidden items-center border-y-[0.5px] border-neutral-500 w-screen text-center "
          >
            <h1 className="font-[font1] whitespace-nowrap text-[8vw] uppercase leading-[1] -mb-7 py-3 ">
              {item.title}
            </h1>
            {hover === idx && (
              <motion.div
                layoutId="item"
                className="absolute inset-0 z-20 bg-amber-500"
              ></motion.div>
            )}
            <motion.div initial={{
                opacity:0

            }} 
        whileHover={{
            opacity:1
        }}
        transition={{
            duration:0.1,
            ease:"easeInOut"
        }}
            className="movelink z-20 absolute inset-0 flex items-center uppercase gap-x-4 py-4">
              <div className="moveX flex items-center gap-x-2">
                <img
                  src={image1}
                  className=" object-cover rounded-full shrink-0 w-80 h-28"
                  alt="image"
                />
                <motion.h2  className="whitespace-nowrap font-[font2] text-[8vw] text-center leading-[0.8] -mb-9">
                  {item.subtext}
                </motion.h2>
                <img
                  src={image1}
                  className=" object-cover rounded-full shrink-0 w-80 h-28"
                  alt="image"
                />{" "}
                <h2 className="whitespace-nowrap font-[font2] text-[8vw] text-center leading-[0.8] -mb-9">
                  {item.subtext}
                </h2>
              </div>
              <div className="moveX flex items-center gap-x-2">
                <img
                  src={image1}
                  className=" object-cover rounded-full shrink-0 w-80 h-28"
                  alt="image"
                />
                <h2 className="whitespace-nowrap font-[font2] text-[8vw] text-center leading-[0.8] -mb-9">
                  See Everything
                </h2>
                <img
                  src={image1}
                  className=" object-cover rounded-full shrink-0 w-80 h-28"
                  alt="image"
                />
                <h2 className="whitespace-nowrap font-[font2] text-[8vw] text-center leading-[0.8] -mb-9">
                  See Everything
                </h2>
              </div>
            </motion.div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FullScreenNav;
