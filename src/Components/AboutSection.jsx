import React from 'react';
import { Globe, ShieldCheck, Clock, ChevronRight } from 'lucide-react';

const AboutSection = () => {
  const features = [
    {
      icon: <Globe size={24} className="text-[#0066FF]" />,
      title: "Global Connectivity",
      description: "Access real-time schedules from over 500+ global airlines instantly."
    },
    {
      icon: <ShieldCheck size={24} className="text-[#FF9900]" />, // Orange accent from the Figma
      title: "Transparent Pricing",
      description: "We show the total cost upfront. No hidden fees, no surprises at checkout."
    },
    {
      icon: <Clock size={24} className="text-[#0066FF]" />,
      title: "24/7 Support",
      description: "A human-led support team ready to assist you at every stage of your trip."
    }
  ];

  return (
    <section id='About' className="bg-white text-[#1A1D1F] py-20 px-6" style={{ fontFamily: 'Roboto, sans-serif' }}>
      <div className="max-w-6xl mx-auto">
        
        {/* Top Header Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <span className="inline-block py-1 px-3 rounded-full bg-blue-50 text-[#0685B1] text-xs font-bold tracking-wider uppercase mb-6">
              Our Journey
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-[#11142D] mb-6 leading-tight">
              Flying the world <br />
              <span className="text-[#0685B1]">should be simple.</span>
            </h2>
            <p className="text-lg text-[#808191] leading-relaxed mb-8">
              We started with a simple mission: to take the stress out of travel by 
              combining smart data with a human touch. Whether it's home for the holidays 
              or a global adventure, we help you fly smarter.
            </p>
            <button className="flex items-center gap-2 bg-[#0685B1] hover:bg-[#05749c] text-white py-4 px-8 rounded-2xl font-bold transition-all shadow-lg shadow-blue-200 group">
              <span><a href="#home" className="text-white">Get Started Now</a></span>
              <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Visual Card - Matching Figma's clean UI look */}
          <div className="relative">
            <div className="relative">
  <div className="shadow-xl rounded-[40px] overflow-hidden w-full h-[400px]">
    <video
      src="/video.mp4"   // place your video in the public folder
      autoPlay
      loop
      muted
      playsInline
      className="w-full h-full object-cover object-center scale-130"
    />
  </div>
</div>
            
            {/* Floating Element */}
            <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-3xl shadow-2xl border border-zinc-50 hidden md:block">
               <div className="flex items-center gap-3">
                 <div className="bg-orange-100 p-2 rounded-xl">
                    <ShieldCheck size={20} className="text-[#FF9900]" />
                 </div>
                 <span className="text-sm font-bold text-[#11142D]">100% Secure</span>
               </div>
            </div>
          </div>
        </div>

        {/* Icons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="p-8 rounded-[28px] bg-white hover:text-white border border-[#EFEFEF] hover:border-[#0685B1]/20 hover:shadow-2xl hover:shadow-blue-100/50 transition-all group">
              <div className="mb-6 inline-flex p-4 rounded-2xl bg-[#F4F7FE]  transition-colors">
                {feature.icon}
              </div>
              <h3 className="text-[#11142D] font-bold text-xl mb-3">{feature.title}</h3>
              <p className="text-[#808191] text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;