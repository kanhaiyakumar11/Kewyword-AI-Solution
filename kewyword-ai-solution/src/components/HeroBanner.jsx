import React from "react";
import aiimagee from "../assets/aiimagee.jpg";
import backai from "../assets/backai.png";

function HeroBanner() {
  return (
    <>
     <section
  id="home"
  className="relative text-white pt-28 md:pt-32 pb-10 overflow-hidden"
>

  {/* Background Image */}

  <div className="absolute inset-0">

    <img
      src={backai}
      alt="Background"
      className="w-full h-full object-cover"
    />

    {/* Dark Overlay */}

    <div className="absolute inset-0 bg-black/70"></div>

  </div>

  {/* Content */}

  <div className="relative max-w-7xl mx-auto px-6 text-center">

    <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold">
      AI Digital Marketing
    </h1>

    <p className="text-slate-300 mt-4 text-base md:text-lg">
      Smart Growth Powered By Artificial Intelligence
    </p>

  </div>

</section>

      {/*Main Content */}
      <section className="bg-[#0B1120] text-white py-8 md:py-10">
        <div className="max-w-7xl mx-auto px-6">

          <div className="grid md:grid-cols-2 gap-10 md:gap-14 items-center">

            <div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold leading-tight">
                Why Your Business Needs
                <span className="block mt-1 text-cyan-400"> AI Digital Marketing Today </span>
              </h2>

              <p className="text-gray-300 mt-3 leading-7 md:leading-8">
                Modern customers search Google, explore social media,
                read reviews, and compare brands before making decisions.

                Businesses that fail to build a strong digital presence
                lose valuable customers every day.
              </p>

              <p className="text-gray-300 mt-3 leading-7 md:leading-8"> At{" "}
                <span className="text-cyan-400 font-semibold">Kewyword AI Solution </span>

                , we combine artificial intelligence, data-driven marketing,
                and creative strategies to accelerate business growth.
              </p>


              <div className="mt-4 space-y-3">
                <div>• AI Market Research</div>
                <div>• Consumer Behavior Analytics</div>
                <div>• Smart SEO Optimization</div>
                <div>• Social Media Growth</div>
              </div>

           <a href="https://www.litostindia.in/digital-marketing-agency"> <button className=" mt-6 bg-orange-500 hover:bg-orange-600
                  transition
                  px-6 md:px-8
                  py-3 md:py-4
                  rounded-full
                  font-semibold"> GET IN TOUCH </button>

              </a>

            </div>

            <div>

              <img src={aiimagee} alt="AI Marketing" className=" w-full rounded-2xl shadow-2xl"/>

            </div>

          </div>
        </div>

      </section>
    </>
  );
}

export default HeroBanner;