import React from "react";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube, FaTwitter, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt,} from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-black text-white pt-20 pb-8 border-t border-slate-800">

      <div className="max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-5 md:grid-cols-2 gap-10">

          <div>

            <h2 className="text-3xl font-bold text-cyan-400">
              Kewyword AI
            </h2>

            <p className="text-slate-400 mt-6 leading-8">
              Kewyword AI Solution helps businesses
              grow through AI-powered digital marketing,
              SEO, content marketing, social media,
              and lead generation strategies.
            </p>

          </div>

          <div>

            <h3 className="text-xl font-semibold mb-6">
              What We Do
            </h3>

            <ul className="space-y-4 text-slate-400">

              <li>→ AI SEO Services</li>

              <li>→ AI Content Marketing</li>

              <li>→ AI Social Media Marketing</li>

              <li>→ AI Lead Generation</li>

            </ul>

          </div>


          <div>

            <h3 className="text-xl font-semibold mb-6">
              Service Areas
            </h3>

            <ul className="space-y-4 text-slate-400">

              <li>→ Noida</li>

              <li>→ Gurugram</li>

              <li>→ Delhi</li>

              <li>→ Ghaziabad</li>

              <li>→ Greater Noida</li>

            </ul>

          </div>

          <div>

            <h3 className="text-xl font-semibold mb-6">
              Contact Info
            </h3>

            <div className="space-y-5 text-slate-400">

              <div className="flex gap-3">
                <FaMapMarkerAlt className="mt-1 text-cyan-400" />
                <span>
                  B-03 UGF Tower 4, NX One,
                  Greater Noida, UP
                </span>
              </div>

              <div className="flex gap-3">
                <FaPhoneAlt className="text-cyan-400" />
                <span>+91 9717465600</span>
              </div>

              <div className="flex gap-3">
                <FaPhoneAlt className="text-cyan-400" />
                <span>+91 9560729386</span>
              </div>

              <div className="flex gap-3">
                <FaEnvelope className="text-cyan-400" />
                <span>info@kewywordai.com</span>
              </div>

            </div>

          </div>

          {/* CTA */}

          <div>

            <h3 className="text-xl font-semibold mb-6">
              Quick Actions
            </h3>

            <div className="space-y-4">

              <button className=" w-full bg-orange-500 hover:bg-orange-600
                py-4
                rounded-xl
                font-semibold
                transition"> View Portfolio </button>

              <button className=" w-full
                bg-orange-500
                hover:bg-orange-600
                py-4
                rounded-xl
                font-semibold
                transition"> Download Profile </button>

            </div>

          </div>

        </div>

        {/* Divider */}

        <div className="border-t border-slate-800 mt-16 pt-8">

          <div className="flex flex-col md:flex-row justify-between items-center gap-6">

            <p className="text-slate-400 text-center md:text-left">
              © 2026 Kewyword AI Solution. All Rights Reserved.
            </p>

            <div className="flex gap-6 text-xl">

              <a href="https://www.litostindia.in/digital-marketing-agency">
                <FaFacebookF />
              </a>

              <a href="https://www.litostindia.in/digital-marketing-agency">
                <FaLinkedinIn />
              </a>

              <a href="https://www.litostindia.in/digital-marketing-agency">
                <FaTwitter />
              </a>

              <a href="https://www.litostindia.in/digital-marketing-agency">
                <FaInstagram />
              </a>

              <a href="https://www.litostindia.in/digital-marketing-agency">
                <FaYoutube />
              </a>

            </div>

          </div>

        </div>

      </div>

    </footer>
  );
}

export default Footer;