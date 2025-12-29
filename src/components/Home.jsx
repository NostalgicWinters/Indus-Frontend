import React from "react";
import Chakra from '../assets/Ashok_Chakra_img.svg'
import Logo from '../assets/indiara_logo.png'
import NewsLetter from '../assets/Newletter@2x.png'
import Eco from '../assets/Subisidiaries.png'

const Home = () => {
  return (
    <div className="w-full bg-[#F5F6EC] text-[#0E1B2A]">
      {/* ================= NAVBAR ================= */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-gradient-to-r from-[#0B1A28] to-[#10263A] text-white">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
          <img className="-my-4" src={Logo}></img>
          <ul className="hidden md:flex gap-8 text-sm">
            <li>Home</li>
            <li>About Us</li>
            <li>Subsidiaries</li>
            <li>Projects & Innovation</li>
            <li>Internal Structure</li>
            <li>Newsletter & Media</li>
            <li>Join Us</li>
            <li>Contact & Connect</li>
          </ul>
        </div>
      </nav>

      {/* ================= HERO ================= */}
      <section className="pt-28 bg-gradient-to-r from-[#0B1A28] to-[#1A344F] text-white">
        {/*<div className="absolute inset-0 bg-gradient-to-r from-[#0A1B2A]/90 via-[#0A1B2A]/70 to-[#0A1B2A]/40" />*/}
        <div className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-serif leading-tight mb-6">
              Forging Futures,<br />Building Bharat
            </h1>
            <p className="text-sm text-gray-300 max-w-md mb-8">
              INDUS Rise Pvt. Ltd. – A holding company building self-reliant India
              through innovation, manufacturing and defence advancement.
            </p>

            <div className="flex gap-4">
              <button className="px-6 py-2 rounded-full border border-[#C6A15B] text-sm">
                Explore Ecosystem
              </button>
              <button className="px-6 py-2 rounded-full border border-[#C6A15B] text-sm">
                Join Us
              </button>
              <button className="px-6 py-2 rounded-full border border-[#C6A15B] text-sm">
                Our Subsidiaries
              </button>
            </div>
          </div>

          <div className="flex justify-center">
            <img src={Chakra}></img>
          </div>
        </div>
      </section>

      {/* ================= LATEST ISSUE ================= */}
      <section className="py-24 flex flex-col justify-center items-center gap-20">
        <h1 className="text-6xl flex"><u>LATEST ISSUE</u></h1>
        <div className="flex gap-6 justify-around">
            <img src={NewsLetter} className="h-138 px-6" />
            <div className="flex flex-col gap-26">
                <h1 className="text-[#0A1B2A] text-6xl" >Vol.01 - The Rise of a <br />Self-Reliant Bharat</h1>
                <p className="text-[#50462F] text-4xl">Defense tech ecosystems,<br /> Pharma sovereignty, AI policy,<br /> Agri 4.0 and industrial vision <br />for 2030.</p>
                <button className="bg-[#0A1B2A] text-amber-50 py-2 rounded-3xl border-6 border-[#50462F]" ><b>Read Full Issue</b></button>
            </div>
        </div>
      </section>

      {/* ================= ECOSYSTEM ================= */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-center text-6xl font-serif mb-16">
            <u>INDUS RISE ECOSYSTEM</u>
          </h2>

          <img src={Eco} />
        </div>
      </section>

      {/* ================= Middle Part ============================ */}
      <section>
        <div className="bg-[#0A1B2A] p-12 flex justify-center text-center">
          <p className="text-[#A59365] text-3xl"><span className="underline underline-offset-60">We document ideas not for today, but for</span><br/>the Bharat we build tomorrow.</p>
        </div>
      </section>

      {/* ================= CHALLENGES & SOLUTIONS ================= */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-center text-4xl font-serif mb-4">
            <u>INDIA’S CHALLENGES & SOLUTIONS</u>
          </h2>
          <p className="text-center text-xl text-gray-700 mb-12">
            Addressing critical national problems with strategic innovation and indigenous capabilities.
          </p>

          <div className="flex flex-row gap-90 mb-12">
            <text className="ml-50 text-3xl">CHALLENGES</text>
            <text className="text-3xl">SOLUTIONS</text>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              ["Heavy import dependency", "Build indigenous manufacturing ecosystem"],
              ["Defense vulnerabilities", "Unmanned systems & tactical production"],
              ["Pharma raw material imports", "API / KSM manufacturing"],
              ["Farmer income crisis", "Agri 4.0 & smart farming"],
              ["Brain drain", "Innovation & opportunity ecosystem"],
            ].map(([c, s], i) => (
              <React.Fragment key={i}>
                <div className="bg-[#0B1A28] text-white p-4 rounded-lg text-sm border-4 border-[#6d5c33]">
                  {c}
                </div>
                <div className="bg-[#0B1A28] text-white p-4 rounded-lg text-sm border-4 border-[#6d5c33]">
                  {s}
                </div>
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* ================= NEWSLETTER ================= */}
      <section className="bg-gradient-to-r from-[#0B1A28] to-[#10263A] text-white py-24">
        <div className="max-w-md mx-auto text-center px-6 flex flex-col justify-center items-center">
          <div className="flex justify-self-center border-2 border-[#6d5c33] rounded-xl p-2 mb-8 w-fit">
            <text>Stay Connected</text>
          </div>
          <h2 className="text-3xl font-serif mb-6">Join Our Mission</h2>

          <div className="flex bg-[#C6A15B] rounded-full overflow-hidden">
            <input
              className="flex-1 px-4 py-2 text-black outline-none"
              placeholder="Enter your email address"
            />
            <button className="px-6 py-2 text-sm font-semibold">
              Subscribe →
            </button>
          </div>

          <p className="text-xs text-gray-400 mt-4">
            We respect your privacy. Unsubscribe at any time.
          </p>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="bg-[#0B1A28] text-gray-300 py-16">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12 text-sm">
          <div>
            <img src={Logo} />
            <p className="font-semibold mb-2 text-[#B99741] text-3xl">INDIARA Pvt. Ltd.</p>
            <p>
              Building a self-reliant Bharat through innovation, manufacturing
              excellence and strategic autonomy.
            </p>
          </div>

          <div>
            <p className="font-semibold mb-2"><span className="text-[#B99741] text-3xl" >Company</span></p>
            <ul className="space-y-6">
              <li>Home</li>
              <li>About Us</li>
              <li>Subsidiaries</li>
              <li>Projects & Innovation</li>
            </ul>
          </div>

          <div>
            <p className="font-semibold mb-2"><span className="text-[#B99741] text-3xl" >Resources</span></p>
            <ul className="space-y-6">
              <li>Internal Structure</li>
              <li>Newsletter & Media</li>
              <li>Join Us</li>
              <li>Contact</li>
            </ul>
          </div>

          <div>
            <p className="font-semibold mb-2"><span className="text-[#B99741] text-3xl" >Legal</span></p>
            <ul className="space-y-6">
              <li>Privacy Policy</li>
              <li>Terms of Service</li>
              <li>Compliance</li>
              <li>Careers</li>
            </ul>
          </div>
        </div>

        <p className="text-center text-xs text-gray-500 mt-12">
          © 2025 INDIARA Rise Pvt. Ltd. All rights reserved.
        </p>
      </footer>
    </div>
  );
};

export default Home;
