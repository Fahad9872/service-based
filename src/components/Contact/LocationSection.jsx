import Slider from "react-slick";

const LocationSection = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    dotsClass: "slick-dots custom-dots", // Custom class for styling
  };

  return (
    <section className="bg-black text-white py-20 px-6">
      <div className="max-w-6xl mx-auto text-center">
        <p className="text-gray-400 text-sm mb-2">Find us</p>
        <h2 className="text-[3rem] font-semibold mb-16">Where are we</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          {/* Left: Google Map UI */}
          <div className="rounded-3xl overflow-hidden h-[450px] bg-[#1a1a1a] relative">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3593.123456789!2d-80.1856!3d25.7692!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88d9b69b6b777777%3A0x7777777777777777!2s601%20Brickell%20Key%20Dr%20%23700%2C%20Miami%2C%20FL%2033131!5e0!3m2!1sen!2sus!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }} // Optional: dark mode map
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>

          {/* Right: Slider */}
          <div className="rounded-3xl overflow-hidden h-[450px]">
            <Slider {...settings} className="h-full">
              <div className="h-[450px] outline-none">
                <img
                  src="https://images.unsplash.com/photo-1497366216548-37526070297c"
                  className="w-full h-full object-cover"
                  alt="Slide 1"
                />
              </div>
              <div className="h-[450px] outline-none">
                <img
                  src="https://images.unsplash.com/photo-1497215728101-856f4ea42174"
                  className="w-full h-full object-cover"
                  alt="Slide 2"
                />
              </div>
            </Slider>
          </div>
        </div>

        <p className="mt-12 text-gray-300 font-medium tracking-wide">
          601 Brickell Key Dr #700, Miami FL 33131, United States
        </p>
      </div>

      {/* Inline styles for the Slider Dots to match the Lime Green image */}
      <style jsx global>{`
        .custom-dots {
          bottom: 25px !important;
        }
        .custom-dots li button:before {
          color: white !important;
          opacity: 0.5;
          font-size: 12px;
        }
        .custom-dots li.slick-active button:before {
          color: #bef264 !important; /* Tailwind lime-300 */
          opacity: 1;
        }
      `}</style>
    </section>
  );
};
export default LocationSection;
