import React from "react";
import { motion } from "framer-motion";
import Slider from "react-slick";

// Import slick css in your main entry file (index.js or App.js)
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { SiWise } from "react-icons/si";
import { MdTimer } from "react-icons/md";
import { FaFonticonsFi } from "react-icons/fa";
import { GiConsoleController } from "react-icons/gi";

const HeroSection = () => {
  // Animation settings for the floating effect
  const floatingAnimation = (delay = 0) => ({
    y: [0, -15, 0],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: "easeInOut",
      delay: delay,
    },
  });

  const logos = [
    {
      name: "Margaritaville",
      src: "https://cdn.prod.website-files.com/61cbe22a00483909d327afc6/67c52400c4451bf12d9cb045__IHAu3sBsOxaHYNJzm72ncwblSww804ODwjrpRJHgSY.avif",
    },
    {
      name: "Somewhere",
      src: "https://cdn.prod.website-files.com/61cbe22a00483909d327afc6/67c7bb9b69e6abbfa2ccc326_medtronic_color.svg",
    },
    {
      name: "Dataiku",
      src: "https://cdn.prod.website-files.com/61cbe22a00483909d327afc6/67c523e2172e77915b5063f1_2Dw4tz92EsKErJxvPmn82UTmPRj2q6YpfLKkyuZN6gE.svg",
    },
    {
      name: "Medtronic",
      src: "https://cdn.prod.website-files.com/61cbe22a00483909d327afc6/67c523e1a3838193d21844e4__DvnnIMdmtdeSud9ZgFbjg9kkqAaW_bjj77MHC-i-B8.avif",
    },
    {
      name: "Herzig",
      src: "https://cdn.prod.website-files.com/61cbe22a00483909d327afc6/67c523ff0c91203de35abe25_uF6oC1BtPMrHlI9V70B0x17KAmXzaYzK724yXRqffuo.svg",
    },
    {
      name: "American Express",
      src: "https://cdn.prod.website-files.com/61cbe22a00483909d327afc6/67c523f60c91203de35ab6f4_qbsveBaKuFaZqqxw0bd8HOD2Q0s1JL_aTudVU15vOIw.svg",
    },
    {
      name: "CocaCola",
      src: "https://cdn.prod.website-files.com/61cbe22a00483909d327afc6/67c52555824fbe7abe679025_gISJF_FSCw7U388dV3ZOp1gHpzERdEmbCcuaKLOeSUw.avif",
    },
    {
      name: "Zapier",
      src: "https://cdn.prod.website-files.com/61cbe22a00483909d327afc6/68db35e16e3e72c3be76cc3a_logo_qcells.avif",
    },
  ];

  // React-Slick Settings
  const settings = {
    dots: false,
    infinite: true,
    slidesToShow: 6,
    slidesToScroll: 1,
    autoplay: true,
    speed: 3000, // Movement speed
    autoplaySpeed: 0, // Set to 0 for continuous "linear" movement
    cssEase: "linear",
    pauseOnHover: false,
    arrows: false,
    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: 4 },
      },
      {
        breakpoint: 640,
        settings: { slidesToShow: 2 },
      },
    ],
  };

  return (
    <section
      style={{
        background: `linear-gradient(rgb(234, 236, 243), rgb(255, 255, 255) 75%)`,
        paddingTop: "6.25rem",
        position: "relative",
        overflow: "hidden",
      }}
      className=""
    >
      <section className="relative flex flex-col items-center justify-center md:min-h-[70vh] px-6 md:py-20 overflow-hidden ">
        {/* --- Floating Icons --- */}
        {/* Top Left - Flutter/Logo 1 */}
        <motion.div
          animate={floatingAnimation(0)}
          className="absolute top-[20%] left-[10%] md:left-[20%] bg-white p-4 rounded-full shadow-lg"
        >
          {/* <img
            src="/api/placeholder/40/40"
            alt="Icon 1"
            className="w-8 h-8 opacity-80"
          /> */}

          <SiWise />
        </motion.div>

        {/* Top Right - Bubble/Logo 2 */}
        <motion.div
          animate={floatingAnimation(0.5)}
          className="absolute top-[25%] right-[10%] md:right-[20%] bg-white p-4 rounded-full shadow-lg"
        >
          <MdTimer />
        </motion.div>

        {/* Bottom Left - Webflow/Logo 3 */}
        <motion.div
          animate={floatingAnimation(1)}
          className="absolute bottom-[25%] left-[15%] md:left-[25%] bg-white p-4 rounded-full shadow-lg"
        >
          <GiConsoleController />
        </motion.div>

        {/* Bottom Right - AI/Logo 4 */}
        <motion.div
          animate={floatingAnimation(1.5)}
          className="absolute bottom-[20%] right-[15%] md:right-[25%] bg-white p-4 rounded-full shadow-lg"
        >
          <FaFonticonsFi />
        </motion.div>

        {/* --- Text Content --- */}
        <div className="relative z-10 max-w-4xl text-center">
          <h1 className="text-[25px] md:text-7xl  text-slate-900 leading-tight tracking-tight">
            We build apps for SMB's <br />
            and Startups with <br />
            <span className="text-indigo-600">LowCode and AI</span>
          </h1>

          <p className="mt-8 text-[16px] md:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Fast isn't enough. We build forward, think strategically,{" "}
            <br className="hidden md:block" />
            and run as a product team.
          </p>

          {/* --- Buttons --- */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10 mb-5">
            <button className="md:px-8 px-4 md:py-4 py-2 bg-indigo-600 text-white font-semibold rounded-full hover:bg-indigo-700 transition-all flex items-center group">
              Let's Talk
              <span className="ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform">
                ↗
              </span>
            </button>

            <button className="md:px-8 px-4 md:py-4 py-2 bg-slate-200/50 text-indigo-600 font-semibold rounded-full border border-indigo-100 hover:bg-slate-200 transition-all">
              Recent Projects
            </button>
          </div>
        </div>
      </section>

      {/* --- Video Section --- */}
      <div className="max-w-6xl mx-auto px-6 ">
        <div className="grid grid-cols-1  gap-4 rounded-3xl overflow-hidden shadow-2xl ">
          {/* Main Video Case Study */}
          <div className="relative aspect-video bg-slate-900 rounded-2xl overflow-hidden">
            <video
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-full object-cover"
            >
              <source
                src="https://res.cloudinary.com/dg2higifc/video/upload/v1760109594/hero_video-60_qlfkw4.mp4"
                type="video/mp4"
              />
            </video>
          </div>
        </div>
      </div>

      {/* --- Infinite Logo Carousel --- */}
      <div className="  pt-16">
        <p className="text-center text-slate-400 text-sm font-medium mb-10 tracking-widest uppercase">
          Trusted by{" "}
          <span className="text-indigo-500">hundreds of businesses</span>
        </p>

        <div className="logo-carousel-container">
          <Slider {...settings}>
            {logos.map((logo, index) => (
              <div key={index} className="px-8 outline-none">
                <img
                  src={logo.src}
                  alt={logo.name}
                  className="h-10 w-auto  transition-all duration-500 cursor-pointer mx-auto"
                />
              </div>
            ))}
          </Slider>
        </div>
      </div>

      {/* Adding custom CSS for smooth linear flow */}
      <style jsx global>{`
        .slick-track {
          display: flex !important;
          align-items: center !important;
        }
        .slick-slide {
          height: inherit !important;
        }
      `}</style>
    </section>
  );
};

export default HeroSection;
