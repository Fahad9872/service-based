import React from "react";
import { motion } from "framer-motion";

const GrowBusinessCTA = () => {
  return (
    <section className="bg-black text-white py-32 px-6 relative overflow-hidden flex flex-col items-center justify-center text-center">
      {/* Subtle Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_rgba(112,92,246,0.08)_0%,_transparent_70%)] pointer-events-none" />

      <img
        src="https://cdn.prod.website-files.com/61cbac3939c94d3d3a94b3d2/68debe668a8372e7ed1d5c7b_grow-cta_lightning.avif"
        loading="lazy"
        sizes="80vw"
        srcset="https://cdn.prod.website-files.com/61cbac3939c94d3d3a94b3d2/68debe668a8372e7ed1d5c7b_grow-cta_lightning-p-500.avif 500w, https://cdn.prod.website-files.com/61cbac3939c94d3d3a94b3d2/68debe668a8372e7ed1d5c7b_grow-cta_lightning.avif 896w"
        alt=""
        class="grow-cta_glow absolute top-0"
      />
      <img
        src="https://cdn.prod.website-files.com/61cbac3939c94d3d3a94b3d2/68debe6522d44d5270514579_grow-cta_dots.avif"
        loading="lazy"
        sizes="90vw"
        srcset="https://cdn.prod.website-files.com/61cbac3939c94d3d3a94b3d2/68debe6522d44d5270514579_grow-cta_dots-p-500.png 500w, https://cdn.prod.website-files.com/61cbac3939c94d3d3a94b3d2/68debe6522d44d5270514579_grow-cta_dots-p-800.png 800w, https://cdn.prod.website-files.com/61cbac3939c94d3d3a94b3d2/68debe6522d44d5270514579_grow-cta_dots.avif 1441w"
        alt=""
        class="grow-cta_dots absolute top-0"
      />

      <img
        src="https://cdn.prod.website-files.com/61cbac3939c94d3d3a94b3d2/68debe6522d44d5270514579_grow-cta_dots.avif"
        loading="lazy"
        sizes="100vw"
        srcset="https://cdn.prod.website-files.com/61cbac3939c94d3d3a94b3d2/68debe6522d44d5270514579_grow-cta_dots-p-500.png 500w, https://cdn.prod.website-files.com/61cbac3939c94d3d3a94b3d2/68debe6522d44d5270514579_grow-cta_dots-p-800.png 800w, https://cdn.prod.website-files.com/61cbac3939c94d3d3a94b3d2/68debe6522d44d5270514579_grow-cta_dots.avif 1441w"
        alt=""
        class="grow-cta_dots is-bottom absolute bottom-0"
      />

      <div className="max-w-4xl mx-auto relative z-10 flex flex-col items-center gap-8">
        {/* Heading Wrapper */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex flex-col items-center gap-4"
        >
          <p className="md:text-[45px] text-[25px] font-medium tracking-tight">
            Grow your business with
          </p>

          {/* Exact Logo SVG from Source */}
          <div className="w-full max-w-[320px] md:max-w-[450px]">
            <svg
              width="100%"
              height="100%"
              viewBox="0 0 361 51"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M27.0893 44.7338V49.8074H0V4.85449H5.3523V44.7338H27.0893Z"
                fill="white"
              ></path>
              <path
                d="M75.7214 27.331C75.7214 40.5614 65.5941 50.5135 52.4379 50.5135C39.3458 50.5135 29.1543 40.5578 29.1543 27.331C29.1543 14.1005 39.3458 4.14844 52.502 4.14844C65.5941 4.14844 75.7214 14.1041 75.7214 27.331ZM34.5707 27.331C34.5707 37.6698 42.3747 45.4398 52.4379 45.4398C62.501 45.4398 70.305 37.7336 70.305 27.331C70.305 16.9283 62.501 9.22205 52.4379 9.22205C42.3747 9.22205 34.5707 16.9921 34.5707 27.331Z"
                fill="white"
              ></path>
              <path
                d="M142.349 4.85449L129.774 49.8074H123.003L118.424 33.5612L112.876 11.2763H111.91L106.362 33.5612L101.847 49.8074H95.009L82.4336 4.85449H87.9819L93.9792 26.3694L98.4941 44.3506L102.945 26.3694L108.942 4.85449H115.841L121.838 26.3694L126.353 44.4145L130.868 26.3694L136.801 4.85449H142.349Z"
                fill="white"
              ></path>
              <path
                d="M161.111 49.8076H150.018L163.11 0.359375H174.203L161.111 49.8076Z"
                fill="#705CF6"
              ></path>
              <path
                d="M182.592 27.3307C182.592 14.1003 192.459 4.02051 206.004 4.02051C217.097 4.02051 225.546 10.9568 227.997 20.7173H216.259C214.453 16.8003 210.779 14.4232 206.004 14.4232C198.52 14.4232 193.685 19.8161 193.685 27.3307C193.685 34.8454 198.524 40.2383 206.004 40.2383C210.775 40.2383 214.453 37.8612 216.259 33.9442H227.997C225.546 43.7047 217.097 50.641 206.004 50.641C192.463 50.6445 182.592 40.5612 182.592 27.3307Z"
                fill="#705CF6"
              ></path>
              <path
                d="M278.63 27.3307C278.63 40.5612 268.374 50.641 255.022 50.641C241.67 50.641 231.414 40.5576 231.414 27.3307C231.414 14.1003 241.67 4.02051 255.022 4.02051C268.374 4.02051 278.63 14.1039 278.63 27.3307ZM242.511 27.3307C242.511 34.8454 247.799 40.2383 255.022 40.2383C262.245 40.2383 267.533 34.8454 267.533 27.3307C267.533 19.8161 262.245 14.4232 255.022 14.4232C247.802 14.4232 242.511 19.8197 242.511 27.3307Z"
                fill="#705CF6"
              ></path>
              <path
                d="M324.237 27.331C324.237 40.1108 314.306 49.8074 301.146 49.8074H284.312V4.85449H301.146C314.306 4.85449 324.237 14.5511 324.237 27.331ZM313.273 27.331C313.273 20.1392 308.305 15.2572 301.146 15.2572H295.277V39.4047H301.146C308.305 39.4047 313.273 34.4588 313.273 27.331Z"
                fill="#705CF6"
              ></path>
              <path
                d="M340.877 15.2607V21.938H359.193V32.3407H340.877V39.4047H361V49.8074H329.912V4.85449H361V15.2572H340.877V15.2607Z"
                fill="#705CF6"
              ></path>
            </svg>
          </div>
        </motion.div>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-zinc-400 text-lg md:text-xl leading-relaxed"
        >
          Fast is easy. <br />
          Structured momentum is what moves your business forward.
        </motion.p>

        {/* Button - Replicated exact styling */}
        <motion.a
          href="#"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-[#b4ff39] text-black font-bold px-10 py-5 rounded-full text-lg flex items-center gap-3 transition-shadow hover:shadow-[0_0_30px_rgba(180,255,57,0.4)]"
        >
          Let's Talk
          <svg
            width="12"
            height="12"
            viewBox="0 0 12 12"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M11.8418 9.04574L11.8343 1.46708C11.8343 1.03767 11.5555 0.736328 11.1035 0.736328H3.52483C3.10296 0.736328 2.81668 1.06027 2.81668 1.42187C2.81668 1.78348 3.14063 2.09235 3.4947 2.09235H6.11635L9.79269 1.97182L8.39146 3.19978L0.925781 10.6805C0.790179 10.8161 0.714844 10.9894 0.714844 11.1551C0.714844 11.5167 1.03878 11.8557 1.41546 11.8557C1.58873 11.8557 1.75447 11.7955 1.89006 11.6523L9.37079 4.17913L10.6138 2.77037L10.4782 6.28851V9.07588C10.4782 9.42997 10.7871 9.76143 11.1563 9.76143C11.5179 9.76143 11.8418 9.4526 11.8418 9.04574Z"
              fill="black"
            ></path>
          </svg>
        </motion.a>
      </div>
    </section>
  );
};

export default GrowBusinessCTA;
