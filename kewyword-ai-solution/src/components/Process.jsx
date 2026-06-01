import React from "react";
import { FaSearch, FaLightbulb, FaRobot, FaChartLine,} from "react-icons/fa";

function Process() {
  const steps = [    /// array use
    {
      number: "01",
      icon: <FaSearch />,
      title: "Discovery & Research",
      desc: "We analyze your business, competitors, audience, and market opportunities.",
    },
    {
      number: "02",
      icon: <FaLightbulb />,
      title: "Strategy Planning",
      desc: "Our team creates a custom AI-powered marketing roadmap for your goals.",
    },
    {
      number: "03",
      icon: <FaRobot />,
      title: "AI Implementation",
      desc: "We execute SEO, content, social media, and lead generation campaigns.",
    },
    {
      number: "04",
      icon: <FaChartLine />,
      title: "Growth & Optimization",
      desc: "Continuous tracking, optimization, and scaling for maximum results.",
    },
  ];

  return (
    <section id="process" className="bg-slate-950 text-white py-24"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center mb-16">

          <span className="text-cyan-400 uppercase tracking-[4px] font-semibold">
            Our Process
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mt-4">
            How We Turn Ideas Into
            <span className="block text-cyan-400">
              Measurable Growth
            </span>
          </h2>

          <p className="text-slate-400 max-w-2xl mx-auto mt-6">
            Our proven AI-powered process helps businesses
            attract more customers, generate leads, and
            achieve sustainable growth.
          </p>

        </div>

        {/* Cards */}

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {steps.map((step, index) => (
            <div key={index} className=" relative bg-slate-900 border border-slate-800 rounded-3xl p-8
              hover:border-cyan-500 transition-all duration-300">

              <div className="text-5xl font-bold text-slate-700">
                {step.number}
              </div>

              <div className="text-cyan-400 text-4xl mt-6">
                {step.icon}
              </div>

              <h3 className="text-2xl font-semibold mt-6">
                {step.title}
              </h3>

              <p className="text-slate-400 mt-4 leading-7">
                {step.desc}
              </p>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Process;