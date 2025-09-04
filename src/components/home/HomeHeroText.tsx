import Video from "./Video";

const HomeHeroText = () => {
  return (
    <div className="font-[font1] text-center text-white tracking-[-0.9vh]">
      <div className="sm:text-[20vh] text-4xl uppercase leading-[8vw] pt-8  flex justify-center items-center">
        THE SPARK FOR
      </div>
      <div className="sm:text-[20vh] text-4xl uppercase leading-[8vw]  flex justify-center items-center">
        ALL{" "}
        <div className="h-[14vh] w-[16vw]  rounded-full overflow-hidden -mt-6 ">
          <Video></Video>
        </div>{" "}
        THINGS
      </div>
      <div className="sm:text-[20vh] uppercase text-4xl leading-[8vw]  flex justify-center items-center">
        CREATIVE
      </div>
    </div>
  );
};

export default HomeHeroText;
