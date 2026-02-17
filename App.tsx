
import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Menu, 
  X, 
  ArrowRight, 
  ChevronRight,
  Download,
  ExternalLink,
  FileText
} from 'lucide-react';
import { PROJECTS, CORE_SKILLS, PHILOSOPHY_ITEMS, VALUE_STRIP } from './constants';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#home" className="text-xl font-extrabold tracking-tighter flex items-center gap-2">
          <div className="w-8 h-8 bg-orange-600 flex items-center justify-center rounded text-white italic">W</div>
          <span className={scrolled ? 'text-zinc-900' : 'text-zinc-900 md:text-white'}>WALIU THE FABRICATOR.</span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className={`text-sm font-medium transition-colors ${scrolled ? 'text-zinc-600 hover:text-orange-600' : 'text-zinc-700 md:text-zinc-200 hover:text-orange-500'}`}
            >
              {link.name}
            </a>
          ))}
          <a href="#contact" className="bg-orange-600 text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-orange-700 transition-colors">
            Hire Me
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2 text-zinc-900">
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-xl border-t border-zinc-100 py-6 px-6 flex flex-col gap-4 animate-in slide-in-from-top duration-300">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              onClick={() => setIsOpen(false)}
              className="text-lg font-medium text-zinc-800 border-b border-zinc-50 pb-2"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#contact" 
            onClick={() => setIsOpen(false)}
            className="bg-orange-600 text-white text-center py-3 rounded-xl font-bold"
          >
            Contact Me
          </a>
        </div>
      )}
    </nav>
  );
};

const App: React.FC = () => {
  const portfolioDriveUrl = "https://drive.google.com/drive/folders/1QWdM75pEk8zJbp0mQVpU0awyTYcTXwkk";

  return (
    <div className="min-h-screen selection:bg-orange-100 selection:text-orange-700">
      <Navbar />

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&q=80&w=2000" 
            className="w-full h-full object-cover grayscale opacity-20"
            alt="Fabrication Workshop"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-zinc-50 via-zinc-50/90 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-100 text-orange-700 text-xs font-bold uppercase tracking-widest">
              Available for Hire
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold text-zinc-900 leading-tight">
              Fabrication Technician Focused on <span className="text-orange-600">Precision</span> and Quality
            </h1>
            <p className="text-xl text-zinc-600 max-w-xl leading-relaxed">
              Hands-on experience in metal fabrication, welding, and structural work. I help teams deliver durable, accurate, and professionally finished fabrication projects.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#projects" className="bg-zinc-900 text-white px-8 py-4 rounded-xl font-bold flex items-center gap-2 hover:bg-zinc-800 transition-all transform hover:-translate-y-1">
                View My Work <ArrowRight size={20} />
              </a>
              <a 
                href={portfolioDriveUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="border-2 border-zinc-200 text-zinc-700 px-8 py-4 rounded-xl font-bold hover:bg-zinc-100 transition-all transform hover:-translate-y-1 flex items-center gap-2"
              >
                <FileText size={20} /> Full Portfolio
              </a>
            </div>
          </div>
          <div className="hidden md:block relative">
            <div className="absolute -inset-4 bg-orange-600/10 rounded-2xl blur-3xl"></div>
            <div className="relative border-4 border-white shadow-2xl rounded-2xl overflow-hidden aspect-[4/5]">
              <img 
                src="https://images.unsplash.com/photo-1531289172679-0551068c07e1?auto=format&fit=crop&q=80&w=1200" 
                className="w-full h-full object-cover"
                alt="Working in workshop"
              />
              <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur p-4 rounded-xl shadow-lg border border-white">
                <p className="text-sm font-bold text-zinc-900 italic">"Good fabrication is measured by strength and precision."</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Value Strip */}
      <div className="bg-zinc-900 py-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {VALUE_STRIP.map((item, i) => (
              <div key={i} className="flex flex-col md:flex-row items-center justify-center gap-3 text-white/80 group">
                <div className="p-2 rounded-lg bg-white/5 group-hover:bg-orange-600 transition-colors">
                  {item.icon}
                </div>
                <span className="font-semibold text-sm md:text-base">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* About Section */}
      <section id="about" className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <img src="https://images.unsplash.com/photo-1516937622528-f479c1538350?auto=format&fit=crop&q=80&w=400" className="rounded-2xl shadow-lg mt-8" alt="Welding Detail" />
                <img src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=400" className="rounded-2xl shadow-lg" alt="Construction Site" />
              </div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-orange-600 text-white p-8 rounded-2xl shadow-2xl text-center">
                <span className="block text-4xl font-black">5+</span>
                <span className="text-xs font-bold uppercase tracking-widest opacity-80">Years Experience</span>
              </div>
            </div>
            
            <div className="space-y-6">
              <h2 className="text-sm font-black text-orange-600 uppercase tracking-widest">What I Bring to Your Team</h2>
              <h3 className="text-4xl font-extrabold text-zinc-900 leading-tight">Professional fabrication technician with a focus on reliability.</h3>
              <p className="text-zinc-600 leading-relaxed">
                I am a hands-on fabrication technician with experience supporting metal and structural projects from material preparation to final finishing. My focus is simple: do clean work, follow specifications, and support the team to deliver quality results on time.
              </p>
              
              <ul className="space-y-4 pt-4">
                {[
                  "Strong attention to measurement and detail",
                  "Clean and durable welding work",
                  "Ability to read and interpret basic fabrication drawings",
                  "Safety-first workshop mindset",
                  "Reliable with deadlines and teamwork"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="mt-1 flex-shrink-0 w-5 h-5 rounded-full bg-orange-100 flex items-center justify-center text-orange-600">
                      <ChevronRight size={14} />
                    </div>
                    <span className="text-zinc-700 font-medium">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-8">
                <a 
                  href={portfolioDriveUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-zinc-900 font-bold hover:text-orange-600 transition-colors group"
                >
                  View My Drive Portfolio <ExternalLink size={20} className="group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Overview */}
      <section id="skills" className="py-24 bg-zinc-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <h2 className="text-sm font-black text-orange-600 uppercase tracking-widest">Expertise</h2>
            <h3 className="text-4xl font-extrabold text-zinc-900">Core Fabrication Skills</h3>
            <p className="text-zinc-600">I specialize in practical workshop skills that drive projects from raw materials to completed structures.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {CORE_SKILLS.map((skill, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-zinc-100 hover:shadow-md transition-shadow group">
                <div className="flex justify-between items-end mb-4">
                  <div>
                    <span className="block text-xs font-bold text-orange-600 uppercase mb-1">{skill.level}</span>
                    <h4 className="text-xl font-bold text-zinc-900">{skill.name}</h4>
                  </div>
                  <span className="mono text-2xl font-black text-zinc-200 group-hover:text-orange-100 transition-colors">{skill.percentage}%</span>
                </div>
                <div className="h-2 w-full bg-zinc-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-zinc-900 rounded-full group-hover:bg-orange-600 transition-all duration-1000" 
                    style={{ width: `${skill.percentage}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 grid md:grid-cols-4 gap-4">
            {[
              { label: 'Attention to detail', value: 'High' },
              { label: 'Time consciousness', value: 'Strict' },
              { label: 'Willingness to learn', value: 'Enthusiastic' },
              { label: 'Workshop discipline', value: 'Total' }
            ].map((item, i) => (
              <div key={i} className="bg-white/50 border border-dashed border-zinc-200 p-4 rounded-xl text-center">
                <span className="block text-xs text-zinc-500 font-bold uppercase tracking-widest mb-1">{item.label}</span>
                <span className="text-lg font-bold text-zinc-900">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section id="projects" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
            <div className="space-y-4">
              <h2 className="text-sm font-black text-orange-600 uppercase tracking-widest">Portfolio</h2>
              <h3 className="text-4xl font-extrabold text-zinc-900 leading-tight">Selected Fabrication Work</h3>
              <p className="text-zinc-600 max-w-xl">A few hands-on projects that demonstrate my practical fabrication ability and commitment to clean workmanship.</p>
            </div>
            <a 
              href={portfolioDriveUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-orange-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-orange-700 transition-colors"
            >
              View Full Work Documentation <ExternalLink size={18} />
            </a>
          </div>

          <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">
            {PROJECTS.map((project) => (
              <div key={project.id} className="group flex flex-col h-full bg-white rounded-2xl border border-zinc-100 overflow-hidden shadow-sm hover:shadow-xl transition-all">
                <div className="relative h-60 overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-zinc-900/80 backdrop-blur text-white px-3 py-1 rounded-full text-xs font-bold">
                    {project.role}
                  </div>
                </div>
                
                <div className="p-8 flex-grow flex flex-col">
                  <h4 className="text-2xl font-extrabold text-zinc-900 mb-2 group-hover:text-orange-600 transition-colors">
                    {project.name}
                  </h4>
                  <p className="text-zinc-600 mb-6 text-sm line-clamp-2">{project.description}</p>
                  
                  <div className="space-y-4 mb-6">
                    <div>
                      <span className="text-xs font-black uppercase text-zinc-400 tracking-wider">Work Done:</span>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {project.workDone.map((work, i) => (
                          <span key={i} className="px-2 py-1 bg-zinc-50 text-zinc-600 rounded text-xs font-medium border border-zinc-100">
                            {work}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <span className="text-xs font-black uppercase text-zinc-400 tracking-wider">Outcome:</span>
                      <p className="text-sm font-semibold text-zinc-700 mt-1">{project.outcome}</p>
                    </div>
                  </div>

                  <div className="mt-auto pt-6 border-t border-zinc-50">
                    <a 
                      href={portfolioDriveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-bold text-orange-600 flex items-center gap-1 hover:gap-2 transition-all"
                    >
                      Project Details <ExternalLink size={16} />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-24 bg-zinc-900 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-orange-600/20 blur-3xl rounded-full"></div>
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-zinc-100/5 blur-3xl rounded-full"></div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="max-w-3xl mb-16 space-y-4">
            <h2 className="text-sm font-black text-orange-500 uppercase tracking-widest">Approach</h2>
            <h3 className="text-4xl md:text-5xl font-extrabold leading-tight">How I Approach Fabrication Work</h3>
            <p className="text-zinc-400 text-lg">I believe good fabrication is a synergy of technical skill and mindset. I bring these values to every workshop I part of.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8">
            {PHILOSOPHY_ITEMS.map((item, i) => (
              <div key={i} className="p-6 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-colors">
                <div className="w-12 h-12 bg-orange-600 rounded-xl flex items-center justify-center mb-6 shadow-lg shadow-orange-600/20">
                  {item.icon}
                </div>
                <h4 className="text-xl font-bold mb-3">{item.title}</h4>
                <p className="text-sm text-zinc-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-orange-600 relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-6 text-center text-white relative z-10">
          <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight">Open to Fabrication Opportunities</h2>
          <p className="text-xl md:text-2xl font-medium mb-12 opacity-90">
            I’m currently seeking opportunities to contribute my fabrication skills within a professional team in Lagos or remotely for structural projects.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <a href="tel:+2347019893918" className="w-full sm:w-auto bg-white text-orange-600 px-10 py-5 rounded-2xl font-black text-lg shadow-2xl hover:bg-zinc-100 transition-all flex items-center justify-center gap-3">
              <Phone size={24} /> Call Me
            </a>
            <a href="mailto:contact@fabricator.com" className="w-full sm:w-auto bg-zinc-900 text-white px-10 py-5 rounded-2xl font-black text-lg shadow-2xl hover:bg-zinc-800 transition-all flex items-center justify-center gap-3">
              <Mail size={24} /> Email Me
            </a>
          </div>
        </div>
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            <div className="space-y-8">
              <div className="space-y-4">
                <h2 className="text-sm font-black text-orange-600 uppercase tracking-widest">Get In Touch</h2>
                <h3 className="text-4xl font-extrabold text-zinc-900 leading-tight">Let's discuss your next project.</h3>
                <p className="text-zinc-600 max-lg leading-relaxed">
                  I am available for fabrication technician roles, workshop assistant roles, or junior welding positions. If your team values reliability and clean workmanship, I’d be glad to contribute.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-center gap-6 p-6 rounded-2xl bg-zinc-50 border border-zinc-100 group hover:border-orange-200 transition-colors">
                  <div className="w-14 h-14 bg-white rounded-xl shadow-sm flex items-center justify-center text-orange-600 group-hover:scale-110 transition-transform">
                    <Phone size={24} />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-zinc-400 uppercase tracking-widest mb-1">Call / WhatsApp</span>
                    <a href="tel:+2347019893918" className="text-xl font-bold text-zinc-900">+234 701 989 3918</a>
                  </div>
                </div>

                <div className="flex items-center gap-6 p-6 rounded-2xl bg-zinc-50 border border-zinc-100 group hover:border-orange-200 transition-colors">
                  <div className="w-14 h-14 bg-white rounded-xl shadow-sm flex items-center justify-center text-orange-600 group-hover:scale-110 transition-transform">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-zinc-400 uppercase tracking-widest mb-1">Location</span>
                    <span className="text-xl font-bold text-zinc-900">Lagos, Nigeria</span>
                  </div>
                </div>
              </div>

              <div className="pt-8">
                <p className="text-sm italic text-zinc-500 font-medium">"If your team values reliability and clean workmanship, I’d be glad to contribute."</p>
              </div>
            </div>

            <div className="bg-zinc-50 p-8 md:p-12 rounded-3xl border border-zinc-100">
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-zinc-700">Full Name</label>
                    <input type="text" placeholder="John Doe" className="w-full bg-white px-5 py-4 rounded-xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-orange-600 focus:border-transparent transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-zinc-700">Email Address</label>
                    <input type="email" placeholder="john@example.com" className="w-full bg-white px-5 py-4 rounded-xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-orange-600 focus:border-transparent transition-all" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-zinc-700">Subject</label>
                  <input type="text" placeholder="New Project Opportunity" className="w-full bg-white px-5 py-4 rounded-xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-orange-600 focus:border-transparent transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-zinc-700">How can I help you?</label>
                  <textarea rows={5} placeholder="Describe your project requirements..." className="w-full bg-white px-5 py-4 rounded-xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-orange-600 focus:border-transparent transition-all resize-none"></textarea>
                </div>
                <button type="submit" className="w-full bg-orange-600 text-white py-5 rounded-2xl font-black text-lg shadow-xl hover:bg-orange-700 transition-all flex items-center justify-center gap-2">
                  Send Message <ArrowRight size={20} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-zinc-950 text-white">
        <div className="max-w-7xl mx-auto px-6 border-b border-white/5 pb-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-center md:text-left">
              <a href="#home" className="text-2xl font-black tracking-tighter flex items-center justify-center md:justify-start gap-2 mb-2">
                <div className="w-8 h-8 bg-orange-600 flex items-center justify-center rounded text-white italic text-base">W</div>
                WALIU THE FABRICATOR.
              </a>
              <p className="text-zinc-500 text-sm">Professional Fabrication & Structural Services</p>
            </div>
            
            <div className="flex gap-8">
              <a 
                href={portfolioDriveUrl} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-zinc-400 hover:text-white transition-colors flex items-center gap-1"
              >
                <FileText size={16} /> Full Portfolio
              </a>
              <a href="#" className="text-zinc-400 hover:text-white transition-colors">LinkedIn</a>
              <a href="#" className="text-zinc-400 hover:text-white transition-colors">Instagram</a>
              <a href="#" className="text-zinc-400 hover:text-white transition-colors">WhatsApp</a>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 pt-12 text-center md:text-left flex flex-col md:flex-row justify-between gap-6">
          <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest">© 2024 Fabrication Technician Portfolio. Built with Precision.</p>
          <div className="flex items-center justify-center md:justify-end gap-6 text-zinc-500 text-xs font-bold uppercase tracking-widest">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Work</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
