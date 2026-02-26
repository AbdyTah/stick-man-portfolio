
import React from 'react';
import { 
  Scissors, 
  Award, 
  Brain, 
  Play, 
  Mail, 
  Zap, 
  Star, 
  ChevronRight, 
  Instagram, 
  Twitter, 
  Linkedin, 
  Youtube 
} from 'lucide-react';
import Navbar from './components/Navbar';
import PortfolioGrid from './components/PortfolioGrid';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 overflow-x-hidden">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-4 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-blue-900/20 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-blue-600/10 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/50 border border-slate-800 text-blue-400 text-sm font-semibold mb-8 animate-bounce">
            <Zap className="w-4 h-4 fill-current" />
            <span>YouTube Retention Specialist</span>
          </div>
          
          <h1 className="text-5xl md:text-8xl font-black tracking-tighter mb-6 leading-none">
            STOP LOSING VIEWERS.<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-700 text-glow">
              START BUILDING A FANBASE.
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-400 max-w-3xl mx-auto mb-10 leading-relaxed">
            I help educational creators and brands engineer viral content through 
            <span className="text-slate-100 font-semibold"> psychological retention hacks</span>, 
            custom 2D illustrations, and high-energy storytelling.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="#contact" 
              className="w-full sm:w-auto px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl flex items-center justify-center gap-2 transition-all transform hover:scale-105 shadow-xl shadow-blue-900/20"
            >
              Let's Collaborate <ChevronRight className="w-5 h-5" />
            </a>
            <a 
              href="#portfolio" 
              className="w-full sm:w-auto px-8 py-4 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl border border-slate-800 flex items-center justify-center gap-2 transition-all"
            >
              View Portfolio
            </a>
          </div>

          <div className="mt-20 flex items-center justify-center gap-8 grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all duration-500">
            <span className="font-bold text-xl flex items-center gap-2 italic">Premiere Pro</span>
            <span className="font-bold text-xl flex items-center gap-2 italic">After Effects</span>
            <span className="font-bold text-xl flex items-center gap-2 italic tracking-widest uppercase">CapCut</span>
            <span className="font-bold text-xl flex items-center gap-2 italic">AI Visuals</span>
          </div>
        </div>
      </section>

      {/* The Secret Weapon (USP) */}
      <section id="strategy" className="py-24 px-4 bg-slate-900/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
                <div className="relative glass-card rounded-2xl p-4 overflow-hidden">
                  <div className="aspect-square bg-slate-950 flex items-center justify-center relative border border-slate-800 rounded-xl">
                    {/* Placeholder for "Stickman" illustration example */}
                    <div className="absolute top-4 left-4 bg-slate-900/80 px-3 py-1 rounded-md text-xs font-mono text-blue-400">#IllustrationEngine</div>
                    <div className="text-center p-8 space-y-6">
                      <div className="marker-font text-6xl text-blue-500 transform -rotate-6">STICKMAN</div>
                      <div className="marker-font text-4xl text-white transform rotate-3">ANIMATIONS</div>
                      <div className="flex justify-center gap-4 pt-4">
                        <div className="w-12 h-1 bg-slate-800 rounded-full"></div>
                        <div className="w-24 h-1 bg-blue-600 rounded-full"></div>
                        <div className="w-8 h-1 bg-slate-800 rounded-full"></div>
                      </div>
                      <p className="text-slate-500 text-sm max-w-xs mx-auto">
                        Hand-drawn 2D marker style that makes complex topics digestible and highly engaging.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="order-1 lg:order-2">
              <h2 className="text-4xl md:text-5xl font-black mb-6">
                MY <span className="text-blue-500">SECRET WEAPON</span> FOR RETENTION.
              </h2>
              <p className="text-xl text-slate-400 mb-8 leading-relaxed">
                Modern audiences have short attention spans. I use <span className="text-slate-100 font-bold">2D Marker-Style Illustrations</span> 
                to explain concepts visually. This unique "Stickman" style isn't just aesthetic—it's a psychological tool 
                that keeps viewers glued to the screen.
              </p>
              
              <ul className="space-y-4">
                {[
                  "100% Custom hand-drawn animations.",
                  "Markers and sketches to simplify complex ideas.",
                  "High-contrast visuals that stand out on mobile.",
                  "Proven to increase Average View Duration by up to 40%."
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-300">
                    <div className="bg-blue-600/20 p-1 rounded">
                      <Star className="w-4 h-4 text-blue-500 fill-current" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Grid Section */}
      <PortfolioGrid />

      {/* Services Section */}
      <section id="services" className="py-24 px-4 bg-slate-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black mb-4">THE <span className="text-blue-500">SERVICES</span></h2>
            <p className="text-slate-400">Complete post-production solutions for modern creators.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="glass-card p-8 rounded-3xl hover:border-blue-500/50 transition-all group">
              <div className="bg-blue-600/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors">
                <Youtube className="w-8 h-8 text-blue-500 group-hover:text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">YouTube Long-form</h3>
              <p className="text-slate-400 leading-relaxed">
                Full-service editing for 10-20 min educational explainers. Optimized pacing, sound design, and narrative flow.
              </p>
            </div>

            <div className="glass-card p-8 rounded-3xl hover:border-blue-500/50 transition-all group border-blue-500/20 shadow-lg shadow-blue-500/5">
              <div className="bg-blue-600/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors">
                <Zap className="w-8 h-8 text-blue-500 group-hover:text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Short-form Hooks</h3>
              <p className="text-slate-400 leading-relaxed">
                TikTok, Reels, and Shorts. Engineered to stop the scroll in the first 3 seconds and drive maximum engagement.
              </p>
            </div>

            <div className="glass-card p-8 rounded-3xl hover:border-blue-500/50 transition-all group">
              <div className="bg-blue-600/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors">
                <Scissors className="w-8 h-8 text-blue-500 group-hover:text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Post-Production</h3>
              <p className="text-slate-400 leading-relaxed">
                Color grading, advanced sound design, and custom graphic assets to elevate your brand's visual identity.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer / Contact */}
      <footer id="contact" className="py-20 px-4 border-t border-slate-900">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
            <div>
              <h2 className="text-4xl md:text-6xl font-black mb-8">READY TO<br /><span className="text-blue-500 italic">DOMINATE?</span></h2>
              <p className="text-slate-400 text-lg mb-8 max-w-md">
                I'm currently accepting new projects for Q3/Q4 2024. Let's discuss how we can skyrocket your retention.
              </p>
              
              <div className="space-y-4">
                <a href="mailto:hello@abditahir.com" className="flex items-center gap-4 text-2xl font-bold hover:text-blue-400 transition-colors">
                  <div className="bg-slate-900 p-3 rounded-xl border border-slate-800">
                    <Mail className="w-6 h-6 text-blue-500" />
                  </div>
                  hello@abditahir.com
                </a>
              </div>
            </div>
            
            <div className="glass-card p-8 rounded-3xl">
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-500 uppercase">Your Name</label>
                    <input type="text" className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 transition-colors" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-500 uppercase">Email Address</label>
                    <input type="email" className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 transition-colors" placeholder="john@example.com" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-500 uppercase">Project Type</label>
                  <select className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 transition-colors">
                    <option>YouTube Series</option>
                    <option>Social Media Shorts</option>
                    <option>Course/Educational</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-500 uppercase">Message</label>
                  <textarea rows={4} className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 transition-colors" placeholder="Tell me about your vision..."></textarea>
                </div>
                <button className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-all flex items-center justify-center gap-2">
                  Send Message <Zap className="w-4 h-4 fill-current" />
                </button>
              </form>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between pt-12 border-t border-slate-900 gap-8">
            <div className="flex items-center gap-2">
              <div className="bg-blue-600 p-1 rounded">
                <Play className="w-4 h-4 text-white fill-current" />
              </div>
              <span className="font-bold">ABDI TAHIR © 2024</span>
            </div>
            
            <div className="flex gap-6">
              <a href="#" className="text-slate-500 hover:text-blue-500 transition-colors"><Instagram className="w-6 h-6" /></a>
              <a href="#" className="text-slate-500 hover:text-blue-500 transition-colors"><Twitter className="w-6 h-6" /></a>
              <a href="#" className="text-slate-500 hover:text-blue-500 transition-colors"><Linkedin className="w-6 h-6" /></a>
              <a href="#" className="text-slate-500 hover:text-blue-500 transition-colors"><Youtube className="w-6 h-6" /></a>
            </div>
            
            <div className="text-slate-500 text-sm">
              Retention-Engineered Web Presence
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
