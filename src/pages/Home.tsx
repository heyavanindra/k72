import HomeBottomText from "../components/home/HomeBottomText";
import HomeHeroText from "../components/home/HomeHeroText";
import Video from "../components/home/Video";

const Home = () => {
  return (
    <div>
      <div className="h-screen w-full fixed">
        <Video></Video>
      </div>
      <div className=" h-screen w-screen relative flex flex-col items-center justify-between  overflow-hidden">
        <HomeHeroText></HomeHeroText>
        <HomeBottomText></HomeBottomText>
      </div>
    </div>
  );
};

export default Home;
