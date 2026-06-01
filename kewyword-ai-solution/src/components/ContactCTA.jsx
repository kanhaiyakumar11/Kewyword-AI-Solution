import React from "react";
import { FaArrowRight } from "react-icons/fa";

function ContactCTA() {
  return (
    <section id="contact" className="bg-slate-950 py-16">
      <div className="max-w-6xl mx-auto px-6">

        <div className=" bg-[#111827] border border-slate-800 rounded-3xl px-8 md:px-12 py-10">

          <div className="grid md:grid-cols-2 gap-8 items-center">

            <div>

              <span className="text-cyan-400 text-sm font-medium uppercase tracking-wider">
                Let's Work Together
              </span>

              <h2 className="text-3xl md:text-4xl font-bold mt-3 leading-tight text-white">
                Ready To Grow Your Business
                With AI Marketing?
              </h2>

              <p className="text-slate-400 mt-4 leading-7">
                Increase visibility, generate quality leads,
                and grow faster with data-driven AI marketing
                solutions tailored for your business.
              </p>

            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-start md:justify-end">

              <a href="tel:+919999999999" className=" px-6 py-3
                rounded-full
                border
                border-slate-700
                text-white
                text-center
                hover:border-cyan-400
                transition">
                Call Now 
                
                </a>

              <a href="mailto:info@kewywordai.com" className=" px-6 py-3
                rounded-full
                bg-orange-500
                hover:bg-orange-600
                text-white
                flex
                items-center
                justify-center
                gap-2
                transition">
                Free Consultation
                <FaArrowRight />
              </a>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default ContactCTA;