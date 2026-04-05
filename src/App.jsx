import React, { useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import "remixicon/fonts/remixicon.css";

const App = () => {
  let [showContent, setShowContent] = useState(false);
  useGSAP(() => {
    const tl = gsap.timeline();

    tl.to("vi-mask-group", {
      duration: 2,
      rotate: 10,
      ease: "Power4.easeInOut",
      transformOrigin: "50% 50%",
    }).to(".vi-mask-group", {
      scale: 10,
      duration: 2,
      delay: -1.8,
      ease: "Expo.easeInOut",
      transformOrigin: "50% 50%",
      opacity: 0,
      onUpdate: function () {
        if (this.progress() > 0.9) {
          document.querySelector(".svg").remove();
          setShowContent(true);
          this.kill();
        }
      },
    });
  });

  useGSAP(() => {
    if(!showContent) return;

    gsap.to(".main", {
      scale: 1,
      rotate: 0,
      duration: 2,
      delay: -1,
      ease: "Expo.easeinOut",
    });

    gsap.to(".sky", {
      scale: 1.1,
      rotate: 0,
      duration: 2,
      delay: -.8,
      ease: "Expo.easeinOut",
    });

    gsap.to(".bg", {
      scale: 1.1,
      rotate: 0,
      duration: 2,
      delay: "-.8",
      ease: "Expo.easeinOut",
    });

    gsap.to(".character", {
      scale: .7,
      x: "-50%",
      bottom: "-55%",
      rotate: 0,
      duration: 1.3,
      delay: "-.5",
      ease: "Expo.easeinOut",
    });

    gsap.to(".text", {
      scale: 1,
      rotate: 0,
      duration: 2,
      delay: "-.9",
      ease: "Expo.easeinOut",
    });

    const main = document.querySelector(".main");

    main?.addEventListener("mousemove", function (e) {
      const xMove = (e.clientX / window.innerWidth - 0.8) * 60;
      gsap.to(".main .text", {
        x: `${xMove * 0.4}%`,
      });
      gsap.to(".sky", {
        x: xMove,
      });
      gsap.to(".bg", {
        x: xMove * 1.8,
      });
    });
  }, [showContent]);

  return (
    <>
      <div
        className="svg flex items-center justify-center fixed top-0 left-0 z-[100]
       w-full h-screen overflow-hidden bg-[#000]"
      >
        <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice">
          <defs>
            <mask id="viMask">
              <rect width="100%" height="100%" fill="black" />
              <g className="vi-mask-group">
                <text
                  x="50%"
                  y="50%"
                  fontSize="250"
                  textAnchor="middle"
                  fill="white"
                  dominantBaseline="middle"
                  fontFamily="Arial Black"
                >
                  VI
                </text>
              </g>
            </mask>
          </defs>
          <image
            href="./bg.png"
            width="100%"
            height="100%"
            preserveAspectRatio="xMidYMid slice"
            mask="url(#viMask)"
          />
        </svg>
      </div>
      {showContent && (
        <div className="main w-full rotate-[-10deg] scale-[1.7]">
          <div className="landing overflow-hidden relative w-full h-screen bg-black">
            <div
              className="navbar absolute top-0 left-0 z-[10] 
            w-full py-10 px-10"
            >
              <div className="logo flex gap-7">
                <div className="lines flex flex-col gap-[5px]">
                  <div className="line w-15 h-1 bg-white"></div>
                  <div className="line w-9 h-1 bg-white"></div>
                  <div className="line w-5 h-1 bg-white"></div>
                </div>
                <h3 className="text-3xl text-white leading-none -mt-[9px]">
                  Rockstar
                </h3>
              </div>
            </div>
            <div
              className="imagesdiv overflow-hidden relative
             w-full h-screen"
            >
              <img
                src="./sky.png"
                alt="Background"
                className="absolute sky scale-[1.5] rotate-[-20deg] top-0 left-0 w-full h-full object-cover"
              />
              <img
                src="./bg.png"
                alt="Background"
                className="absolute scale-[1.8] rotate-[-3deg] bg top-0 left-0 w-full h-full object-cover"
              />
              <div className="text text-white rotate-[-20deg] scale-[1.4]  absolute top-10 flex flex-col gap-3 left-1/2 -translate-x-1/2">
                <h1 className="text-[6rem] -ml-55 leading-none">grand</h1>
                <h1 className="text-[6rem] -ml-25 leading-none">theft</h1>
                <h1 className="text-[6rem] -ml-55 leading-none">auto</h1>
              </div>
              <img
                src="./girlbg.png"
                className="absolute character -bottom-[200%] left-1/2 -translate-x-1/2  scale-[3] rotate-[-30deg]"
              />
            </div>
            <div
              className="btmbar text-white absolute bottom-0 left-0 w-full py-15 
            px-10 bg-gradient-to-t from-black to-transparent"
            >
              <div className="flex gap-4 items-center">
                <i className="ri-arrow-down-line text-4xl"></i>
                <h3 className="text-xl font-[Helvetica_Now_Display]">
                  Scroll Down
                </h3>
              </div>
              <img
                src="./ps5.png"
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[55px]"
              />
            </div>
          </div>
          <div className="w-full flex items-center justify-center h-screen bg-black">
            <div className="continer flex py-15 text-white w-full h-[80%]">
              <div className="limg relative w-1/2 h-full">
                <img
                  src="./imag.png"
                  className="absolute w-[71%] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                />
              </div>
              <div className="rg w-[30%] ml-20">
                <h1 className="text-5xl">Still Running</h1>
                <h1 className="text-5xl">Not Hunting</h1>
                <p className="mt-10 font-[Helvetica_Now_Display] text-xl">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Sequi
                  dolores pariatur nihil expedita vel illum repellendus sit,
                  debitis doloribus! Laboriosam!
                </p>
                <p className="font-[Helvetica_Now_Display] mt-2 text-xl">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Sequi
                  dolores pariatur nihil expedita vel illum Lorem ipsum dolor
                  sit amet consectetur adipisicing elit. Sequi dolores pariatur
                  nihil expedita vel illum
                </p>
                {/* <p className="font-[Helvetica_Now_Display] mt-2 text-xl">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Sequi
                  dolores pariatur nihil expedita vel illum
                </p> */}
                <button className="bg-amber-500 px-9 py-5 rounded mt-8 text-3xl text-black ">
                  Download Now
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default App;
