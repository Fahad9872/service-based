import Slider from "react-slick";

// Import slick css in your main entry file (index.js or App.js)
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Trusted = () => {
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
  return (
    <div className="bg-[#ffffff] py-10">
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

      <style jsx global>{`
        .slick-track {
          display: flex !important;
          align-items: center !important;
        }
        .slick-slide {
          height: inherit !important;
        }
      `}</style>
    </div>
  );
};

export default Trusted;
