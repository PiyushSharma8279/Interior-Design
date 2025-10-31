import React from "react";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import { FaCube, FaPenNib, FaCoins, FaRulerCombined } from "react-icons/fa";

const stats = [
  {
    icon: <FaCube className="text-yellow-600 text-5xl mb-3" />,
    number: 25,
    suffix: "K",
    label: "Completed Projects",
  },
  {
    icon: <FaPenNib className="text-yellow-600 text-5xl mb-3" />,
    number: 100,
    suffix: "%",
    label: "Satisfied Clients",
  },
  {
    icon: <FaCoins className="text-yellow-600 text-5xl mb-3" />,
    number: 656,
    suffix: "M",
    label: "Monthly Revenue",
  },
  {
    icon: <FaRulerCombined className="text-yellow-600 text-5xl mb-3" />,
    number: 28,
    suffix: "+",
    label: "Awards Won",
  },
];

const StatsSection = () => {
  const { ref, inView } = useInView({
    triggerOnce: true, // ✅ Run only the first time it comes into view
    threshold: 0.3, // 30% of the section must be visible
  });

  return (
    <section
      ref={ref}
      className="bg-white py-16 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>

      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 text-center gap-10 relative z-10">
        {stats.map((item, index) => (
          <div key={index} className="flex flex-col items-center">
            {item.icon}
            <h2 className="text-4xl font-semibold text-gray-900">
              {inView ? (
                <CountUp end={item.number} duration={3} separator="," />
              ) : (
                "0"
              )}
              {item.suffix}
            </h2>
            <p className="text-lg text-gray-600 mt-2">{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default StatsSection;
