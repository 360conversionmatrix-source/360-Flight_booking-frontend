import img from "/plane.jpg";
import img2 from "/Frame.png";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { FaArrowDownLong } from "react-icons/fa6";
import AboutSection from "../Components/AboutSection";

function Landing() {
  const [formData, setFormData] = useState({
    first_name: '', last_name: '', Address: '', City: '',
    reason: '', zipcode: '', phone: '', email: '', subscribe: false,
  });
  const [openFaq, setOpenFaq] = useState(null);
  const [status, setStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const toggleFAQ = (index) => { setOpenFaq(openFaq === index ? null : index); };

  useEffect(() => {
    const script = document.createElement('script');
    script.type = 'text/javascript';
    script.async = true;
    script.src = `https://api.trustedform.com/trustedform.js?field=xxTrustedFormCertUrl&use_tagged_consent=true&l=${new Date().getTime()}${Math.random()}`;
    const s = document.getElementsByTagName('script')[0];
    if (s) s.parentNode.insertBefore(script, s);
    return () => { if (script?.parentNode) script.parentNode.removeChild(script); };
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    const certField = document.getElementById("xxTrustedFormCertUrl");
    const certUrl = certField ? certField.value : "";
    try {
      const response = await fetch("https://three60quotesbackend.onrender.com/planes/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, xxTrustedFormCertUrl: certUrl }),
      });
      if (response.ok) {
        setStatus({ type: 'success', message: 'Form submitted successfully!' });
        setFormData({ first_name: '', last_name: '', Address: '', City: '', reason: '', zipcode: '', phone: '', email: '', subscribe: false });
      } else {
        setStatus({ type: 'error', message: 'Failed to submit form.' });
      }
    } catch (error) {
      setStatus({ type: 'error', message: 'Error connecting to server.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const logoImages = ['https://res.cloudinary.com/diicgo6ay/image/upload/v1774371322/Emirates_m3syiq.png','https://res.cloudinary.com/diicgo6ay/image/upload/v1774371322/United_gortut.png','https://res.cloudinary.com/diicgo6ay/image/upload/v1774371321/American_r6pq8j.png','https://res.cloudinary.com/diicgo6ay/image/upload/v1774371320/British_sgplki.png','https://res.cloudinary.com/diicgo6ay/image/upload/v1774371020/canada_umvx2j.png','https://res.cloudinary.com/diicgo6ay/image/upload/v1774373456/Avelo_pjusvs.png','https://res.cloudinary.com/diicgo6ay/image/upload/v1774372040/Delta_ymzp2l.png','https://res.cloudinary.com/diicgo6ay/image/upload/v1774372040/Fronttier_dbd8pd.png'];
  const faqs = [{ q: "How do I know my booking is confirmed?", a: "Once your payment is processed, you will receive a confirmation email within 15 minutes." }, { q: "Can I book a flight for someone else?", a: "Yes. Ensure the passenger's name matches their ID exactly." }, { q: "Are prices per person?", a: "Initial search results are per person. Full breakdown shown at checkout." }, { q: "How can I cancel?", a: "Request cancellation through 'My Bookings'. Refund depends on fare type." }];

  return (
    <div className="overflow-x-hidden">
      {/* --- HERO SECTION --- */}
      <section className="relative min-h-screen w-full">
        <div id="home" className="relative min-h-screen font-sans selection:bg-blue-500 selection:text-white w-full">
          
          <div className="absolute inset-0 z-0 w-full">
            <div className="hidden ml-10 sm:block w-full md:w-1/2 mt-22 md:mt-0 absolute md:top-[17%] text-center md:text-start ">
              <h1 className="text-white text-4xl sm:text-5xl md:text-7xl font-bold leading-tight drop-shadow-2xl font-['Datatype',monospace]">
                24/7 Airline <br /> Reservations & <br /> Support Desk
              </h1>
            </div>
            <img src={img} className="w-full h-[99%] md:h-[94%] object-cover" alt="Background" />
            <div className="absolute inset-0 sm:bg-black/40 md:bg-transparent"></div> {/* Overlay for mobile readability */}
          </div>

          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between min-h-screen w-full px-6 py-12 max-w-7xl mx-auto">
            
            {/* Left Side: Headline */}
            <div className="sm:hidden w-full md:w-1/2 mt-22 md:mt-0 md:absolute md:top-[17%] text-center md:text-start ">
              <h1 className="text-white text-4xl sm:text-5xl md:text-7xl font-bold leading-tight drop-shadow-2xl font-['Datatype',monospace]">
                24/7 Airline <br /> Reservations & <br /> Support Desk
              </h1>
            </div>
             
            {/* Right Side: Form */}
            <div className="w-full max-w-[480px] mt-10 md:mt-0 md:ml-auto bg-white/10 backdrop-blur-md border border-white/20 rounded-[30px] md:rounded-[40px] p-6 md:p-8 shadow-2xl">
              <h2 className="text-white text-xl md:text-2xl font-semibold mb-6 text-center">Get your Free Quotes now</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <input type="hidden" name="xxTrustedFormCertUrl" id="xxTrustedFormCertUrl" />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input type="text" name="first_name" required placeholder="First Name" value={formData.first_name} onChange={handleChange} className="w-full bg-white/10 border border-white/20 p-3 rounded-2xl text-white placeholder:text-white/30 focus:outline-none" />
                  <input type="text" name="last_name" required placeholder="Last Name" value={formData.last_name} onChange={handleChange} className="w-full bg-white/10 border border-white/20 p-3 rounded-2xl text-white placeholder:text-white/30 focus:outline-none" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input type="text" name="Address" required placeholder="Address" value={formData.Address} onChange={handleChange} className="w-full bg-white/10 border border-white/20 p-3 rounded-2xl text-white placeholder:text-white/30" />
                  <input type="text" name="City" required placeholder="City" value={formData.City} onChange={handleChange} className="w-full bg-white/10 border border-white/20 p-3 rounded-2xl text-white placeholder:text-white/30" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <select name="reason" value={formData.reason} onChange={handleChange} className="w-full bg-white/10 border border-white/20 p-3 rounded-2xl text-white">
                    <option value="" className="text-black">Select State</option>
              <option value="Alabama" className="text-black">Alabama</option>
              <option value="Alaska" className="text-black">Alaska</option>
              <option value="Arizona" className="text-black">Arizona</option>
              <option value="Arkansas" className="text-black">Arkansas</option>
              <option value="California" className="text-black">California</option>
              <option value="Colorado" className="text-black">Colorado</option>
              <option value="Connecticut" className="text-black">Connecticut</option>
              <option value="Delaware" className="text-black">Delaware</option>
              <option value="Florida" className="text-black">Florida</option>
              <option value="Georgia" className="text-black">Georgia</option>
              <option value="Hawaii" className="text-black">Hawaii</option>
              <option value="Idaho" className="text-black">Idaho</option>
              <option value="Illinois" className="text-black">Illinois</option>
              <option value="Indiana" className="text-black">Indiana</option>
              <option value="Iowa" className="text-black">Iowa</option>
              <option value="Kansas" className="text-black">Kansas</option>
              <option value="Kentucky" className="text-black">Kentucky</option>
              <option value="Louisiana" className="text-black">Louisiana</option>
              <option value="Maine" className="text-black">Maine</option>
              <option value="Maryland" className="text-black">Maryland</option>
              <option value="Massachusetts" className="text-black">Massachusetts</option>
              <option value="Michigan" className="text-black">Michigan</option>
              <option value="Minnesota" className="text-black">Minnesota</option>
              <option value="Mississippi" className="text-black">Mississippi</option>
              <option value="Missouri" className="text-black">Missouri</option>
              <option value="Montana" className="text-black">Montana</option>
              <option value="Nebraska" className="text-black">Nebraska</option>
              <option value="Nevada" className="text-black">Nevada</option>
              <option value="New Hampshire" className="text-black">New Hampshire</option>
              <option value="New Jersey" className="text-black">New Jersey</option>
              <option value="New Mexico" className="text-black">New Mexico</option>
              <option value="New York" className="text-black">New York</option>
              <option value="North Carolina" className="text-black">North Carolina</option>
              <option value="North Dakota" className="text-black">North Dakota</option>
              <option value="Ohio" className="text-black">Ohio</option>
              <option value="Oklahoma" className="text-black">Oklahoma</option>
              <option value="Oregon" className="text-black">Oregon</option>
              <option value="Pennsylvania" className="text-black">Pennsylvania</option>
              <option value="Rhode Island" className="text-black">Rhode Island</option>
              <option value="South Carolina" className="text-black">South Carolina</option>
              <option value="South Dakota" className="text-black">South Dakota</option>
              <option value="Tennessee" className="text-black">Tennessee</option>
              <option value="Texas" className="text-black">Texas</option>
              <option value="Utah" className="text-black">Utah</option>
              <option value="Vermont" className="text-black">Vermont</option>
              <option value="Virginia" className="text-black">Virginia</option>
              <option value="Washington" className="text-black">Washington</option>
              <option value="West Virginia" className="text-black">West Virginia</option>
              <option value="Wisconsin" className="text-black">Wisconsin</option>
              <option value="Wyoming" className="text-black">Wyoming</option>
                  </select>
                  <input type="text" name="zipcode" required placeholder="Zip Code" value={formData.zipcode} onChange={handleChange} className="w-full bg-white/10 border border-white/20 p-3 rounded-2xl text-white placeholder:text-white/30" />
                </div>
                <input type="tel" name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} className="w-full bg-white/10 border border-white/20 p-3 rounded-2xl text-white placeholder:text-white/30" />
                <input type="email" name="email" required placeholder="E-mail" value={formData.email} onChange={handleChange} className="w-full bg-white/10 border border-white/20 p-3 rounded-2xl text-white placeholder:text-white/30" />
                
                <div className="flex items-start gap-2 text-[10px] text-white/70 leading-tight bg-black/20 p-3 rounded-xl">
                  <input type="checkbox" id="subscribe" name="subscribe" checked={formData.subscribe} onChange={handleChange} className="mt-0.5" />
                  <label htmlFor="subscribe">Agree to <Link to="/terms" className="underline">Terms</Link> and <Link to="/privacy" className="underline">Privacy</Link>I agree to receive telemarketing calls and pre-recorded messages via an autodialed phone system, even if my telephone number is a 
          mobile number that is currently listed on any state, federal or corporate “Do Not Call” list.</label> 
                </div>
                <button type="submit" disabled={isSubmitting} className={`w-full bg-[#0685B1] hover:bg-[#066483] text-white font-bold py-4 rounded-2xl transition-all ${isSubmitting ? 'opacity-50' : ''}`}>
                  {isSubmitting ? 'Processing...' : 'Get Started'}
                </button>
              </form>
            </div>
          </div>
          <img src={img2} className="absolute bottom-0 w-full z-20 pointer-events-none" alt="" />
          <button className="absolute bottom-10 md:bottom-auto md:top-[90%] z-30 px-5 py-7 bg-[#0685B1] rounded-full text-white text-2xl left-[42%] md:left-[48%] hidden sm:flex">
            <FaArrowDownLong />
          </button>
        </div>
      </section>

      {/* --- PLANES/AIRLINES SECTION --- */}
      <section className="mt-10 bg-gray-50 py-16 px-4 font-sans">
        <div className="max-w-6xl mx-auto">
          <div id="Why" className="text-center mb-10">
            <h2 className="text-3xl md:text-5xl font-serif mb-4">Find Best <span className="font-bold">Airlines</span></h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 border-t border-l border-gray-200">
            {logoImages.map((item, i) => (
              <div key={i} className="flex items-center justify-center p-6 md:p-8 border-b border-r border-gray-200 grayscale hover:grayscale-0 transition duration-300">
                <img src={item} alt="Airline" className="h-8 md:h-12 object-contain" />
              </div>
            ))}
          </div>

          <div className="text-center mb-12 mt-16">
            <h2 className="text-3xl md:text-5xl font-serif mb-4">Why <span className="font-bold">choose</span> us?</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
            {[
              { title: "Best Price Guarantee", color: "#3E5CB8", icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" },
              { title: "Smart & Flexible Booking", color: "#E98B6D", icon: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" },
              { title: "24/7 Global Support", color: "#f0a78e", icon: "M12 1a9 9 0 00-9 9v4a5 5 0 005 5h1v-6H7v-3a5 5 0 0110 0v3h-2v6h1a5 5 0 005-5v-4a9 9 0 00-9-9z" }
            ].map((feature, i) => (
              <div key={i} style={{ backgroundColor: feature.color }} className="rounded-3xl md:rounded-full py-16 md:py-24 px-10 text-center text-white flex flex-col items-center shadow-lg">
                <div className="bg-white p-4 rounded-full mb-6">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" style={{ color: feature.color }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={feature.icon} />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-sm opacity-90 leading-relaxed">Dedicated service ensuring your travel is smooth and cost-effective.</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <AboutSection />

      <section id="faq" className="bg-gray-50 py-16 px-4">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-10 text-center text-2xl md:text-3xl font-bold text-slate-800">Frequently Asked Questions</h2>
          <div className="rounded-lg border border-gray-200 bg-white shadow-sm overflow-hidden">
            {faqs.map((faq, idx) => (
              <div key={idx} className="border-b border-gray-100 last:border-0">
                <button onClick={() => toggleFAQ(idx)} className="flex w-full items-center justify-between p-5 md:p-6 text-left hover:bg-gray-50">
                  <span className="text-base md:text-lg font-medium text-slate-700">{faq.q}</span>
                  <span className={`text-2xl text-[#0685B1] transition-transform ${openFaq === idx ? 'rotate-45' : ''}`}>+</span>
                </button>
                <div className={`transition-all duration-300 overflow-hidden ${openFaq === idx ? 'max-h-96' : 'max-h-0'}`}>
                  <p className="px-6 pb-6 text-gray-500 text-sm md:text-base leading-relaxed">{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Landing;