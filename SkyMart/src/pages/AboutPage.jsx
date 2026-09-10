import React from "react";
import { useNavigate } from "react-router";

const AboutPage = () => {
  let navigate=useNavigate();
  return (
    <div className="min-h-screen bg-[#0b0b0b] text-white">
      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-6 md:px-10 py-20">
        {/* Hero */}
        <section className="text-center mb-16">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-lime-400 text-black text-2xl font-bold">
            ⚡
          </div>
          <h1 className="text-4xl md:text-5xl font-bold">
            About <span className="text-lime-400">SkyMart</span>
          </h1>
          <p className="mt-5 max-w-2xl mx-auto text-base text-gray-500 leading-7">
            SkyMart is a next-generation e-commerce platform built to make
            online shopping fast, fair, and enjoyable — for everyone.
          </p>
        </section>
        {/* Stats */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-14">
          <StatCard
            value="20K+"
            label="Products"
            icon="◉"
          />
          <StatCard
            value="50K+"
            label="Happy Customers"
            icon="♙"
          />

          <StatCard
            value="4.9"
            label="Avg. Rating"
            icon="☆"
          />

          <StatCard
            value="99%"
            label="On-time Delivery"
            icon="◈"
          />

        </section>


        {/* Our Story */}
        <section className="border border-gray-700 rounded-2xl p-8 md:p-10 mb-12">

          <h2 className="text-xl md:text-2xl font-semibold mb-6">
            Our Story
          </h2>

          <div className="space-y-5 text-sm md:text-base leading-7 text-gray-500">

            <p>
              SkyMart started in 2022 as a small side project — two engineers
              tired of bloated, slow e-commerce experiences. We asked
              ourselves: what if shopping online was actually enjoyable?
            </p>

            <p>
              Three years later, SkyMart serves over 50,000 customers across
              the country. We stock electronics, fashion, jewelry, and
              everyday essentials — all at prices that don't require a second
              mortgage.
            </p>

            <p>
              We're still the same team at heart: obsessed with speed,
              transparency, and making you feel good about every purchase you
              make here.
            </p>

          </div>

        </section>


        {/* What We Stand For */}
        <section className="mb-12">

          <h2 className="text-center text-xl md:text-2xl font-semibold mb-7">
            What We Stand For
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

            <ValueCard
              icon="✓"
              title="Trust"
              text="Every product is verified for quality and authenticity before listing."
            />

            <ValueCard
              icon="⚡"
              title="Speed"
              text="We obsess over delivery times so your orders arrive when promised."
            />

            <ValueCard
              icon="♡"
              title="Community"
              text="Built around customer feedback, not just business metrics."
            />

            <ValueCard
              icon="☆"
              title="Quality"
              text="We curate the best — no filler, no junk, just great products."
            />

          </div>

        </section>


        {/* Team */}
        <section className="mb-12">

          <h2 className="text-center text-xl md:text-2xl font-semibold mb-7">
            Meet the Team
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">

            <TeamCard
              letter="A"
              name="Aryan Shah"
              role="Founder & CEO"
              color="bg-lime-400"
            />

            <TeamCard
              letter="P"
              name="Priya Mehta"
              role="Head of Product"
              color="bg-blue-500"
            />

            <TeamCard
              letter="R"
              name="Rohan Verma"
              role="Lead Engineer"
              color="bg-purple-500"
            />

            <TeamCard
              letter="S"
              name="Sneha Kapoor"
              role="Design Director"
              color="bg-red-500"
            />

          </div>

        </section>


        {/* CTA */}
        <section className="border border-lime-900/60 rounded-2xl py-10 px-6 text-center">

          <h2 className="text-xl md:text-2xl font-semibold">
            Ready to shop?
          </h2>

          <p className="text-sm text-gray-500 mt-3">
            Explore thousands of products at unbeatable prices.
          </p>

          <button 
          onClick={()=>{navigate('/main/shop')}}
          className="mt-6 bg-lime-400 hover:bg-lime-300 text-black font-semibold text-sm px-8 py-3.5 rounded-lg transition">
            Browse Products →
          </button>

        </section>

      </main>


      {/* Footer */}
      <footer className="border-t border-gray-800 py-7 text-center">

        <h3 className="text-base font-semibold text-lime-400">
          SkyMart
        </h3>

        <p className="text-xs text-gray-600 mt-2">
          © 2025 SkyMart · Built with React · Tailwind · TanStack Query
        </p>

      </footer>

    </div>
  );
};


/* ============================= */
/* Stat Card */
/* ============================= */

const StatCard = ({ value, label, icon }) => {
  return (
    <div className="border border-gray-700 rounded-2xl py-7 px-4 text-center">

      <div className="text-lime-400 text-lg mb-3">
        {icon}
      </div>

      <h3 className="font-semibold text-lg">
        {value}
      </h3>

      <p className="text-xs text-gray-600 mt-2">
        {label}
      </p>

    </div>
  );
};


/* ============================= */
/* Value Card */
/* ============================= */

const ValueCard = ({ icon, title, text }) => {
  return (
    <div className="border border-gray-700 rounded-2xl p-6 md:p-7 flex gap-5">

      <div className="shrink-0 h-10 w-10 rounded-xl bg-lime-400/10 text-lime-400 flex items-center justify-center text-base">
        {icon}
      </div>

      <div>

        <h3 className="text-base font-semibold">
          {title}
        </h3>

        <p className="text-sm text-gray-500 mt-2 leading-6">
          {text}
        </p>

      </div>

    </div>
  );
};


/* ============================= */
/* Team Card */
/* ============================= */

const TeamCard = ({ letter, name, role, color }) => {
  return (
    <div className="border border-gray-700 rounded-2xl py-7 px-4 text-center">

      <div
        className={`mx-auto h-12 w-12 rounded-xl ${color} flex items-center justify-center text-black text-base font-bold`}
      >
        {letter}
      </div>

      <h3 className="text-sm md:text-base font-medium mt-4">
        {name}
      </h3>

      <p className="text-xs text-gray-600 mt-2">
        {role}
      </p>

    </div>
  );
};

export default AboutPage;