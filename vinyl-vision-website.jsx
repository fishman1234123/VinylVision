import React, { useState, useEffect } from 'react';

export default function VinylVisionWebsite() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@400;500;600&display=swap');
        
        * {
          box-sizing: border-box;
        }
        
        body {
          font-family: 'DM Sans', -apple-system, sans-serif;
          margin: 0;
          padding: 0;
        }
        
        h1, h2, h3, h4 {
          font-family: 'Syne', sans-serif;
          font-weight: 800;
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes spinSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes float {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          50% { transform: translate(-30px, -30px) rotate(10deg); }
        }

        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease-out;
        }

        .animate-spin-slow {
          animation: spinSlow 12s linear infinite;
        }

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>

      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-xl shadow-md' : 'bg-gray-50/95 backdrop-blur-xl'}`}>
        <div className="max-w-7xl mx-auto px-8 py-6 flex justify-between items-center">
          <button onClick={() => scrollToSection('hero')} className="flex items-center gap-3 text-black no-underline">
            <div className="w-12 h-12 flex items-center justify-center relative">
              <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-6 h-6 rounded-full" style={{ background: '#8B1538' }}></div>
                </div>
                <div className="relative z-10 text-white font-bold text-3xl" style={{ fontFamily: 'Syne, sans-serif' }}>
                  V
                </div>
              </div>
            </div>
            <span className="text-2xl font-bold" style={{ fontFamily: 'Syne, sans-serif' }}>VINYL VISION</span>
          </button>
          <div className="hidden md:flex gap-8 items-center">
            <button onClick={() => scrollToSection('features')} className="text-black font-medium hover:text-red-900 transition">Features</button>
            <button onClick={() => scrollToSection('how-it-works')} className="text-black font-medium hover:text-red-900 transition">How It Works</button>
            <button onClick={() => scrollToSection('pricing')} className="text-black font-medium hover:text-red-900 transition">Pricing</button>
            <button 
              onClick={() => scrollToSection('buy')} 
              className="px-8 py-3 rounded-full font-semibold text-white transition-all hover:scale-105"
              style={{ 
                background: 'linear-gradient(135deg, #8B1538, #A91D3A)',
                boxShadow: '0 4px 20px rgba(139, 21, 56, 0.3)'
              }}
            >
              Pre-Order Now
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="pt-40 pb-24 px-8 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center relative">
          <div className="absolute top-0 right-0 w-96 h-96 bg-red-900/10 rounded-full blur-3xl -z-10"></div>
          
          <div className="space-y-6 animate-fadeInUp">
            <h1 className="text-6xl md:text-7xl leading-tight bg-gradient-to-r from-black to-red-900 bg-clip-text text-transparent">
              Vinyl Nostalgia. Digital Freedom.
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Experience the ritual of vinyl without the waste. Write any song to a reusable disc, drop the needle, and stream your music through Spotify while watching it spin.
            </p>
            <div className="flex gap-4">
              <button 
                onClick={() => scrollToSection('buy')}
                className="px-8 py-4 rounded-full font-semibold text-white transition-all hover:scale-105"
                style={{ 
                  background: 'linear-gradient(135deg, #8B1538, #A91D3A)',
                  boxShadow: '0 4px 20px rgba(139, 21, 56, 0.3)'
                }}
              >
                Pre-Order for $150
              </button>
              <button 
                onClick={() => scrollToSection('how-it-works')}
                className="px-8 py-4 rounded-full font-semibold border-2 border-black text-black hover:bg-black hover:text-white transition-all"
              >
                Learn More
              </button>
            </div>
            <div className="flex gap-8 pt-8">
              <div className="flex items-center gap-2 text-gray-600">
                <div className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs" style={{ background: 'linear-gradient(135deg, #8B1538, #A91D3A)' }}>♻</div>
                <span className="text-sm">100% Sustainable</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <div className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs" style={{ background: 'linear-gradient(135deg, #8B1538, #A91D3A)' }}>∞</div>
                <span className="text-sm">Unlimited Songs</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <div className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs" style={{ background: 'linear-gradient(135deg, #8B1538, #A91D3A)' }}>♪</div>
                <span className="text-sm">Spotify Integration</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="bg-gradient-to-br from-black to-gray-900 rounded-3xl p-12 relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 right-0 w-96 h-96 bg-red-900/10 rounded-full animate-float"></div>
              <div className="w-full aspect-square bg-gradient-to-br from-red-900/10 to-red-800/10 rounded-2xl flex items-center justify-center relative overflow-hidden">
                <div className="w-72 h-72 bg-gradient-to-br from-gray-900 to-black rounded-full relative shadow-2xl animate-spin-slow">
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full" style={{ background: '#8B1538', boxShadow: '0 0 30px rgba(139, 21, 56, 0.5)' }}></div>
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-52 h-52 rounded-full border-2" style={{ borderColor: 'rgba(139, 21, 56, 0.2)' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl mb-4">The Future of Analog</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Combining the best of both worlds: the physical experience you love with the digital flexibility you need.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { icon: '🎵', title: 'Write Any Song', desc: 'Use our custom marker to write any song or playlist onto a reusable acrylic disc. No limitations, no buying vinyl.' },
            { icon: '📸', title: 'Smart Camera Tech', desc: "Integrated cameras read your disc's markings and stream the exact song through the Spotify API in real-time." },
            { icon: '♻️', title: 'Zero Waste', desc: 'Made from recycled plastics and 3D-printed parts. One reusable disc replaces hundreds of vinyl records.' },
            { icon: '🎧', title: 'Premium Sound', desc: 'Crystal-clear digital audio quality through Spotify, far superior to traditional vinyl surface noise.' },
            { icon: '💰', title: 'Save Money', desc: 'No more buying expensive vinyl records. One device, unlimited music. The player pays for itself.' },
            { icon: '✨', title: 'Full Ritual', desc: 'Place the disc, drop the needle, watch it spin. The complete vinyl experience without compromise.' }
          ].map((feature, idx) => (
            <div 
              key={idx}
              className="bg-white p-10 rounded-3xl border border-red-900/10 transition-all duration-300 hover:scale-105 hover:shadow-xl"
              style={{ borderColor: 'rgba(139, 21, 56, 0.1)' }}
            >
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-6" style={{ background: 'linear-gradient(135deg, #8B1538, #A91D3A)' }}>
                {feature.icon}
              </div>
              <h3 className="text-2xl mb-4">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Product Details */}
      <section id="how-it-works" className="py-24 px-8 text-white" style={{ background: '#0D0D0D' }}>
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center">
          <div className="space-y-6">
            <h2 className="text-5xl">How It Works</h2>
            <p className="text-xl text-gray-300 leading-relaxed">
              Our revolutionary system bridges analog nostalgia with digital convenience. Write your favorite songs onto a reusable acrylic disc using our special marker.
            </p>
            <p className="text-xl text-gray-300 leading-relaxed">
              When you place the disc and drop the needle, built-in cameras instantly read the disc's markings and stream your chosen music through the Spotify API.
            </p>
            <p className="text-xl text-gray-300 leading-relaxed">
              The result? The tactile joy of vinyl with unlimited song selection, perfect audio quality, and zero environmental impact.
            </p>
          </div>
          <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-12 border border-white/10">
            {[
              { label: 'Material', value: 'Recycled Plastics' },
              { label: 'Audio Source', value: 'Spotify API' },
              { label: 'Disc Type', value: 'Reusable Acrylic' },
              { label: 'Reading Tech', value: 'Integrated Cameras' },
              { label: 'Design', value: 'Modular & 3D Printed' },
              { label: 'Songs Per Disc', value: 'Unlimited' }
            ].map((spec, idx) => (
              <div key={idx} className="flex justify-between py-6 border-b border-white/10 last:border-b-0">
                <span className="font-semibold" style={{ color: '#8B1538' }}>{spec.label}</span>
                <span className="text-gray-300">{spec.value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 px-8 max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl mb-4">Pre-Order Today</h2>
          <p className="text-xl text-gray-600">
            Be among the first to experience the future of vinyl. Limited early-bird pricing.
          </p>
        </div>
        <div className="bg-white rounded-3xl p-16 border-2 border-red-900 shadow-2xl text-center relative overflow-hidden">
          <div className="absolute top-8 right-0 bg-gradient-to-r from-red-900 to-red-800 text-white px-16 py-2 font-bold text-sm rotate-45 translate-x-12">
            BEST VALUE
          </div>
          <h3 className="text-2xl mb-4">Entry-Level Model</h3>
          <div className="text-7xl font-bold my-8 bg-gradient-to-r from-black to-red-900 bg-clip-text text-transparent">
            $150
          </div>
          <ul className="space-y-4 max-w-xl mx-auto mb-12 text-left">
            {[
              'Complete vinyl-style record player',
              '2 reusable acrylic discs included',
              'Custom disc marker',
              'Spotify integration (subscription required)',
              'Recycled plastic construction',
              'Off-the-shelf quality electronics',
              'Simplified mechanical design',
              'Small-batch, modular assembly',
              '1-year warranty',
              'Free shipping in the US'
            ].map((feature, idx) => (
              <li key={idx} className="flex items-center gap-3 text-lg">
                <span className="text-2xl font-bold" style={{ color: '#8B1538' }}>✓</span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
          <button 
            onClick={() => scrollToSection('buy')}
            className="px-12 py-5 rounded-full font-semibold text-white text-xl transition-all hover:scale-105"
            style={{ 
              background: 'linear-gradient(135deg, #8B1538, #A91D3A)',
              boxShadow: '0 4px 20px rgba(139, 21, 56, 0.3)'
            }}
          >
            Pre-Order Now
          </button>
          <p className="mt-6 text-gray-500 text-sm">Estimated delivery: Q3 2026</p>
        </div>
      </section>

      {/* CTA */}
      <section id="buy" className="py-24 px-8 text-white text-center" style={{ background: 'linear-gradient(135deg, #0D0D0D, #1a1a1a)' }}>
        <h2 className="text-6xl mb-6">Ready to Revolutionize Your Music?</h2>
        <p className="text-2xl text-gray-300 mb-12 max-w-3xl mx-auto">
          Join the waitlist and be the first to experience sustainable vinyl. Limited quantities available for our initial production run.
        </p>
        <a 
          href="mailto:info@vinylvision.com?subject=Pre-Order Inquiry"
          className="inline-block px-12 py-5 rounded-full font-semibold text-white text-xl transition-all hover:scale-105"
          style={{ 
            background: 'linear-gradient(135deg, #8B1538, #A91D3A)',
            boxShadow: '0 4px 20px rgba(139, 21, 56, 0.3)'
          }}
        >
          Join the Waitlist
        </a>
      </section>

      {/* Footer */}
      <footer className="px-8 py-16 text-white" style={{ background: '#0D0D0D' }}>
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12 mb-12">
          <div>
            <h3 className="text-2xl mb-4 font-bold">VINYL VISION</h3>
            <p className="text-gray-400">
              Reimagining vinyl for a sustainable future. Combining the nostalgia of analog with the freedom of digital.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Product</h4>
            <ul className="space-y-2 text-gray-400">
              <li><button onClick={() => scrollToSection('features')} className="hover:text-red-900 transition">Features</button></li>
              <li><button onClick={() => scrollToSection('how-it-works')} className="hover:text-red-900 transition">How It Works</button></li>
              <li><button onClick={() => scrollToSection('pricing')} className="hover:text-red-900 transition">Pricing</button></li>
              <li><a href="#" className="hover:text-red-900 transition">FAQ</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-red-900 transition">About Us</a></li>
              <li><a href="#" className="hover:text-red-900 transition">Our Story</a></li>
              <li><a href="#" className="hover:text-red-900 transition">Sustainability</a></li>
              <li><a href="#" className="hover:text-red-900 transition">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Follow</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-red-900 transition">Instagram</a></li>
              <li><a href="#" className="hover:text-red-900 transition">TikTok</a></li>
              <li><a href="#" className="hover:text-red-900 transition">Twitter</a></li>
              <li><a href="#" className="hover:text-red-900 transition">YouTube</a></li>
            </ul>
          </div>
        </div>
        <div className="text-center pt-8 border-t border-white/10 text-gray-400 text-sm">
          <p>&copy; 2026 Vinyl Vision. All rights reserved. Made with ♻️ for a sustainable future.</p>
        </div>
      </footer>
    </div>
  );
}