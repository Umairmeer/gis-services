"use client"
import { useState } from 'react';

// --- SVG Icon Components ---
// Using inline SVGs to keep everything in one file and avoid external dependencies.

const MapPinIcon = ({ className = "w-6 h-6" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
    <circle cx="12" cy="10" r="3"></circle>
  </svg>
);

const WavesIcon = ({ className = "w-6 h-6" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M3 6.9c.7.4 1.5.8 2.3 1.1C7.8 9 9.8 8.9 12 10c2.2 1.1 4.2 1 6.7.1 1.1-.4 2.1-.8 3.3-1.1"></path>
    <path d="M3 10.9c.7.4 1.5.8 2.3 1.1C7.8 13 9.8 12.9 12 14c2.2 1.1 4.2 1 6.7.1 1.1-.4 2.1-.8 3.3-1.1"></path>
    <path d="M3 14.9c.7.4 1.5.8 2.3 1.1C7.8 17 9.8 16.9 12 18c2.2 1.1 4.2 1 6.7.1 1.1-.4 2.1-.8 3.3-1.1"></path>
  </svg>
);

// New icon for training courses
const UserCheckIcon = ({ className = "w-6 h-6" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
     <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
     <circle cx="8.5" cy="7" r="4" />
     <polyline points="17 11 19 13 23 9" />
  </svg>
);

const UsersIcon = ({ className = "w-6 h-6" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
    <circle cx="9" cy="7" r="4"></circle>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
    <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
  </svg>
);

const CpuIcon = ({ className = "w-6 h-6" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect x="4" y="4" width="16" height="16" rx="2" ry="2"></rect>
    <rect x="9" y="9" width="6" height="6"></rect>
    <line x1="9" y1="1" x2="9" y2="4"></line>
    <line x1="15" y1="1" x2="15" y2="4"></line>
    <line x1="9" y1="20" x2="9" y2="23"></line>
    <line x1="15" y1="20" x2="15" y2="23"></line>
    <line x1="20" y1="9" x2="23" y2="9"></line>
    <line x1="20" y1="14" x2="23" y2="14"></line>
    <line x1="1" y1="9" x2="4" y2="9"></line>
    <line x1="1" y1="14" x2="4" y2="14"></line>
  </svg>
);

const CheckCircleIcon = ({ className = "w-6 h-6" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
        <polyline points="22 4 12 14.01 9 11.01"></polyline>
    </svg>
);

const MenuIcon = ({ className = "w-6 h-6" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <line x1="3" y1="12" x2="21" y2="12"></line>
    <line x1="3" y1="6" x2="21" y2="6"></line>
    <line x1="3" y1="18" x2="21" y2="18"></line>
  </svg>
);

const XIcon = ({ className = "w-6 h-6" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <line x1="18" y1="6" x2="6" y2="18"></line>
    <line x1="6" y1="6" x2="18" y2="18"></line>
  </svg>
);


// --- Main Page Component ---
export default function HomePage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { href: '#services', label: 'Services' },
    { href: '#why-us', label: 'Why Us' },
    { href: '#about', label: 'About' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <div className="bg-slate-50 font-sans text-slate-800 antialiased">
      {/* --- Header --- */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-sm shadow-md">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <a href="#" className="flex items-center space-x-2">
            <MapPinIcon className="w-8 h-8 text-cyan-600"/>
            <span className="text-xl font-bold tracking-tight text-slate-900">
              GIS & Hydrology Experts
            </span>
          </a>
          
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="text-slate-600 hover:text-cyan-600 transition-colors duration-300">
                {link.label}
              </a>
            ))}
          </nav>

           <a href="#contact" className="hidden md:inline-block bg-cyan-600 text-white font-semibold px-5 py-2 rounded-lg hover:bg-cyan-700 transition-all duration-300 shadow-sm">
              Get a Quote
            </a>
          
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-slate-700">
            {isMenuOpen ? <XIcon /> : <MenuIcon />}
          </button>
        </div>

        {/* --- Mobile Menu --- */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-slate-200">
            <nav className="flex flex-col items-center space-y-4 p-4">
              {navLinks.map((link) => (
                <a key={link.href} href={link.href} onClick={() => setIsMenuOpen(false)} className="text-slate-600 hover:text-cyan-600 transition-colors duration-300 w-full text-center py-2">
                  {link.label}
                </a>
              ))}
              <a href="#contact" onClick={() => setIsMenuOpen(false)} className="w-full text-center bg-cyan-600 text-white font-semibold px-5 py-2 rounded-lg hover:bg-cyan-700 transition-all duration-300 shadow-sm">
                Get a Quote
              </a>
            </nav>
          </div>
        )}
      </header>
      
      <main className="pt-20">
        {/* --- Hero Section --- */}
        <section className="relative h-[60vh] md:h-[70vh] flex items-center bg-cover bg-center" style={{ backgroundImage: "url('https://placehold.co/1600x900/a7d8de/334155?text=Civil+Engineering+Project')" }}>
          <div className="absolute inset-0 bg-slate-900/60"></div>
          <div className="container mx-auto px-6 text-center relative z-10">
            <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-4 tracking-tight">
              Precision in Every Projection
            </h1>
            <p className="text-lg md:text-xl text-slate-200 max-w-3xl mx-auto">
              Expert GIS mapping and advanced hydrological modeling for robust and sustainable civil engineering solutions.
            </p>
            <a href="#services" className="mt-8 inline-block bg-cyan-600 text-white font-bold text-lg px-8 py-4 rounded-lg hover:bg-cyan-500 transform hover:scale-105 transition-all duration-300 shadow-lg">
              Explore Our Services
            </a>
          </div>
        </section>

        {/* --- Services Section --- */}
        <section id="services" className="py-20 bg-white">
          <div className="container mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Our Core Services</h2>
              <p className="text-slate-600 mt-2 max-w-2xl mx-auto">We provide a comprehensive range of geospatial, hydrological, and training services.</p>
            </div>
            {/* --- UPDATED SERVICES GRID --- */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              <ServiceCard 
                icon={<MapPinIcon className="w-12 h-12 text-cyan-600"/>}
                title="GIS Maps for all fields of Study"
                description="Creating detailed, data-rich GIS maps tailored to diverse fields including urban planning, environmental science, and infrastructure."
              />
              <ServiceCard 
                icon={<WavesIcon className="w-12 h-12 text-cyan-600"/>}
                title="Hydrology and Hydraulic Design"
                description="Expert analysis and design for water resource systems, including drainage, flood control, and sustainable water management."
              />
              <ServiceCard 
                icon={<UserCheckIcon className="w-12 h-12 text-cyan-600"/>}
                title="GIS Training Course"
                description="Comprehensive, hands-on training for professionals to master GIS software and spatial analysis techniques from the ground up."
              />
              <ServiceCard 
                icon={<UserCheckIcon className="w-12 h-12 text-cyan-600"/>}
                title="HEC-HMS Training Course"
                description="Specialized course focused on the Hydrologic Modeling System (HEC-HMS) for advanced rainfall-runoff simulation and analysis."
              />
              <ServiceCard 
                icon={<UserCheckIcon className="w-12 h-12 text-cyan-600"/>}
                title="HEC-RAS Training Course"
                description="In-depth training on the River Analysis System (HEC-RAS) for modeling river hydraulics, sediment transport, and channel flow."
              />
            </div>
          </div>
        </section>

        {/* --- Why Choose Us Section --- */}
        <section id="why-us" className="py-20 bg-slate-50">
          <div className="container mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Why Partner With Us?</h2>
              <p className="text-slate-600 mt-2 max-w-2xl mx-auto">Our commitment to excellence and innovation sets us apart.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <FeatureCard 
                icon={<UsersIcon className="w-10 h-10 text-cyan-600" />}
                title="Expert Team"
                description="Our team comprises certified professionals with decades of combined experience in civil engineering and geospatial sciences."
              />
              <FeatureCard 
                icon={<CpuIcon className="w-10 h-10 text-cyan-600" />}
                title="Cutting-Edge Technology"
                description="We utilize the latest software and hardware, including drones and LiDAR, to ensure data accuracy and efficiency."
              />
              <FeatureCard 
                icon={<CheckCircleIcon className="w-10 h-10 text-cyan-600" />}
                title="Proven Results"
                description="A strong track record of successful projects for clients across public and private sectors."
              />
            </div>
          </div>
        </section>

        {/* --- About Us Section --- */}
        <section id="about" className="py-20 bg-white">
          <div className="container mx-auto px-6 flex flex-col md:flex-row items-center gap-12">
            <div className="md:w-1/2">
                <img src="https://placehold.co/600x400/38bdf8/ffffff?text=Our+Team" alt="Our Team" className="rounded-lg shadow-2xl w-full" />
            </div>
            <div className="md:w-1/2">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">About Our Company</h2>
              <p className="text-slate-600 mb-4 leading-relaxed">
                Founded in 2010, GIS Mapping and Hydrology Experts has been at the forefront of integrating advanced technology with traditional civil engineering practices. Our mission is to provide data-driven solutions that are not only efficient and cost-effective but also environmentally sustainable.
              </p>
              <p className="text-slate-600 leading-relaxed">
                We believe that a deep understanding of geography and water systems is fundamental to building resilient infrastructure for the future. We work closely with our clients to turn complex data into actionable plans.
              </p>
            </div>
          </div>
        </section>

        {/* --- Contact Section --- */}
        <section id="contact" className="py-20 bg-cyan-700 text-white">
          <div className="container mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold">Get in Touch</h2>
              <p className="mt-2 max-w-2xl mx-auto text-cyan-100">Have a project in mind? We'd love to hear from you. Fill out the form below to get started.</p>
            </div>
            <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-xl p-8">
              <form className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-700">Full Name</label>
                  <input type="text" name="name" id="name" className="mt-1 block w-full px-4 py-2 border border-slate-300 rounded-md shadow-sm focus:ring-cyan-500 focus:border-cyan-500 text-slate-800" placeholder="John Doe"/>
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-700">Email Address</label>
                  <input type="email" name="email" id="email" className="mt-1 block w-full px-4 py-2 border border-slate-300 rounded-md shadow-sm focus:ring-cyan-500 focus:border-cyan-500 text-slate-800" placeholder="you@example.com"/>
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-700">Message</label>
                  <textarea name="message" id="message" rows="4" className="mt-1 block w-full px-4 py-2 border border-slate-300 rounded-md shadow-sm focus:ring-cyan-500 focus:border-cyan-500 text-slate-800" placeholder="Tell us about your project..."></textarea>
                </div>
                <div>
                  <button type="submit" className="w-full bg-cyan-600 text-white font-semibold py-3 px-4 rounded-md hover:bg-cyan-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500 transition-colors duration-300">
                    Send Message
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* --- Footer --- */}
      <footer className="bg-slate-900 text-slate-400 py-8">
        <div className="container mx-auto px-6 text-center">
          <p>&copy; {new Date().getFullYear()} GIS Mapping and Hydrology Experts. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
}

// --- Sub-components for Cards ---

function ServiceCard({ icon, title, description }) {
  return (
    <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col">
      <div className="mb-4">{icon}</div>
      <h3 className="text-xl font-bold text-slate-800 mb-2 flex-grow">{title}</h3>
      <p className="text-slate-600">{description}</p>
    </div>
  );
}

function FeatureCard({ icon, title, description }) {
  return (
    <div className="text-center p-6">
      <div className="flex items-center justify-center h-20 w-20 rounded-full bg-white shadow-md mx-auto mb-6">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-slate-800 mb-2">{title}</h3>
      <p className="text-slate-600">{description}</p>
    </div>
  );
}

