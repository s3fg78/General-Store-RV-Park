/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Bus, 
  Zap, 
  ShowerHead, 
  Dog, 
  ShoppingBag, 
  MapPin, 
  Phone, 
  Map, 
  Star,
  ChevronRight,
  Menu,
  X
} from "lucide-react";
import { useState } from "react";

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const fadeIn = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: "easeOut" }
  };

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Amenities", href: "#amenities" },
    { name: "The Store", href: "#store" },
    { name: "Location", href: "#location" },
  ];

  return (
    <div className="min-h-screen selection:bg-rust selection:text-cream">
      {/* Top bar */}
      <div className="bg-dark text-amber text-center py-2 px-5 font-accent text-[0.78rem] tracking-[0.18em] uppercase">
        📍 On US Route 50 · The Loneliest Road in America · Eureka, NV 89316
      </div>

      {/* Nav */}
      <nav className="bg-brown flex items-center justify-between px-10 h-[70px] sticky top-0 z-[100] shadow-[0_4px_20px_rgba(0,0,0,0.4)]">
        <a className="font-display text-xl sm:text-[1.3rem] font-black text-cream tracking-[0.04em] no-underline" href="#">
          <span className="text-amber">General Store</span> RV
        </a>
        
        {/* Desktop Nav */}
        <ul className="hidden md:flex gap-8 list-none">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a 
                href={link.href} 
                className="font-accent text-[0.8rem] tracking-[0.14em] uppercase text-parchment no-underline transition-colors hover:text-amber"
              >
                {link.name}
              </a>
            </li>
          ))}
          <li>
            <a 
              href="tel:+17752378208" 
              className="font-accent text-[0.8rem] tracking-[0.14em] uppercase text-amber no-underline flex items-center gap-2"
            >
              <Phone size={14} /> Call Us
            </a>
          </li>
        </ul>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-cream" 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Nav Overlay */}
      {isMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="fixed inset-0 top-[110px] bg-dark z-[101] md:hidden p-10"
        >
          <ul className="flex flex-col gap-8 list-none">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a 
                  href={link.href} 
                  onClick={() => setIsMenuOpen(false)}
                  className="font-accent text-xl tracking-[0.14em] uppercase text-parchment no-underline"
                >
                  {link.name}
                </a>
              </li>
            ))}
            <li>
              <a 
                href="tel:+17752378208" 
                className="font-accent text-xl tracking-[0.14em] uppercase text-amber no-underline flex items-center gap-2"
              >
                <Phone size={20} /> Call Us
              </a>
            </li>
          </ul>
        </motion.div>
      )}

      {/* Hero */}
      <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden bg-dark">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_120%_60%_at_50%_110%,#B84E2C44_0%,transparent_65%),radial-gradient(ellipse_80%_40%_at_70%_100%,#D4882A33_0%,transparent_60%),linear-gradient(180deg,#0d1a2a_0%,#1C3045_30%,#3E5C3A_62%,#6B7C5C_72%,#8A9970_78%,#c2a96e_82%,#d4b97a_85%,#e0c98a_88%,#EDE0C4_100%)]"></div>
        
        {/* Stars */}
        <div className="absolute top-0 left-0 w-full h-[60%] opacity-60">
          {[...Array(20)].map((_, i) => (
            <div 
              key={i} 
              className="absolute w-0.5 h-0.5 bg-white rounded-full" 
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                opacity: Math.random()
              }}
            />
          ))}
        </div>

        {/* Mountains */}
        <div className="absolute bottom-[28%] left-0 right-0 h-[220px]">
          <svg viewBox="0 0 1440 220" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
            <path d="M0,220 L0,160 L60,110 L120,140 L200,70 L290,120 L360,50 L440,100 L520,30 L600,90 L680,20 L760,80 L840,10 L920,75 L1000,35 L1080,90 L1150,45 L1230,100 L1310,60 L1380,120 L1440,80 L1440,220 Z" fill="#233A2A" opacity="0.9"/>
            <path d="M0,220 L0,180 L80,140 L160,165 L250,105 L340,150 L430,88 L510,130 L600,70 L690,115 L780,60 L860,110 L950,45 L1040,100 L1130,65 L1210,120 L1300,80 L1380,135 L1440,95 L1440,220 Z" fill="#1a2e1a" opacity="0.85"/>
            <path d="M0,220 L0,200 L100,170 L200,185 L300,145 L400,175 L500,130 L600,160 L700,115 L800,148 L900,100 L1000,140 L1100,110 L1200,155 L1300,125 L1440,165 L1440,220 Z" fill="#0d1a0d" opacity="0.7"/>
          </svg>
        </div>

        {/* Ground */}
        <div className="absolute bottom-0 left-0 right-0 h-[30%] bg-gradient-to-b from-[#c2a96e] via-[#d4b97a] to-parchment"></div>
        
        {/* Road */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 border-l-[90px] border-l-transparent border-r-[90px] border-r-transparent border-bottom-[320px] border-b-[#8A8070] opacity-50"></div>
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1.5 h-[200px] bg-[repeating-linear-gradient(180deg,var(--color-amber)_0px,var(--color-amber)_30px,transparent_30px,transparent_60px)] opacity-60"></div>

        {/* RV */}
        <motion.div 
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[27%] right-[8%] w-[160px] sm:w-[260px]"
        >
          <svg viewBox="0 0 320 160" xmlns="http://www.w3.org/2000/svg">
            <rect x="20" y="55" width="260" height="85" rx="8" fill="#D4882A"/>
            <rect x="25" y="60" width="250" height="75" rx="6" fill="#B8721E"/>
            <rect x="220" y="35" width="65" height="80" rx="8" fill="#C06820"/>
            <rect x="232" y="42" width="46" height="36" rx="4" fill="#7EB8C9" opacity="0.85"/>
            <rect x="20" y="95" width="265" height="12" fill="#3E2008" opacity="0.4"/>
            <rect x="45" y="68" width="36" height="28" rx="3" fill="#7EB8C9" opacity="0.8"/>
            <rect x="100" y="68" width="36" height="28" rx="3" fill="#7EB8C9" opacity="0.8"/>
            <rect x="155" y="68" width="36" height="28" rx="3" fill="#7EB8C9" opacity="0.8"/>
            <rect x="195" y="100" width="22" height="38" rx="2" fill="#8A5010"/>
            <circle cx="213" cy="120" r="2.5" fill="#D4882A"/>
            <circle cx="65" cy="140" r="20" fill="#1C0E02"/>
            <circle cx="65" cy="140" r="13" fill="#3E2008"/>
            <circle cx="65" cy="140" r="6" fill="#D4882A"/>
            <circle cx="240" cy="140" r="20" fill="#1C0E02"/>
            <circle cx="240" cy="140" r="13" fill="#3E2008"/>
            <circle cx="240" cy="140" r="6" fill="#D4882A"/>
            <polygon points="45,60 45,48 145,38 145,55" fill="#B84E2C" opacity="0.9"/>
          </svg>
        </motion.div>

        <div className="relative z-[2] text-center px-5 -mt-[60px]">
          <motion.div 
            {...fadeIn}
            className="inline-block border-2 border-amber text-amber font-accent text-[0.7rem] tracking-[0.22em] uppercase px-5 py-1.5 mb-5"
          >
            ✦ Est. Eureka, Nevada ✦
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display text-[clamp(2.5rem,8vw,7.5rem)] font-black leading-[0.92] text-cream drop-shadow-[0_4px_40px_rgba(0,0,0,0.6)]"
          >
            General Store
            <em className="block not-italic text-amber text-[0.55em] tracking-[0.06em]">RV Park</em>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-serif italic text-[clamp(0.95rem,2vw,1.2rem)] text-parchment mt-5 opacity-85"
          >
            Your home on the Loneliest Road in America
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-wrap gap-4 justify-center mt-9"
          >
            <a href="tel:+17752378208" className="bg-rust text-cream font-accent text-[0.85rem] tracking-[0.16em] uppercase px-8 py-3.5 transition-all hover:bg-[#a0391c] hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(184,78,44,0.5)]">
              📞 +1 (775) 237-8208
            </a>
            <a href="#amenities" className="bg-transparent border-2 border-cream text-cream font-accent text-[0.85rem] tracking-[0.16em] uppercase px-8 py-3 transition-all hover:bg-cream hover:text-brown hover:-translate-y-0.5">
              Explore Amenities
            </a>
          </motion.div>
        </div>
      </section>

      {/* Divider */}
      <div className="text-center py-3.5 bg-rust font-accent text-[0.75rem] tracking-[0.28em] uppercase text-cream border-y border-rust/20 px-4">
        ✦ Full Hookups · General Store · Dog Friendly · Pull-Throughs ✦
      </div>

      {/* About */}
      <section id="about" className="py-24 px-10 max-w-[1100px] mx-auto grid md:grid-cols-2 gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="font-accent text-[0.7rem] tracking-[0.26em] uppercase text-rust mb-3">Our Story</p>
          <h2 className="font-display text-[clamp(2rem,4.5vw,3.2rem)] font-black leading-[1.05] text-brown mb-6">A true pit stop on the open road</h2>
          <p className="leading-[1.85] text-[#4a2e0e] mb-4">
            Nestled in the historic silver-mining town of Eureka along US Route 50 — famously dubbed <em className="italic">The Loneliest Road in America</em> — General Store RV is a welcoming oasis for travelers, explorers, and full-time road warriors alike.
          </p>
          <p className="leading-[1.85] text-[#4a2e0e]">
            We combine the warmth of an old-fashioned general store with modern RV park facilities. Whether you're passing through or staying a while, you'll find everything you need: hookups, a real store stocked with essentials, friendly locals, and big Nevada skies overhead.
          </p>
          <div className="mt-8">
            <a href="#location" className="bg-rust text-cream font-accent text-[0.85rem] tracking-[0.16em] uppercase px-8 py-3.5 transition-all hover:bg-[#a0391c] hover:-translate-y-0.5">
              Get Directions
            </a>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="bg-brown text-cream p-10 md:p-12 relative z-10">
            <span className="font-display text-[7rem] leading-[0.5] text-amber mb-5 block">"</span>
            <p className="italic text-parchment text-[1.05rem] leading-[1.8]">
              Community oriented general store offering fresh foods, deli, dry goods, livestock feed and small hardware — right alongside a first-class RV park.
            </p>
            <p className="mt-5 font-accent text-[0.75rem] tracking-[0.14em] uppercase text-amber not-italic">
              — General Store RV, Eureka NV
            </p>
          </div>
          <div className="hidden lg:block absolute top-3 left-3 -right-3 -bottom-3 border-2 border-amber -z-10"></div>
        </motion.div>
      </section>

      {/* Amenities */}
      <div className="bg-brown py-24" id="amenities">
        <div className="max-w-[1100px] mx-auto px-10">
          <p className="font-accent text-[0.7rem] tracking-[0.26em] uppercase text-amber mb-3">What We Offer</p>
          <h2 className="font-display text-[clamp(1.8rem,4.5vw,3.2rem)] font-black leading-[1.05] text-cream mb-6">RV Park Amenities</h2>
          <p className="max-w-[560px] text-parchment leading-[1.85]">
            Everything a traveler needs — from big-rig-friendly pull-throughs to hot showers after a long day on the road.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-amber/10 mt-12 bg-dark/20">
            {[
              { icon: <Bus className="text-amber" />, title: "60 ft. Pull-Throughs", desc: "Spacious pull-through sites that accommodate even the longest rigs with ease." },
              { icon: <Zap className="text-amber" />, title: "20 / 30 / 50 Amp", desc: "Full electric hookups with all three amperage options available for any RV setup." },
              { icon: <ShowerHead className="text-amber" />, title: "Showers", desc: "Clean, hot showers on-site — the perfect refresh after miles of open desert highway." },
              { icon: <Dog className="text-amber" />, title: "Dog Friendly", desc: "Your four-legged co-pilot is welcome here. We love pets on the road!" },
              { icon: <ShoppingBag className="text-amber" />, title: "On-Site Store", desc: "A real general store steps from your site — no need to drive into town for supplies." },
              { icon: <MapPin className="text-amber" />, title: "Prime Location", desc: "Right on US-50 in downtown Eureka — historic sites, dining, and scenery all nearby." }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-[#2d1506] p-9 border-l-4 border-l-transparent transition-all hover:border-l-amber hover:bg-[#3a1c08]"
              >
                <div className="text-[2rem] mb-4">{item.icon}</div>
                <h3 className="font-accent text-base tracking-[0.1em] uppercase text-amber mb-2">{item.title}</h3>
                <p className="text-[0.88rem] text-[#c4a87a] leading-[1.6]">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Store Section */}
      <section id="store" className="py-24 px-10 max-w-[1100px] mx-auto grid md:grid-cols-2 gap-16 items-start">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
        >
          <p className="font-accent text-[0.7rem] tracking-[0.26em] uppercase text-rust mb-3">The General Store</p>
          <h2 className="font-display text-[clamp(1.8rem,4.5vw,3.2rem)] font-black leading-[1.05] text-brown mb-6">Everything you need, right here.</h2>
          <p className="text-[#4a2e0e] leading-[1.85]">
            Our on-site store is stocked with the essentials for life on the road and rural Nevada living. No need to hunt for a big-box store — we've got you covered.
          </p>
          <ul className="list-none mt-6">
            {[
              "Fresh foods & perishables",
              "Deli counter",
              "Dry goods & canned goods",
              "Livestock & ranch feed",
              "Small hardware & tools",
              "RV supplies & travel essentials",
              "Snacks, drinks & ice",
              "Local Nevada products"
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-3.5 py-3.5 border-b border-amber/20 text-[#4a2e0e] text-[0.95rem]">
                <Star className="text-rust fill-rust" size={10} /> {item}
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-parchment p-9 sm:p-11 border border-[#d4b97a] sticky top-[100px]"
        >
          <h3 className="font-display text-2xl mb-2.5 text-brown">Stock Up Before You Roll Out</h3>
          <p className="text-[0.9rem] mb-5 text-[#4a2e0e]">From a quick snack grab to a full supply run, our general store has the goods whether you're heading deeper into the Nevada desert or just passing through on Route 50.</p>
          <div className="flex flex-wrap gap-2 mt-4">
            {["Fresh Food", "Deli", "Hardware", "Feed", "Dry Goods", "RV Supplies"].map(tag => (
              <span key={tag} className="bg-brown text-amber font-accent text-[0.68rem] tracking-[0.14em] uppercase px-3 py-1.5">{tag}</span>
            ))}
          </div>
          <div className="mt-8">
            <a href="tel:+17752378208" className="bg-rust text-cream font-accent text-[0.85rem] tracking-[0.16em] uppercase px-6 py-3 transition-all hover:bg-[#a0391c] inline-flex items-center gap-2">
              <Phone size={14} /> Call Ahead
            </a>
          </div>
        </motion.div>
      </section>

      {/* Loneliest Road Banner */}
      <div className="bg-rust py-16 px-10 text-center">
        <h3 className="font-display text-[clamp(1.6rem,4vw,2.8rem)] text-cream mb-2.5">On the Loneliest Road in America</h3>
        <p className="italic text-[#f5ddc8] text-[1.05rem] max-w-[560px] mx-auto mb-7">
          US Route 50 cuts straight through the heart of Nevada's high desert. Eureka sits right in the middle — and we're right here waiting for you.
        </p>
        <a href="#location" className="bg-transparent border-2 border-cream text-cream font-accent text-[0.85rem] tracking-[0.16em] uppercase px-8 py-3 transition-all hover:bg-cream hover:text-brown inline-block">
          Find Us on the Map
        </a>
      </div>

      {/* Location */}
      <div className="bg-parchment border-y border-[#d4b97a] py-24" id="location">
        <div className="max-w-[1100px] mx-auto px-10 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="font-accent text-[0.7rem] tracking-[0.26em] uppercase text-rust mb-3">Find Us</p>
            <h2 className="font-display text-[clamp(1.8rem,4.5vw,3.2rem)] font-black leading-[1.05] text-brown mb-6">Come Visit Us in Eureka</h2>
            <p className="text-[#4a2e0e] leading-[1.85]">
              We're easy to find right on Monroe Street in the heart of historic Eureka, Nevada — one of the best-preserved 19th-century mining towns in the American West.
            </p>
            
            <div className="mt-9 flex flex-col gap-7">
              {[
                { icon: "📍", title: "Address", content: <>680 Monroe St<br/>Eureka, NV 89316</> },
                { icon: "📞", title: "Phone", content: <a href="tel:+17752378208" className="font-bold hover:underline hover:text-rust text-brown">+1 (775) 237-8208</a> },
                { icon: "🗺️", title: "Highway", content: <>On US Route 50<br/>The Loneliest Road in America</> }
              ].map((info, i) => (
                <div key={i} className="flex gap-5 items-start">
                  <div className="w-12 h-12 bg-rust text-cream flex items-center justify-center text-xl shrink-0">
                    {info.icon === "📍" ? <MapPin size={20} /> : info.icon === "📞" ? <Phone size={20} /> : <Map size={20} />}
                  </div>
                  <div>
                    <h4 className="font-accent text-[0.72rem] tracking-[0.2em] uppercase text-rust mb-1">{info.title}</h4>
                    <div className="text-base text-brown font-bold leading-tight">{info.content}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="w-full aspect-[4/3] bg-brown relative overflow-hidden group">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3071.0!2d-115.9632!3d39.5113!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80975b12345abcde%3A0x1234567890abcdef!2s680+Monroe+St%2C+Eureka%2C+NV+89316!5e0!3m2!1sen!2sus!4v1699999999999!5m2!1sen!2sus"
                className="w-full h-full border-none sepia-[0.4] contrast-[1.1]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="General Store RV Location Map"
              ></iframe>
              <div className="absolute inset-0 border-4 border-amber pointer-events-none group-hover:border-cream transition-colors"></div>
            </div>
            <a
              href="https://maps.google.com/?q=680+Monroe+St,+Eureka,+NV+89316"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-rust text-cream font-accent text-[0.85rem] tracking-[0.16em] uppercase px-8 py-3.5 transition-all hover:bg-[#a0391c] block text-center"
            >
              Open in Google Maps
            </a>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-dark text-parchment py-16 sm:py-20 px-10">
        <div className="max-w-[1100px] mx-auto">
          <div className="grid md:grid-cols-[2fr_1fr_1fr] gap-12 pb-12 border-b border-brown">
            <div>
              <h2 className="font-display text-3xl text-cream mb-2.5">General Store <span className="text-amber">RV</span></h2>
              <p className="text-[#9a7a55] text-[0.88rem] leading-[1.7]">
                Your home on the road in Eureka, Nevada.<br/>RV Park · General Store · Dog Friendly.<br/>On US Route 50 — The Loneliest Road in America.
              </p>
            </div>
            <div>
              <h4 className="font-accent text-[0.75rem] tracking-[0.2em] uppercase text-amber mb-4">Quick Links</h4>
              <ul className="list-none space-y-2">
                {navLinks.map(link => (
                  <li key={link.name}>
                    <a href={link.href} className="text-[#9a7a55] text-[0.88rem] hover:text-amber no-underline transition-colors">{link.name}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-accent text-[0.75rem] tracking-[0.2em] uppercase text-amber mb-4">Contact</h4>
              <ul className="list-none space-y-2">
                <li><a href="tel:+17752378208" className="text-[#9a7a55] text-[0.88rem] hover:text-amber">+1 (775) 237-8208</a></li>
                <li className="text-[#9a7a55] text-[0.88rem]">680 Monroe St</li>
                <li className="text-[#9a7a55] text-[0.88rem]">Eureka, NV 89316</li>
                <li className="text-[#9a7a55] text-[0.88rem]">United States</li>
              </ul>
            </div>
          </div>
          
          <div className="mt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-[0.78rem] text-[#5a3e22] font-accent tracking-[0.1em]">
            <span>© {new Date().getFullYear()} General Store RV · Eureka, Nevada</span>
            <span className="flex items-center gap-2">
              <Star size={10} className="fill-[#5a3e22]" /> On US Route 50 <Star size={10} className="fill-[#5a3e22]" />
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
