import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

// Import all agent images
import CAMILLE from "/agents/CAMILLE_480X640_2-480x640.jpg";
import Carl from "/agents/Carl_480x640-480x640.jpg";
import ChantalG from "/agents/ChantalG_480x640-480x640.jpg";
import Claire from "/agents/Claire_480x640-480x640.jpg";
import HugoJoseph from "/agents/HugoJoseph_480x640-480x640.jpg";
import Joel from "/agents/joel_480X640_3-480x640.jpg";
import Lawrence from "/agents/Lawrence_480x640-480x640.jpg";
import Maxime from "/agents/MAXIME_480X640_2-480x640.jpg";
import Meggie from "/agents/MEGGIE_480X640_2-480x640.jpg";
import Mel from "/agents/MEL_480X640-480x640.jpg";
import MyleneS from "/agents/MyleneS_480x640-480x640.jpg";
import Olivier from "/agents/Olivier_480x640-480x640.jpg";
import SophieA from "/agents/SophieA_480x640-480x640.jpg";

const Agents = () => {
  gsap.registerPlugin(ScrollTrigger);
  const imagedivRef = useRef<HTMLDivElement | null>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);

  const imagesSrc = [
    CAMILLE,
    Olivier,
    Lawrence,
    HugoJoseph,
    ChantalG,
    MyleneS,
    SophieA,
    Claire,
    Mel,
    Maxime,
    Meggie,
    Carl,
    Joel,
  ];

  useGSAP(function () {
    gsap.to(imagedivRef.current, {
      scrollTrigger: {
        trigger: imagedivRef.current,
        markers: true,
        start: "top 0%",
        end: "top -120%",
        scrub: 1,
        pin: true,
        pinSpacing: true,
        pinReparent: true,
        pinType: "transform",
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: function (e) {
          const ImageIndex = Math.floor(e.progress * imagesSrc.length);
          if (ImageIndex < 13) {
            imageRef.current!.src = imagesSrc[ImageIndex];
          } else {
            imageRef.current!.src = imagesSrc[imagesSrc.length - 1];
          }
        },
      },
    });
  });
  return (
    <div>
      <div className="section-1 pt-1">
        <div
          ref={imagedivRef}
          className="rounded-4xl overflow-hidden w-[15vw] top-60 left-[30%] absolute"
        >
          <img
            ref={imageRef}
            className="h-full w-full object-cover"
            src={CAMILLE}
            alt="image1 "
          />
        </div>
        <div className="relative font-[font2]">
          <div className=" mt-[57vh]">
            <div>
              <h1 className="text-[19vw] text-center text-black uppercase leading-[19vw] -mb-20">
                SEVEN7Y <br />
                TWO
              </h1>
            </div>
            <div className="pl-[40%] mt-20">
              <p className="text-6xl pr-12 text-black">
                &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp;
                &nbsp;We’re inquisitive and open-minded, and we make sure
                creativity crowds out ego from every corner. A brand is a living
                thing, with values, a personality and a story. If we ignore
                that, we can achieve short-term success, but not influence that
                goes the distance. We bring that perspective to every brand
                story we help tell.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="section-2 h-screen"></div>
    </div>
  );
};

export default Agents;
