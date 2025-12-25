import { MdOutlineAttachMoney, MdOutlineTimer } from "react-icons/md";
import { HiOutlinePresentationChartLine } from "react-icons/hi";

const Features = () => {
  const features = [
    {
      title: "Cost effective",
      description:
        "Reduce development costs. 90% cheaper vs traditional development.",
      icon: <MdOutlineAttachMoney size={40} className="text-blue-500" />,
    },
    {
      title: "Faster time to market",
      description:
        "Starting at only 4 weeks. Fastest ROI in the market. Guaranteed.",
      icon: <MdOutlineTimer size={40} className="text-blue-500" />,
    },
    {
      title: "Scalable",
      description: "Unlock limitless growth potential for your business.",
      icon: (
        <HiOutlinePresentationChartLine size={40} className="text-blue-500" />
      ),
    },
  ];

  return (
    <section className="bg-black text-white py-24 px-6 text-center">
      <p className="text-gray-400 text-sm font-medium mb-2">
        Embrace the future of
      </p>
      <h2 className="text-4xl md:text-[3rem] font-bold mb-6">
        Software development
      </h2>
      <p className="text-lg text-gray-200 mb-20 font-light">
        What does no/low code translate into?
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-16 max-w-6xl mx-auto">
        {features.map((item, idx) => (
          <div key={idx} className="flex flex-col items-center">
            <div className="mb-6 p-2 border-2 border-blue-500/20 rounded-full">
              {item.icon}
            </div>
            <h3 className="text-xl font-bold mb-4">{item.title}</h3>
            <p className="text-gray-400 leading-relaxed text-sm md:text-base max-w-xs">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;
