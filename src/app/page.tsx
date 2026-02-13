"use client";

import { useState, useEffect } from "react";

export default function Page() {
  const [section, setSection] = useState("home");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Handle navbar background change on scroll
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [section]);

  const navigateTo = (sec: string) => {
    setSection(sec);
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#faf9f6] text-[#1a1a1a] selection:bg-gold-100">
      
      {/* LUXURY NAVIGATION */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-white/90 backdrop-blur-md py-4 shadow-sm" : "bg-transparent py-8"
      }`}>
        <div className="max-w-7xl mx-auto px-8 flex justify-between items-center">
          <div className="flex-1 hidden md:flex gap-8 text-[10px] uppercase tracking-[0.3em] font-medium">
            <button onClick={() => navigateTo("home")} className="hover:opacity-50 transition">Collection</button>
            <button onClick={() => navigateTo("about")} className="hover:opacity-50 transition">The Atelier</button>
          </div>

          <h1 
            className="text-3xl md:text-4xl font-serif tracking-tighter cursor-pointer"
            onClick={() => navigateTo("home")}
          >
            SAMINA BUKHARI
          </h1>

          <div className="flex-1 flex justify-end gap-8 text-[10px] uppercase tracking-[0.3em] font-medium">
            <button onClick={() => navigateTo("contact")} className="hidden md:block hover:opacity-50 transition">Inquiries</button>
            <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? "Close" : "Menu"}
            </button>
          </div>
        </div>

        {/* MOBILE MENU OVERLAY */}
        {isMenuOpen && (
          <div className="fixed inset-0 bg-white z-40 flex flex-col items-center justify-center gap-8 text-2xl font-serif italic">
            <button onClick={() => navigateTo("home")}>Home</button>
            <button onClick={() => navigateTo("about")}>Our Story</button>
            <button onClick={() => navigateTo("contact")}>Contact</button>
          </div>
        )}
      </nav>

      <main>
        {/* HERO SECTION */}
        {section === "home" && (
          <>
            <section className="relative h-screen flex items-center justify-center overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2070"
                alt="High Fashion"
                className="absolute inset-0 w-full h-full object-cover scale-105 animate-slow-zoom"
              />
              <div className="absolute inset-0 bg-black/30" />
              <div className="relative text-center text-white px-4">
                <span className="block uppercase tracking-[0.5em] text-sm mb-4 animate-fade-in">Spring / Summer 2026</span>
                <h2 className="text-6xl md:text-[120px] font-serif italic leading-none mb-8 opacity-90">
                  Refined Grace
                </h2>
                <button
                  onClick={() => navigateTo("about")}
                  className="bg-white text-black px-12 py-4 text-xs uppercase tracking-[0.2em] hover:bg-black hover:text-white transition-all duration-700"
                >
                  Explore Silk Collection
                </button>
              </div>
            </section>

            {/* CURATED GALLERY SECTION */}
            <section className="py-32 px-8 max-w-7xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                <div className="space-y-6 pt-12">
                  <img src="https://images.unsplash.com/photo-1539109132382-381bb3f1cff6?q=80&w=1974" alt="Editorial" className="w-full h-[500px/] object-cover" />
                  <h3 className="font-serif text-2xl italic">Tailored Minimalism</h3>
                  <p className="text-sm text-gray-500 leading-relaxed uppercase tracking-widest">01 — Essentials</p>
                </div>
                <div className="space-y-6">
                  <img src="https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?q=80&w=2070" alt="Editorial" className="w-full h-[600px/] object-cover" />
                  <h3 className="font-serif text-2xl italic">The Evening Edit</h3>
                  <p className="text-sm text-gray-500 leading-relaxed uppercase tracking-widest">02 — Occasion</p>
                </div>
                <div className="space-y-6 pt-24">
                  <img src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1920" alt="Editorial" className="w-full h-[450px/] object-cover" />
                  <h3 className="font-serif text-2xl italic">Soft Textures</h3>
                  <p className="text-sm text-gray-500 leading-relaxed uppercase tracking-widest">03 — Textiles</p>
                </div>
              </div>
            </section>
          </>
        )}

        {/* ABOUT SECTION */}
        {section === "about" && (
          <section className="pt-40 pb-20 px-8">
            <div className="max-w-4xl mx-auto flex flex-col items-center">
              <span className="uppercase tracking-[0.4em] text-[10px] mb-8 text-gray-400">The Heritage</span>
              <h2 className="text-5xl md:text-7xl font-serif text-center mb-12 italic leading-tight">
                Crafting a legacy of <br/> silent luxury.
              </h2>
              <div className="grid md:grid-cols-2 gap-16 items-center mt-12">
                <img src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=1974" alt="Studio" className="grayscale" />
                <div className="space-y-6 text-gray-600 font-light leading-loose">
                  <p>Founded on the principles of impeccable tailoring and sustainable fabrics, Samina Bukhari creates garments that act as a second skin for the modern woman.</p>
                  <p>Every stitch is a conversation between the artisan and the fabric, ensuring that our "Gold Edition" remains timeless across generations.</p>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* CONTACT SECTION */}
        {section === "contact" && (
          <section className="pt-40 pb-32 px-8 bg-[#1a1a1a] text-white min-h-screen">
            <div className="max-w-xl mx-auto">
              <h2 className="text-5xl font-serif italic mb-4">Get in Touch</h2>
              <p className="text-gray-400 mb-12 tracking-widest uppercase text-xs">For private commissions and wholesale</p>
              
              <form className="space-y-12" onSubmit={(e) => { e.preventDefault(); alert("Message Sent."); }}>
                <div className="border-b border-gray-700 py-2">
                  <input type="text" placeholder="FULL NAME" className="w-full bg-transparent outline-none uppercase text-[10px] tracking-widest" required />
                </div>
                <div className="border-b border-gray-700 py-2">
                  <input type="email" placeholder="EMAIL ADDRESS" className="w-full bg-transparent outline-none uppercase text-[10px] tracking-widest" required />
                </div>
                <div className="border-b border-gray-700 py-2">
                  <textarea rows={4} placeholder="YOUR MESSAGE" className="w-full bg-transparent outline-none uppercase text-[10px] tracking-widest resize-none" required />
                </div>
                <button className="w-full border border-white py-6 hover:bg-white hover:text-black transition-all duration-500 uppercase text-[10px] tracking-[0.3em]">
                  Send Inquiry
                </button>
              </form>
            </div>
          </section>
        )}
      </main>

      {/* FOOTER */}
      <footer className="bg-white py-20 px-8 border-t">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="text-center md:text-left">
            <h4 className="font-serif text-2xl italic mb-4">Newsletter</h4>
            <div className="flex border-b border-black py-2">
              <input type="email" placeholder="email@address.com" className="bg-transparent outline-none text-xs uppercase" />
              <button className="text-[10px] uppercase font-bold ml-4">Join</button>
            </div>
          </div>
          
          <div className="flex gap-8 text-[10px] uppercase tracking-widest font-semibold">
            <a href="#" className="hover:underline">Instagram</a>
            <a href="#" className="hover:underline">Vogue</a>
            <a href="#" className="hover:underline">Contact</a>
          </div>
          
          <p className="text-[10px] uppercase tracking-widest text-gray-400">
            © 2026 Samina Bukhari — All Rights Reserved
          </p>
        </div>
      </footer>

      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Inter:wght@300;400;600&display=swap');
        
        :root {
          --font-serif: 'Playfair Display', serif;
          --font-sans: 'Inter', sans-serif;
        }

        h1, h2, h3, .font-serif { font-family: var(--font-serif); }
        body { font-family: var(--font-sans); }

        @keyframes slow-zoom {
          0% { transform: scale(1); }
          100% { transform: scale(1.1); }
        }
        .animate-slow-zoom {
          animation: slow-zoom 20s infinite alternate ease-in-out;
        }
        .animate-fade-in {
          animation: fadeIn 2s ease-out;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}