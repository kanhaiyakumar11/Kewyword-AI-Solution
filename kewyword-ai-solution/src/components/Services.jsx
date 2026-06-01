import React from "react";
import {FaSearch,FaPenNib,FaBullhorn,FaUserPlus,FaArrowRight,} from "react-icons/fa";

function Services() {
  const services = [  
    {
      icon: <FaSearch size={50} />,  /// use array
      title: "AI SEO Services",
      desc: "Improve rankings, visibility, and organic traffic using AI-powered SEO strategies.",
    },
    {
      icon: <FaPenNib size={50} />,
      title: "AI Content Marketing",
      desc: "Create engaging content that attracts, educates, and converts your audience.",
    },
    {
      icon: <FaBullhorn size={50} />,
      title: "AI Social Media Marketing",
      desc: "Grow your brand presence across social platforms with AI-driven campaigns.",
    },
    {
      icon: <FaUserPlus size={50} />,
      title: "AI Lead Generation",
      desc: "Generate high-quality leads and increase conversions through automation.",
    },
  ];

  return (
    <section id="services" className="bg-slate-950 text-white py-24">

      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center mb-16">

          <span className="text-cyan-400 uppercase tracking-[4px] font-semibold">
            Our Services
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mt-4">
            AI Powered Marketing
            <span className="block text-cyan-400">
              Solutions For Growth
            </span>
          </h2>

        </div>

        {/* Cards */}

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {services.map((service, index) => (
            <div key={index} className=" group bg-slate-900 border border-slate-800 rounded-3xl
              p-8 min-h[320px] flex flex-col justify-between
              hover:border-cyan-500
              hover:-translate-y-2
              transition-all
              duration-300 ">

              <div>

                <div className="text-cyan-400 mb-8">
                  {service.icon}
                </div>

                <h3 className="text-2xl font-semibold mb-4">
                  {service.title}
                </h3>

                <p className="text-slate-400 leading-7">
                  {service.desc}
                </p>

              </div>

              <button className=" mt-8 w-12 h-12
                rounded-full border border-slate-700 flex items-center justify-center group-hover:bg-cyan-500 group-hover:border-cyan-500 transition">
                <FaArrowRight />
              </button>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Services;