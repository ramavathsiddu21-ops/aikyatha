
import React, { useState, useEffect } from 'react';
import { 
  Instagram, 
  Twitter, 
  Facebook, 
  Menu, 
  X, 
  Phone, 
  Mail, 
  MapPin, 
  ChevronRight,
  Send,
  Heart,
  Globe,
  Award,
  Target
} from 'lucide-react';
import { TEAM_MEMBERS, EVENTS, GALLERY_ITEMS } from './constants';

/** 
 * 1. LOGO IMAGE 
 * Updated with the official AIKYATHA circular logo.
 */
const LOGO_URL = "https://i.ibb.co/XkyVp4b/aikyatha-logo.png"; // Placeholder for the uploaded image

/** 
 * 2. HERO SLIDESHOW IMAGES 
 */
const HERO_IMAGES = [
  "https://images.unsplash.com/photo-1523050853063-9158946122a2?auto=format&fit=crop&q=80&w=2000",
  "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&q=80&w=2000",
  "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=2000",
  "https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&q=80&w=2000"
];

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [heroImageIndex, setHeroImageIndex] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'vision', 'team', 'events', 'gallery', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 200 && rect.bottom >= 200;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    
    const heroInterval = setInterval(() => {
      setHeroImageIndex((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 4000);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearInterval(heroInterval);
    };
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Vision', href: '#vision' },
    { name: 'Team', href: '#team' },
    { name: 'Events', href: '#events' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  const SocialIcons = ({ className }: { className?: string }) => (
    <div className={`flex items-center space-x-4 ${className}`}>
      <a href="https://instagram.com/aikyatha_du" target="_blank" rel="noopener noreferrer" className="hover:text-blue-300 transition-all transform hover:scale-110">
        <Instagram size={20} />
      </a>
      <a href="https://twitter.com/aikyatha_du" target="_blank" rel="noopener noreferrer" className="hover:text-blue-300 transition-all transform hover:scale-110">
        <Twitter size={20} />
      </a>
      <a href="https://facebook.com/aikyatha_du" target="_blank" rel="noopener noreferrer" className="hover:text-blue-300 transition-all transform hover:scale-110">
        <Facebook size={20} />
      </a>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 overflow-x-hidden">
      <header className="fixed top-0 left-0 right-0 z-50 bg-blue-900 text-white shadow-lg transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-3">
              <div className="w-14 h-14 rounded-full bg-white overflow-hidden flex items-center justify-center p-0.5 shadow-xl ring-2 ring-white/20">
                <img src={LOGO_URL} alt="AIKYATHA Logo" className="w-full h-full object-cover rounded-full" />
              </div>
              <div>
                <span className="text-2xl font-bold tracking-tight block leading-none">AIKYATHA</span>
                <p className="text-[9px] uppercase tracking-widest opacity-80 leading-none mt-1 font-semibold">One Spirit • One Team • One Dream</p>
              </div>
            </div>

            <nav className="hidden md:flex items-center space-x-1">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.slice(1);
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    className={`px-4 py-2 text-sm font-bold transition-all relative group flex flex-col items-center ${
                      isActive ? 'text-white' : 'text-blue-200 hover:text-white'
                    }`}
                  >
                    <span className={`transition-transform duration-300 ${isActive ? 'scale-110' : 'group-hover:scale-105'}`}>
                      {link.name}
                    </span>
                    <span className={`absolute bottom-0 h-1 bg-blue-400 rounded-full transition-all duration-300 ease-out ${
                      isActive ? 'w-6 opacity-100' : 'w-0 opacity-0 group-hover:w-4 group-hover:opacity-50'
                    }`} />
                  </a>
                );
              })}
              <div className="border-l border-blue-800 h-6 mx-4"></div>
              <SocialIcons />
            </nav>

            <div className="md:hidden flex items-center space-x-4">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 rounded-md hover:bg-blue-800 transition-colors">
                {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-blue-800 absolute top-20 left-0 right-0 border-t border-blue-700 shadow-2xl animate-in slide-in-from-top duration-300">
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.slice(1);
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className={`block px-4 py-4 text-lg font-bold transition-all border-l-4 ${
                      isActive 
                        ? 'bg-blue-700 border-blue-400 text-white pl-6' 
                        : 'border-transparent text-blue-200 hover:bg-blue-700/50 hover:text-white'
                    }`}
                  >
                    {link.name}
                  </a>
                );
              })}
              <div className="pt-6 flex justify-center">
                <SocialIcons />
              </div>
            </div>
          </div>
        )}
      </header>

      <main>
        <section id="home" className="relative h-screen flex items-center pt-20 overflow-hidden bg-blue-950">
          <div className="absolute inset-0 z-0">
            {HERO_IMAGES.map((src, idx) => (
              <img 
                key={src}
                src={src} 
                className={`absolute inset-0 w-full h-full object-cover transition-all duration-1000 ease-in-out ${
                  heroImageIndex === idx 
                    ? 'opacity-50 scale-100 rotate-0' 
                    : 'opacity-0 scale-110 rotate-1'
                }`} 
                alt={`Hero Slide ${idx}`}
              />
            ))}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-950 via-blue-900/60 to-transparent"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-blue-950/80 via-transparent to-transparent"></div>
          </div>
          
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl text-white">
              <div className="inline-flex items-center px-4 py-2 bg-blue-400/20 backdrop-blur-md text-blue-100 rounded-full text-xs font-black mb-6 uppercase tracking-[0.3em] border border-white/10">
                TELUGU STUDENTS UNITY
              </div>
              <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-4 animate-in fade-in slide-in-from-left duration-700 drop-shadow-2xl">
                AIKYATHA
              </h1>
              <h2 className="text-xl md:text-3xl font-bold text-blue-300 mb-8 tracking-wide drop-shadow-lg opacity-90">
                One Spirit • One Team • One Dream
              </h2>
              <p className="text-lg md:text-2xl opacity-90 mb-12 leading-relaxed max-w-xl font-medium drop-shadow-md">
                Uniting hearts, celebrating heritage, and empowering excellence. Join the most dynamic student community in the Faculty of Technology.
              </p>
              <div className="flex flex-col sm:flex-row space-y-5 sm:space-y-0 sm:space-x-6">
                <a href="#contact" className="px-10 py-5 bg-white text-blue-900 font-extrabold rounded-2xl hover:bg-blue-50 transition-all transform hover:scale-105 shadow-2xl flex items-center justify-center text-lg">
                  Join Us <ChevronRight className="ml-2" size={24} />
                </a>
                <a href="#events" className="px-10 py-5 bg-blue-600/60 backdrop-blur-xl border-2 border-white/20 text-white font-extrabold rounded-2xl hover:bg-blue-600/80 transition-all flex items-center justify-center text-lg hover:border-white/40 shadow-2xl">
                  Explore Events
                </a>
              </div>
            </div>
          </div>

          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex space-x-3 z-20">
            {HERO_IMAGES.map((_, idx) => (
              <button 
                key={idx}
                onClick={() => setHeroImageIndex(idx)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${heroImageIndex === idx ? 'bg-white w-8' : 'bg-white/30 hover:bg-white/60'}`}
              />
            ))}
          </div>
        </section>

        {/* Remaining sections stay the same, but footer logo refined */}
        <section id="about" className="py-24 bg-white relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-20 items-center">
              <div>
                <div className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-800 rounded-2xl text-sm font-bold mb-6 uppercase tracking-widest shadow-sm">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mr-2 animate-pulse"></span>
                  About AIKYATHA
                </div>
                <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-8 leading-tight">
                  Unity Beyond <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-blue-500">Boundaries</span>
                </h2>
                <p className="text-xl text-slate-600 mb-6 leading-relaxed font-medium">
                  Founded with a mission to bring together the Telugu student diaspora at the Faculty of Technology, AIKYATHA is more than an organization; it's a family.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mt-10">
                  <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100 hover:border-blue-200 transition-colors shadow-sm">
                    <Heart className="text-blue-600 mb-4" size={32} />
                    <h4 className="font-bold text-slate-900 text-lg mb-2">Cultural Unity</h4>
                    <p className="text-sm text-slate-500">Keeping our heritage alive through festivals, music, and dance.</p>
                  </div>
                  <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100 hover:border-blue-200 transition-colors shadow-sm">
                    <Target className="text-blue-600 mb-4" size={32} />
                    <h4 className="font-bold text-slate-900 text-lg mb-2">Empowerment</h4>
                    <p className="text-sm text-slate-500">Providing resources and mentorship for career and personal growth.</p>
                  </div>
                </div>
              </div>
              <div className="relative group">
                <div className="absolute -inset-4 bg-gradient-to-tr from-blue-200 to-blue-50 rounded-[40px] opacity-50 group-hover:opacity-70 transition-opacity"></div>
                <img 
                  src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&q=80&w=1000" 
                  alt="Student Team Collaboration" 
                  className="rounded-[32px] shadow-2xl relative z-10 transform group-hover:-translate-y-2 transition-transform duration-500"
                />
                <div className="absolute -bottom-10 -left-10 bg-blue-900 text-white p-10 rounded-[32px] shadow-2xl hidden lg:block z-20 border-4 border-white">
                  <div className="text-5xl font-black mb-1">AI</div>
                  <div className="text-blue-200 uppercase tracking-[0.2em] text-xs font-black">AIKYATHA IMPACT</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Vision, Team, Events, Gallery sections follow the same structure as provided files */}
        <section id="vision" className="py-24 bg-slate-50 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center mb-20">
              <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-4 tracking-tight">Our Pillars of Growth</h2>
              <div className="w-24 h-2 bg-blue-600 mx-auto rounded-full"></div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-12">
              <div className="bg-white p-12 rounded-[40px] shadow-xl hover:shadow-2xl transition-all border border-slate-100 group relative overflow-hidden">
                <div className="w-20 h-20 bg-blue-900 rounded-3xl flex items-center justify-center text-white mb-10 group-hover:scale-110 transition-transform shadow-lg">
                  <Globe size={40} />
                </div>
                <h3 className="text-3xl font-black text-slate-900 mb-6">Our Vision</h3>
                <p className="text-xl text-slate-600 leading-relaxed font-medium">
                  To be the catalyst for Telugu student excellence, creating a global network of leaders who are proud of their identity and committed to positive societal change.
                </p>
              </div>
              <div className="bg-white p-12 rounded-[40px] shadow-xl hover:shadow-2xl transition-all border border-slate-100 group relative overflow-hidden">
                <div className="w-20 h-20 bg-blue-600 rounded-3xl flex items-center justify-center text-white mb-10 group-hover:scale-110 transition-transform shadow-lg">
                  <Award size={40} />
                </div>
                <h3 className="text-3xl font-black text-slate-900 mb-6">Our Mission</h3>
                <ul className="space-y-6 text-slate-600">
                  <li className="flex items-start text-lg font-medium">
                    <div className="mr-4 mt-1 bg-blue-100 p-1.5 rounded-full text-blue-700"><ChevronRight size={18} /></div>
                    Fostering an inclusive environment for all Telugu students.
                  </li>
                  <li className="flex items-start text-lg font-medium">
                    <div className="mr-4 mt-1 bg-blue-100 p-1.5 rounded-full text-blue-700"><ChevronRight size={18} /></div>
                    Organizing high-impact academic and cultural programs.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="team" className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-20">
              <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-4 tracking-tight">MEET THE CORE TEAM</h2>
              <p className="text-slate-500 max-w-2xl mx-auto text-lg font-medium">The visionaries behind AIKYATHA's success.</p>
              <div className="w-24 h-2 bg-blue-600 mx-auto mt-8 rounded-full"></div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
              {TEAM_MEMBERS.map((member) => (
                <div key={member.id} className="bg-white rounded-[32px] overflow-hidden border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group">
                  <div className="h-80 overflow-hidden relative">
                    <img src={member.image} alt={member.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-blue-900/90 via-blue-800/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-8">
                       <div className="transform translate-y-8 group-hover:translate-y-0 transition-all duration-500">
                         <h4 className="text-white font-bold mb-2">Connect with {member.name.split(' ')[0]}</h4>
                         <SocialIcons className="text-white" />
                       </div>
                    </div>
                  </div>
                  <div className="p-8 text-center bg-white relative">
                    <h3 className="text-2xl font-black text-slate-900 mb-1">{member.name}</h3>
                    <p className="text-blue-600 font-black text-xs mb-6 uppercase tracking-[0.2em]">{member.designation}</p>
                    <a href={`tel:${member.phone}`} className="inline-flex items-center justify-center w-full py-4 bg-slate-50 text-slate-700 font-bold rounded-2xl hover:bg-blue-900 hover:text-white transition-all text-sm group/btn shadow-sm">
                      <Phone size={16} className="mr-2 group-hover/btn:animate-bounce" />
                      {member.phone}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="events" className="py-24 bg-blue-950 text-white relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-20">
              <div>
                <h2 className="text-4xl md:text-5xl font-black mb-6">Upcoming Events</h2>
                <p className="text-blue-200 text-xl font-medium max-w-2xl leading-relaxed">Experience the energy of AIKYATHA.</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {EVENTS.map((event) => (
                <div key={event.id} className="bg-white/5 backdrop-blur-md border border-white/10 rounded-[32px] overflow-hidden hover:bg-white/10 transition-all shadow-2xl group flex flex-col h-full">
                  <div className="h-56 relative overflow-hidden">
                    <img src={event.image} alt={event.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute top-6 left-6 bg-white text-blue-950 p-4 rounded-2xl shadow-xl transform group-hover:rotate-12 transition-transform">
                      {event.icon}
                    </div>
                  </div>
                  <div className="p-8 flex-grow flex flex-col">
                    <h3 className="text-2xl font-black mb-4 group-hover:text-blue-300 transition-colors">{event.title}</h3>
                    <p className="text-blue-100/70 font-medium mb-8 leading-relaxed flex-grow">{event.description}</p>
                    <a href="#" className="inline-flex items-center text-sm font-black text-white hover:text-blue-300 group/link">
                      JOIN THE EVENT <ChevronRight size={18} className="ml-1" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="gallery" className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-20">
              <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-4 tracking-tight">LIFE AT AIKYATHA</h2>
              <div className="w-24 h-2 bg-blue-600 mx-auto mt-8 rounded-full"></div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {GALLERY_ITEMS.map((item) => (
                <div key={item.id} className="relative aspect-[4/3] rounded-[40px] overflow-hidden group shadow-xl">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-10">
                    <h4 className="text-white font-black text-2xl mb-1">{item.title}</h4>
                    <p className="text-blue-400 font-bold uppercase tracking-widest text-xs">AIKYATHA ARCHIVES</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-[60px] shadow-2xl overflow-hidden border border-slate-100">
              <div className="grid lg:grid-cols-5">
                <div className="lg:col-span-2 bg-blue-900 p-16 text-white relative overflow-hidden">
                  <h2 className="text-4xl font-black mb-10 relative z-10">Connect With Us</h2>
                  <div className="space-y-10 relative z-10">
                    <div className="flex items-start group">
                      <div className="bg-white/10 p-4 rounded-2xl mr-6"><Mail size={24} /></div>
                      <div>
                        <h4 className="font-bold text-white/50 uppercase tracking-widest text-xs mb-1">Email</h4>
                        <p className="text-xl font-bold">aikyatha@du.edu</p>
                      </div>
                    </div>
                  </div>
                  <div className="mt-20 pt-10 border-t border-white/10 relative z-10">
                    <SocialIcons />
                  </div>
                </div>
                <div className="lg:col-span-3 p-16">
                  <form className="space-y-8">
                    <div className="grid md:grid-cols-2 gap-8">
                      <input type="text" placeholder="Full Name" className="w-full px-6 py-4 rounded-2xl border-2 border-slate-100 focus:outline-none focus:border-blue-600 bg-slate-50 transition-all" />
                      <input type="email" placeholder="Email" className="w-full px-6 py-4 rounded-2xl border-2 border-slate-100 focus:outline-none focus:border-blue-600 bg-slate-50 transition-all" />
                    </div>
                    <textarea rows={4} placeholder="Your Message" className="w-full px-6 py-4 rounded-2xl border-2 border-slate-100 focus:outline-none focus:border-blue-600 bg-slate-50 transition-all"></textarea>
                    <button type="button" className="w-full py-5 bg-blue-900 text-white font-black rounded-2xl hover:bg-blue-800 transition-all flex items-center justify-center text-lg shadow-xl">
                      SEND MESSAGE <Send className="ml-3" size={24} />
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-slate-950 text-white pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex flex-col items-center mb-10">
            <div className="w-20 h-20 bg-white rounded-full p-1 mb-6 shadow-2xl">
              <img src={LOGO_URL} alt="AIKYATHA Logo" className="w-full h-full object-cover rounded-full" />
            </div>
            <span className="text-3xl font-black tracking-tighter">AIKYATHA</span>
            <p className="text-blue-400 font-bold uppercase tracking-[0.2em] text-[10px] mt-2">One Spirit • One Team • One Dream</p>
          </div>
          <SocialIcons className="justify-center mb-10" />
          <div className="border-t border-white/5 pt-10 text-slate-600 text-sm font-bold uppercase tracking-widest">
            <p>&copy; {new Date().getFullYear()} AIKYATHA STUDENT ORG. ALL RIGHTS RESERVED.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
