import React, { useState, useEffect } from 'react';
import { Target, Search, Share2, Megaphone, MousePointerClick, Mail, Video, Palette, ArrowRight, X, CheckCircle, Sparkles, Award, TrendingUp } from 'lucide-react';

const Service = () => {
  const [selectedService, setSelectedService] = useState(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  // ---------------------------------------------------------
  // 💎 PREMIUM MEDIUM COLOR PANEL
  // Options: 'sky' | 'rose' | 'emerald' | 'violet' | 'orangeRed'
  // ---------------------------------------------------------
  const colorPanel = 'orangeRed';

  const theme = {
    sky: {
      primary: 'bg-sky-500',
      primaryHover: 'hover:bg-sky-600',
      text: 'text-sky-600',
      deepText: 'text-sky-800',
      lightBg: 'bg-sky-50',
      border: 'border-sky-200',
      gradient: 'bg-gradient-to-r from-sky-400 to-blue-500',
      softGradient: 'bg-gradient-to-br from-slate-50 via-sky-50 to-white',
      iconBg: 'bg-sky-100 text-sky-600',
      ring: 'ring-sky-500/20'
    },
    rose: {
      primary: 'bg-rose-500',
      primaryHover: 'hover:bg-rose-600',
      text: 'text-rose-600',
      deepText: 'text-rose-800',
      lightBg: 'bg-rose-50',
      border: 'border-rose-200',
      gradient: 'bg-gradient-to-r from-rose-400 to-pink-500',
      softGradient: 'bg-gradient-to-br from-slate-50 via-rose-50 to-white',
      iconBg: 'bg-rose-100 text-rose-600',
      ring: 'ring-rose-500/20'
    },
    emerald: {
      primary: 'bg-emerald-500',
      primaryHover: 'hover:bg-emerald-600',
      text: 'text-emerald-600',
      deepText: 'text-emerald-800',
      lightBg: 'bg-emerald-50',
      border: 'border-emerald-200',
      gradient: 'bg-gradient-to-r from-emerald-400 to-teal-500',
      softGradient: 'bg-gradient-to-br from-slate-50 via-emerald-50 to-white',
      iconBg: 'bg-emerald-100 text-emerald-600',
      ring: 'ring-emerald-500/20'
    },
    violet: {
      primary: 'bg-violet-500',
      primaryHover: 'hover:bg-violet-600',
      text: 'text-violet-600',
      deepText: 'text-violet-800',
      lightBg: 'bg-violet-50',
      border: 'border-violet-200',
      gradient: 'bg-gradient-to-r from-violet-400 to-purple-500',
      softGradient: 'bg-gradient-to-br from-slate-50 via-violet-50 to-white',
      iconBg: 'bg-violet-100 text-violet-600',
      ring: 'ring-violet-500/20'
    },
    orangeRed: {
      primary: 'bg-orange-500',
      primaryHover: 'hover:bg-orange-600',
      text: 'text-orange-600',
      deepText: 'text-red-700',
      lightBg: 'bg-orange-50',
      border: 'border-orange-200',
      gradient: 'bg-orange-500',
      softGradient: 'bg-gradient-to-r from-gray-100 via-orange-100 to-red-100',
      iconBg: 'bg-orange-100 text-orange-600',
      ring: 'ring-orange-500/20'
    }
  }[colorPanel];

  const services = [
    // ROW 1
    { 
      title: "Lead Generation", 
      type: "text", 
      icon: <Target className="w-8 h-8" />,
      // ✨ ADDED: Image specific to this service
      img: "got/image2.jpeg", 
      details: {
        description: "We design high-converting funnels that attract qualified prospects and turn them into paying customers.",
        list: ["Landing page optimization", "Paid campaigns", "CRM integration", "Conversion tracking", "Automated follow-ups"],
        footer: "We don’t just generate leads — we generate sales-ready leads.",
        extraInfo: "Our approach combines data-driven insights with creative strategies to ensure your pipeline stays full of potential.",
        stats: "150% Avg Increase in Leads"
      }
    },
    { type: "image", img: "got/image2.jpeg" },
    { 
      title: "Search Engine Optimization (SEO)", 
      type: "text", 
      icon: <Search className="w-8 h-8" />,
      // ✨ ADDED: Image specific to this service
      img: "got/image9.jpeg", 
      details: {
        description: "Rank higher. Get discovered. Stay ahead. Our SEO strategies help your website appear on top search results organically.",
        list: ["On-page & technical SEO", "Keyword research", "Competitor analysis", "Link building", "Local SEO optimization"],
        footer: "More visibility = More traffic = More revenue.",
        extraInfo: "We use ethical white-hat techniques to build sustainable rankings that stand the test of time.",
        stats: "Top 3 Ranking Guarantee"
      }
    },
    { type: "image", img: "got/image9.jpeg" },
    
    // ROW 2
    { type: "image", img: "got/image7.jpeg" },
    { 
      title: "Social Media Optimization (SMO)", 
      type: "text", 
      icon: <Share2 className="w-8 h-8" />,
      // ✨ ADDED: Image specific to this service
      img: "got/image7.jpeg", 
      details: {
        description: "Build credibility and brand authority across platforms. We optimize your profiles, create engaging content, and grow your audience organically.",
        list: ["Facebook Optimization", "Instagram Growth", "LinkedIn Branding", "Twitter Management", "Profile Optimization"],
        footer: "Build a loyal community around your brand.",
        extraInfo: "Turn your social profiles into powerful assets that drive engagement and loyalty.",
        stats: "10k+ Followers Growth"
      }
    },
    { type: "image", img: "got/image5.jpeg" },
    { 
      title: "Social Media Marketing (SMM)", 
      type: "text", 
      icon: <Megaphone className="w-8 h-8" />,
      // ✨ ADDED: Image specific to this service
      img: "got/image5.jpeg", 
      details: {
        description: "Turn followers into customers with powerful paid campaigns. We create ads that convert — not just impressions.",
        list: ["Targeted ad campaigns", "Audience research", "Creative ad design", "Retargeting strategies", "ROI-focused performance tracking"],
        footer: "Maximize your ad spend efficiency.",
        extraInfo: "Creative visuals combined with precise targeting to lower your CPA.",
        stats: "3x ROAS Average"
      }
    },

    // ROW 3
    { 
      title: "Google Ads & PPC", 
      type: "text", 
      icon: <MousePointerClick className="w-8 h-8" />,
      // ✨ ADDED: Image specific to this service
      img: "got/image10.jpeg", 
      details: {
        description: "Instant visibility. Immediate results. We run high-performing campaigns on Google Search, Display Networks, and YouTube.",
        list: ["Keyword bidding strategies", "Competitor targeting", "Conversion optimization", "Budget management", "YouTube Advertising"],
        footer: "Maximize ROI with smart PPC management.",
        extraInfo: "Stop wasting budget on clicks that don't convert. We optimize every step of the journey.",
        stats: "40% Lower CPC"
      }
    },
    { type: "image", img: "got/image10.jpeg" },
    { 
      title: "Email Marketing", 
      type: "text", 
      icon: <Mail className="w-8 h-8" />,
      // ✨ ADDED: Image specific to this service
      img: "got/image4.jpeg", 
      details: {
        description: "Nurture leads. Retain customers. Increase repeat sales. Email marketing delivers one of the highest ROIs in digital marketing.",
        list: ["Automated email sequences", "Promotional campaigns", "Newsletter design", "CRM integration", "Performance analytics"],
        footer: "We make email marketing work for you.",
        extraInfo: "Personalized email journeys that speak directly to your customer's needs.",
        stats: "25% Open Rate"
      }
    },
    { type: "image", img: "/got/image4.jpeg" },

    // ROW 4
    { type: "image", img: "got/image8.jpeg" },
    { 
      title: "Video Making & Marketing", 
      type: "text", 
      icon: <Video className="w-8 h-8" />,
      // ✨ ADDED: Image specific to this service
      img: "got/image8.jpeg", 
      details: {
        description: "Video is the future of digital engagement. Engage your audience with high-impact visual storytelling.",
        list: ["Promotional videos", "Explainer videos", "Social media reels", "Product videos", "Corporate branding videos"],
        footer: "Stand out with professional video content.",
        extraInfo: "From script to screen, we produce videos that captivate and convert.",
        stats: "1M+ Video Views"
      }
    },
    { type: "image", img: "got/image3.jpeg" },
    { 
      title: "Branding & Logo Designing", 
      type: "text", 
      icon: <Palette className="w-8 h-8" />,
      // ✨ ADDED: Image specific to this service
      img: "got/image3.jpeg", 
      details: {
        description: "Your brand is your identity — make it unforgettable. We create brands that stand out and stay memorable.",
        list: ["Logo design", "Brand identity development", "Brand guidelines", "Visual storytelling", "Creative assets"],
        footer: "Define your visual presence today.",
        extraInfo: "A great brand builds trust before you even say a word.",
        stats: "100+ Brands Built"
      }
    },
  ];

  return (
    <section className={`${theme.softGradient}  relative overflow-hidden`} id="services">
      {/* CSS Grain Effect */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none z-10  "></div>

      {/* HEADER */}
      <div className=' text-center mb-20'>
        <div>
        </div>
       <h2 className="bg-linear-to-r from-black via-orange-500 to-red-500 bg-clip-text text-transparent text-3xl md:text-6xl font-extrabold  mb-6">
           Premium Services
       </h2>

      </div>

      {/* GRID */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2 px-1">
        {services.map((item, index) => (
          <div
            key={index}
            className={`h-96 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"}`}
            style={{ transitionDelay: `${index * 80}ms` }}
          >
            {item.type === "text" ? (
              <div className="group h-full">
                <div className="relative h-full p-8 flex flex-col justify-center items-start border border-slate-200/50 bg-white/70 backdrop-blur-sm shadow-lg hover:shadow-2xl transition-all duration-500 rounded-2xl overflow-hidden hover:-translate-y-3 hover:border-white">
                  
                  {/* Hover Glow Effect */}
                  <div className={`absolute inset-0 ${theme.lightBg} opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0`}></div>
                  
                  {/* Top Accent Line */}
                  <div className={`absolute top-0 left-0 w-full h-1 ${theme.gradient} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left z-10`}></div>

                  <div className={`relative z-10 mb-6 p-3 rounded-xl ${theme.iconBg} transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg`}>
                    {item.icon}
                  </div>

                  <h3 className="relative z-10 text-slate-800 text-xl font-bold mb-3">
                    {item.title}
                  </h3>

                  <p className="relative z-10 text-slate-500 text-sm mb-8 leading-relaxed">
                    Professional solutions tailored for business growth.
                  </p>

                  <button
                    onClick={() => setSelectedService(item)}
                    className={`relative z-10 flex items-center font-semibold text-sm uppercase tracking-wider ${theme.text} group/btn`}
                  >
                    Learn More
                    <ArrowRight className="ml-2 w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="h-full overflow-hidden rounded-2xl shadow-lg group relative">
                <div className={`absolute inset-0 bg-linear-to-t ${theme.gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-500 z-10`}></div>
                <img
                  src={item.img}
                  alt=""
                  className="w-full h-full object-cover transition-all duration-700 scale-110 group-hover:scale-125"
                />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* PREMIUM SPLIT MODAL */}
      {selectedService && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 backdrop-blur-md p-4 animate-fadeIn"
          onClick={() => setSelectedService(null)}
        >
          <div
            className="bg-white w-full max-w-5xl h-[90vh] md:h-[85vh] rounded-3xl shadow-2xl overflow-hidden relative flex flex-col md:flex-row animate-scaleIn"
            onClick={(e) => e.stopPropagation()}
          >
            
            {/* LEFT SIDE: IMAGE & GRADIENT (Hidden on mobile) */}
            <div className="hidden md:flex w-2/5 relative overflow-hidden bg-slate-900 flex-col justify-end p-10">
               {/* Background Image with Overlay */}
               {/* ✨ FIX: Now correctly uses selectedService.img because we added it to the data objects above */}
               <img 
                 src={selectedService.img || "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800"} 
                 className="absolute inset-0 w-full h-full object-cover opacity-30"
                 alt={selectedService.title}
               />
               <div className={`absolute inset-0 bg-linear-to-t from-black via-transparent to-transparent opacity-90`}></div>
               
               {/* Decorative Gradient Orb */}
               <div className={`absolute top-1/4 -left-20 w-72 h-72 ${theme.primary} rounded-full blur-3xl opacity-30`}></div>

               {/* Content */}
               <div className="relative z-10 text-white">
                 <div className="flex items-center gap-2 mb-4">
                    <div className={`p-2 rounded-lg bg-white/20 backdrop-blur-sm`}>
                        {React.cloneElement(selectedService.icon, { className: 'w-6 h-6 text-white' })}
                    </div>
                    <span className="text-sm font-semibold uppercase tracking-wider opacity-80">Service Details</span>
                 </div>
                 <h2 className="text-4xl font-bold mb-4 leading-tight">{selectedService.title}</h2>
                 <p className="text-white/70 text-sm leading-relaxed">
                     {selectedService.details.extraInfo || "Expert solutions to drive your business forward."}
                 </p>
                 
                 {/* Stats Pill */}
                 <div className="mt-8 inline-flex items-center gap-2 px-4 py-2 bg-white/10 border border-white/20 rounded-full backdrop-blur-sm">
                    <TrendingUp className="w-4 h-4" />
                    <span className="text-sm font-medium">{selectedService.details.stats}</span>
                 </div>
               </div>
            </div>

            {/* RIGHT SIDE: SCROLLABLE CONTENT */}
            <div className="w-full md:w-3/5 flex flex-col h-full relative">
                
                {/* STICKY TOP HEADER */}
                <div className="sticky top-0 z-20 bg-white/90 backdrop-blur-lg border-b border-slate-100 px-8 py-5 flex justify-between items-center">
                    <div className="flex items-center gap-3">
                       <div className={`p-2 rounded-lg ${theme.iconBg} md:hidden`}>
                           {selectedService.icon}
                       </div>
                       <h3 className="text-xl md:text-2xl font-bold text-slate-800">
                           {selectedService.title}
                       </h3>
                    </div>
                    <button 
                        onClick={() => setSelectedService(null)} 
                        className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 transition-colors"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* SCROLLABLE BODY */}
                <div className="flex-1 overflow-y-auto px-8 py-8">
                    <div className="space-y-8">
                        {/* Intro Section */}
                        <div>
                            <h4 className={`text-lg font-semibold mb-3 ${theme.deepText}`}>Overview</h4>
                            <p className="text-slate-600 leading-relaxed text-[15px]">
                                {selectedService.details.description}
                            </p>
                        </div>

                        {/* List Section */}
                        <div>
                            <h4 className={`text-lg font-semibold mb-4 ${theme.deepText}`}>Key Features</h4>
                            <div className="grid grid-cols-1 gap-3">
                                {selectedService.details.list.map((item, i) => (
                                    <div key={i} className="flex items-start gap-3 group">
                                        <div className={`mt-1 p-1 rounded-full ${theme.lightBg} ${theme.text} transition-all duration-300 group-hover:scale-110`}>
                                            <CheckCircle className="w-3.5 h-3.5" />
                                        </div>
                                        <span className="text-slate-700 text-sm font-medium">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Process Section (Extra Info) */}
                        <div className={`${theme.lightBg} border ${theme.border} rounded-xl p-6 relative overflow-hidden`}>
                            <div className={`absolute top-0 left-0 w-1.5 h-full ${theme.gradient}`}></div>
                            <h4 className={`font-semibold mb-2 ${theme.text}`}>Why it matters</h4>
                            <p className="text-slate-600 text-sm leading-relaxed">
                                {selectedService.details.footer}
                            </p>
                        </div>

                        {/* Extra "Fluff" for scrolling demo */}
                        <div className="border-t border-slate-100 pt-6">
                             <h4 className="text-lg font-semibold mb-3 text-slate-800">Our Process</h4>
                             <div className="space-y-4 text-sm text-slate-600">
                                <p><strong className="text-slate-700">1. Discovery:</strong> We analyze your current position and goals.</p>
                                <p><strong className="text-slate-700">2. Strategy:</strong> We craft a custom roadmap for success.</p>
                                <p><strong className="text-slate-700">3. Execution:</strong> Our team implements the plan with precision.</p>
                                <p><strong className="text-slate-700">4. Optimization:</strong> We continuously refine for better results.</p>
                             </div>
                        </div>
                    </div>
                </div>

                {/* BOTTOM CTA */}
                <div className="border-t border-slate-100 bg-white/90 backdrop-blur-lg px-8 py-5 flex flex-col sm:flex-row justify-between items-center gap-4">
                    <p className="text-slate-500 text-sm hidden sm:block">Ready to elevate your business?</p>
                   <button
  onClick={() => {
    setSelectedService(null); // close popup
    setTimeout(() => {
      document.getElementById("home")?.scrollIntoView({ behavior: "smooth" });
    }, 200);
  }}
  className={`w-full sm:w-auto ${theme.gradient} text-white font-semibold py-3.5 px-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2 hover:scale-[1.02] bg-amber-500`}
>
  Get in touch <ArrowRight className="w-4 h-4" />
</button>
                </div>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.95) translateY(10px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out forwards;
        }
        .animate-scaleIn {
          animation: scaleIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
    </section>
  );
};

export default Service