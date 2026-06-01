import React from "react";
import about from "../assets/about.mp4";

function AboutCompany() {
  return (
    <section id="about" className="bg-white/5 text-white py-15">

      <div className="max-w-7xl mx-auto px-5">

        {/* main section  */}

        <div className="grid lg:grid-cols-2 gap-15 items-center">

          {/* left */}

          <div>

            <span className="text-cyan-400 uppercase tracking-[3px] font-semibold">
              About Kewyword AI Solution
            </span>

            <h3 className="text-4xl md:text-4xl font-bold mt-3 leading-tight">

              We Help Businesses Grow Faster
              With AI-Powered Marketing

            </h3>

            <p className="text-slate-300 mt-6 leading-8">

              At Kewyword AI Solution, we combine artificial intelligence,
              digital marketing, and creative strategies to help businesses
              attract more customers, generate quality leads, and build a
              stronger online presence.

            </p>

            <p className="text-slate-300 mt-4 leading-8">

              Our goal is simple — help businesses grow with smarter
              marketing decisions, better visibility, and measurable results.
              Whether you're a startup, local business, or growing brand,
              we create strategies that deliver real impact.

            </p>

            {/* about Features */}

            <div className="grid sm:grid-cols-2 gap-4 mt-8">

              <div className="flex items-center gap-3">
                <span className="text-cyan-400">✓</span>
                AI Driven Marketing
              </div>

              <div className="flex items-center gap-3">
                <span className="text-cyan-400">✓</span>
                Smart SEO Strategies
              </div>

              <div className="flex items-center gap-3">
                <span className="text-cyan-400">✓</span>
                Lead Generation
              </div>

              <div className="flex items-center gap-3">
                <span className="text-cyan-400">✓</span>
                Performance Analytics
              </div>

              <div className="flex items-center gap-3">
                <span className="text-cyan-400">✓</span>
                Social Media Growth
              </div>

              <div className="flex items-center gap-3">
                <span className="text-cyan-400">✓</span>
                Dedicated Support
              </div>

            </div>

            <button className=" mt-8 bg-orange-500 hover:bg-orange-600
              px-8
              py-3
              rounded-full
              font-semibold
              transition
              duration-300
              shadow-lg">
              Let's Talk
              
               </button>

          </div>

          {/* Right Video section */}

          <div>

            <video
            
                src={about} autoPlay autoPlay controls className=" w-full rounded-3xl border border-slate-800 shadow-2xl">

                  </video>

          </div>

        </div>

        {/* Stats Section */}

        <div className="grid md:grid-cols-4 gap-6 mt-20">

          <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800 text-center">

            <h3 className="text-4xl font-bold text-cyan-400">
              100+
            </h3>

            <p className="text-slate-400 mt-2">
              Projects Delivered
            </p>

          </div>

          <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800 text-center">

            <h3 className="text-4xl font-bold text-cyan-400">
              50+
            </h3>

            <p className="text-slate-400 mt-2">
              Happy Clients
            </p>

          </div>

          <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800 text-center">

            <h3 className="text-4xl font-bold text-cyan-400">
              95%
            </h3>

            <p className="text-slate-400 mt-2">
              Client Satisfaction
            </p>

          </div>

          <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800 text-center">

            <h3 className="text-4xl font-bold text-cyan-400">
              24/7
            </h3>

            <p className="text-slate-400 mt-2">
              Support Available
            </p>

          </div>

        </div>

      </div>
    </section>
  );
}

export default AboutCompany;