import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const features = [
  {
    id: 1,
    label: "/Business App | Zapier",
    description: "Apps that replace spreadsheets and scale with your ops.",
    videoSrc:
      "https://cdn.prod.website-files.com/61cbac3939c94d3d3a94b3d2%2F68e806829cc57ea5a0c29df6_cs_featured_zapier-s-transcode.webm",
  },
  {
    id: 2,
    label: "/Business Automation | Sotheby's",
    description: "AI-powered automations that eliminate busywork.",
    videoSrc:
      "https://cdn.prod.website-files.com/61cbac3939c94d3d3a94b3d2%2F68e8068959d2841e67b1b96b_cs_featured_ttr-sothebys-s-transcode.webm",
  },
  {
    id: 3,
    label: "/Business App | BuildGenius",
    description: "Apps that replace spreadsheets and scale with your ops.",
    videoSrc:
      "https://cdn.prod.website-files.com/61cbac3939c94d3d3a94b3d2%2F68e80694d9a19970b1ed5666_cs_featured_buildgenius-s-transcode.webm",
  },
];

const FeatureSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [videoDuration, setVideoDuration] = useState(0);
  const videoRef = useRef(null);

  // When metadata loads, we get the exact duration of the video
  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      setVideoDuration(videoRef.current.duration);
    }
  };

  const handleVideoEnd = () => {
    setActiveIndex((prev) => (prev + 1) % features.length);
  };

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.load();
      videoRef.current.play().catch(() => {});
    }
  }, [activeIndex]);

  return (
    <section className="px-6 py-24 bg-[#f6f8fa] w-full">
      <div className="grid grid-cols-1 lg:grid-cols-2 md:gap-20 gap-5 items-center max-w-7xl mx-auto">
        {/* LEFT SIDE */}
        <div className="flex flex-col space-y-4">
          <h2 className="text-zinc-400 text-sm font-bold uppercase tracking-widest mb-4">
            Our Work{" "}
          </h2>{" "}
          <p className="md:text-[30px] text-[20px] font-semibold">
            For <span className="text-[#6e51e4]">Growing SMB's</span>{" "}
          </p>{" "}
          <p className="md:text-[20px] text-[18px]">
            Apps that streamline ops: portals, CRMs, dashboards, AI agents,
            field sales apps, inventory systems.{" "}
          </p>
          {features.map((feature, index) => (
            <div
              key={feature.id}
              className="relative py-5 cursor-pointer"
              onClick={() => setActiveIndex(index)}
            >
              <h3
                className={`transition-all duration-300 ${
                  activeIndex === index
                    ? "translate-x-2 text-black font-bold"
                    : "text-zinc-500"
                }`}
              >
                {feature.label}
              </h3>

              <AnimatePresence>
                {activeIndex === index && (
                  <motion.p
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="text-black mt-2 max-w-sm overflow-hidden"
                  >
                    {feature.description}
                  </motion.p>
                )}
              </AnimatePresence>

              {/* SMOOTH PROGRESS BAR */}
              <div className="absolute bottom-0 left-0 w-full h-[2px] bg-[#e6e6e6]">
                {activeIndex === index && (
                  <motion.div
                    key={`progress-${index}`} // Forces reset on click
                    className="h-full bg-indigo-600 origin-left"
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{
                      duration: videoDuration || 5, // Fallback to 5s if metadata hasn't loaded
                      ease: "linear",
                    }}
                  />
                )}
              </div>
            </div>
          ))}
        </div>

        {/* RIGHT SIDE */}
        <div className="relative  overflow-hidden ">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="w-full h-full"
            >
              <video
                ref={videoRef}
                src={features[activeIndex].videoSrc}
                onLoadedMetadata={handleLoadedMetadata}
                onEnded={handleVideoEnd}
                className="w-full h-full "
                muted
                playsInline
                autoPlay
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 md:gap-20 gap-10 items-center max-w-7xl mx-auto md:mt-0 mt-10">
        <div className="relative  overflow-hidden ">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="w-full h-full"
            >
              <video
                ref={videoRef}
                src={features[activeIndex].videoSrc}
                onLoadedMetadata={handleLoadedMetadata}
                onEnded={handleVideoEnd}
                className="w-full h-full "
                muted
                playsInline
                autoPlay
              />
            </motion.div>
          </AnimatePresence>
        </div>
        {/* LEFT SIDE */}
        <div className="flex flex-col space-y-4 md:mt-36">
          <p className="md:text-[30px] text-[20px] font-semibold">
            For <span className="text-[#6e51e4]">Growing SMB's</span>{" "}
          </p>{" "}
          <p className="md:text-[20px] text-[18px]">
            Apps that streamline ops: portals, CRMs, dashboards, AI agents,
            field sales apps, inventory systems.{" "}
          </p>
          {features.map((feature, index) => (
            <div
              key={feature.id}
              className="relative py-5 cursor-pointer"
              onClick={() => setActiveIndex(index)}
            >
              <h3
                className={`transition-all duration-300 ${
                  activeIndex === index
                    ? "translate-x-2 text-black font-bold"
                    : "text-zinc-500"
                }`}
              >
                {feature.label}
              </h3>

              <AnimatePresence>
                {activeIndex === index && (
                  <motion.p
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="text-black mt-2 max-w-sm overflow-hidden"
                  >
                    {feature.description}
                  </motion.p>
                )}
              </AnimatePresence>

              {/* SMOOTH PROGRESS BAR */}
              <div className="absolute bottom-0 left-0 w-full h-[2px] bg-[#e6e6e6]">
                {activeIndex === index && (
                  <motion.div
                    key={`progress-${index}`} // Forces reset on click
                    className="h-full bg-indigo-600 origin-left"
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{
                      duration: videoDuration || 5, // Fallback to 5s if metadata hasn't loaded
                      ease: "linear",
                    }}
                  />
                )}
              </div>
            </div>
          ))}
        </div>

        {/* RIGHT SIDE */}
      </div>
    </section>
  );
};

export default FeatureSection;

// import React, { useState, useRef, useEffect } from "react";
// import { motion, AnimatePresence } from "framer-motion";

// const features = [
//   {
//     id: 1,
//     label: "/Business App | Zapier",
//     description: "Apps that replace spreadsheets and scale with your ops.",
//     videoSrc:
//       "https://cdn.prod.website-files.com/61cbac3939c94d3d3a94b3d2%2F68e806829cc57ea5a0c29df6_cs_featured_zapier-s-transcode.webm",
//     stats: "35% Boost in productivity",
//   },
//   {
//     id: 2,
//     label: "/Business Automation | Sotheby's",
//     description: "AI-powered automations that eliminate busywork.",
//     videoSrc:
//       "https://cdn.prod.website-files.com/61cbac3939c94d3d3a94b3d2%2F68e8068959d2841e67b1b96b_cs_featured_ttr-sothebys-s-transcode.webm",
//     stats: "70% Increase in efficiency",
//   },
//   {
//     id: 3,
//     label: "/Business App | BuildGenius",
//     description: "Apps that replace spreadsheets and scale with your ops.",
//     videoSrc:
//       "https://cdn.prod.website-files.com/61cbac3939c94d3d3a94b3d2%2F68e80694d9a19970b1ed5666_cs_featured_buildgenius-s-transcode.webm",
//     stats: "35% Boost in productivity",
//   },
// ];

// const FeatureSection = () => {
//   const [activeIndex, setActiveIndex] = useState(0);
//   const [progress, setProgress] = useState(0);
//   const videoRef = useRef(null);

//   // Sync progress with video playback
//   const handleTimeUpdate = () => {
//     if (!videoRef.current) return;

//     const { currentTime, duration } = videoRef.current;
//     if (!duration) return;

//     const value = (currentTime / duration) * 100;

//     // Prevent backward animation
//     setProgress((prev) => (value > prev ? value : prev));
//   };

//   // Auto-switch when video ends
//   const handleVideoEnd = () => {
//     setProgress(0);
//     setActiveIndex((prev) => (prev + 1) % features.length);
//   };

//   // Restart video smoothly on index change
//   useEffect(() => {
//     if (!videoRef.current) return;
//     videoRef.current.currentTime = 0;
//     videoRef.current.play().catch(() => {});
//   }, [activeIndex]);

//   return (
//     <section className="px-6 py-24 bg-[#f6f8fa] w-full">
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center max-w-7xl mx-auto">
//         {/* LEFT SIDE */}
//         <div className="flex flex-col space-y-4">
//           <h2 className="text-zinc-400 text-sm font-bold uppercase tracking-widest mb-4">
//             Our Work
//           </h2>

//           <p className="text-[30px] font-semibold">
//             For <span className="text-[#6e51e4]">Growing SMB's</span>
//           </p>

//           <p className="text-[20px]">
//             Apps that streamline ops: portals, CRMs, dashboards, AI agents,
//             field sales apps, inventory systems.
//           </p>

//           {features.map((feature, index) => (
//             <motion.div
//               key={feature.id}
//               layout
//               className="relative py-5 cursor-pointer"
//               onClick={() => setActiveIndex(index)}
//             >
//               <h3
//                 className={`transition-all duration-300 ease-out ${
//                   activeIndex === index
//                     ? "translate-x-2 text-black"
//                     : "text-black"
//                 }`}
//               >
//                 {feature.label}
//               </h3>

//               <AnimatePresence>
//                 {activeIndex === index && (
//                   <motion.p
//                     layout
//                     initial={{ opacity: 0 }}
//                     animate={{ opacity: 1 }}
//                     exit={{ opacity: 0 }}
//                     transition={{ duration: 0.3, ease: "easeOut" }}
//                     className="text-black mt-2 max-w-sm"
//                   >
//                     {feature.description}
//                   </motion.p>
//                 )}
//               </AnimatePresence>

//               {/* Progress Bar */}
//               <div className="absolute bottom-0 left-0 w-full h-[2px] bg-[#e6e6e6] overflow-hidden">
//                 {activeIndex === index && (
//                   <motion.div
//                     className="h-full bg-indigo-600 origin-left"
//                     initial={{ width: "0%" }}
//                     animate={{ width: `${progress}%` }}
//                     transition={{ ease: "linear", duration: 0.15 }}
//                   />
//                 )}
//               </div>
//             </motion.div>
//           ))}
//         </div>

//         {/* RIGHT SIDE */}
//         <div className="relative rounded-3xl overflow-hidden">
//           <AnimatePresence mode="wait">
//             <motion.div
//               key={activeIndex}
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               exit={{ opacity: 0 }}
//               transition={{ duration: 0.7, ease: "easeInOut" }}
//               className="w-full h-full"
//             >
//               <video
//                 ref={videoRef}
//                 src={features[activeIndex].videoSrc}
//                 onTimeUpdate={handleTimeUpdate}
//                 onEnded={handleVideoEnd}
//                 className="w-full h-full object-cover"
//                 muted
//                 playsInline
//                 autoPlay
//               />
//             </motion.div>
//           </AnimatePresence>
//         </div>
//       </div>
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center max-w-7xl mx-auto mt-10">
//         {/* LEFT SIDE */}

//         {/* RIGHT SIDE */}
//         <div className="relative rounded-3xl overflow-hidden">
//           <AnimatePresence mode="wait">
//             <motion.div
//               key={activeIndex}
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               exit={{ opacity: 0 }}
//               transition={{ duration: 0.7, ease: "easeInOut" }}
//               className="w-full h-full"
//             >
//               <video
//                 ref={videoRef}
//                 src={features[activeIndex].videoSrc}
//                 onTimeUpdate={handleTimeUpdate}
//                 onEnded={handleVideoEnd}
//                 className="w-full h-full object-cover"
//                 muted
//                 playsInline
//                 autoPlay
//               />
//             </motion.div>
//           </AnimatePresence>
//         </div>

//         <div className="flex flex-col space-y-4">
//           <p className="text-[30px] font-semibold">
//             For <span className="text-[#6e51e4]">Growing SMB's</span>
//           </p>

//           <p className="text-[20px]">
//             Apps that streamline ops: portals, CRMs, dashboards, AI agents,
//             field sales apps, inventory systems.
//           </p>

//           {features.map((feature, index) => (
//             <motion.div
//               key={feature.id}
//               layout
//               className="relative py-5 cursor-pointer"
//               onClick={() => setActiveIndex(index)}
//             >
//               <h3
//                 className={`transition-all duration-300 ease-out ${
//                   activeIndex === index
//                     ? "translate-x-2 text-black"
//                     : "text-black"
//                 }`}
//               >
//                 {feature.label}
//               </h3>

//               <AnimatePresence>
//                 {activeIndex === index && (
//                   <motion.p
//                     layout
//                     initial={{ opacity: 0 }}
//                     animate={{ opacity: 1 }}
//                     exit={{ opacity: 0 }}
//                     transition={{ duration: 0.3, ease: "easeOut" }}
//                     className="text-black mt-2 max-w-sm"
//                   >
//                     {feature.description}
//                   </motion.p>
//                 )}
//               </AnimatePresence>

//               {/* Progress Bar */}
//               <div className="absolute bottom-0 left-0 w-full h-[2px] bg-[#e6e6e6] overflow-hidden">
//                 {activeIndex === index && (
//                   <motion.div
//                     className="h-full bg-indigo-600 origin-left"
//                     initial={{ width: "0%" }}
//                     animate={{ width: `${progress}%` }}
//                     transition={{ ease: "linear", duration: 0.15 }}
//                   />
//                 )}
//               </div>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default FeatureSection;
