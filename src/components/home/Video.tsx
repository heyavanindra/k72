const Video = () => {
  return (
    <div className="h-full w-full">
      <video
        autoPlay
        loop
        muted
        className="h-full w-full object-cover"
        src="/video/banner.mp4"
      ></video>
    </div>
  );
};

export default Video;
