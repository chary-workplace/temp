import React, { useState, useEffect, useRef } from 'react';
import MenuIcon from './MenuIcon';
import { TwitterIcon, LinkedInIcon, InstagramIcon, YoutubeIcon, DiscordIcon } from './SocialIcons';

// SVG Message Icon for the contact button
const MessageIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-white">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
  </svg>
);

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close menu on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const navLinks = [
    { name: 'Features', href: '#features' },
    { name: 'How it works', href: '#how-it-works' },
    { name: 'Integration', href: '#integration' },
    { name: 'Performance', href: '#performance' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'FAQ', href: '#faq' },
  ];

  const secondaryLinks = [
    { name: 'About us', href: '#about-us' },
    { name: 'Client Insight', href: '#client-insights' },
    { name: 'Journal', href: '#journal' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      ref={menuRef}
      className={`relative transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] pointer-events-auto ${
        isOpen ? 'w-[540px]' : 'w-[270px]'
      }`}
    >
      <div className={`
        bg-white/90 backdrop-blur-2xl 
        border border-white/60
        shadow-[0_20px_40px_rgba(0,0,0,0.04),0_0_0_1px_rgba(0,0,0,0.02)]
        rounded-[32px] 
        overflow-hidden
        transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)]
      `}>
        
        {/* Header */}
        <div className="relative flex items-center justify-between p-3 pl-6 pr-3 h-[72px] z-20">
          
          {/* Left: Logo */}
          <div className="flex-shrink-0">
             <a href="#top" className="flex items-center gap-2 opacity-100 hover:opacity-80 transition-opacity">
               <svg width="28" height="28" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M20 20L8 13.0718V3.07181L20 10V20Z" fill="#EA4335"/>
                  <path d="M20 20V10L32 3.07181V13.0718L20 20Z" fill="#FBBC04"/>
                  <path d="M20 20L32 26.9282V36.9282L20 30V20Z" fill="#34A853"/>
                  <path d="M20 20V30L8 36.9282V26.9282L20 20Z" fill="#4285F4"/>
               </svg>
               <span className="text-xl font-black tracking-tight text-[#202124]">ORIGIN</span>
             </a>
          </div>

          {/* Center: Menu Toggle - Absolute to stay perfectly centered */}
          <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <button 
              onClick={toggleMenu}
              className="w-12 h-12 flex items-center justify-center rounded-full hover:bg-black/5 transition-colors focus:outline-none"
              aria-label="Toggle Menu"
            >
              <MenuIcon isOpen={isOpen} />
            </button>
          </div>

          {/* Right: Contact Button - Expands to "Book a Call" when open */}
          <div className="flex items-center">
            <a 
              href="#contact"
              className={`
                relative h-12 rounded-full flex items-center justify-center shadow-sm overflow-hidden group bg-[#4285F4]
                transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)]
                ${isOpen ? 'w-[150px] px-5' : 'w-12'}
              `}
            >
              <div className="relative z-10 flex items-center justify-center">
                 <MessageIcon />
                 <span className={`
                   ml-2 font-medium text-[15px] text-white whitespace-nowrap overflow-hidden transition-all duration-500
                   ${isOpen ? 'opacity-100 max-w-[100px]' : 'opacity-0 max-w-0'}
                 `}>
                   Book a Call
                 </span>
              </div>
              <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity" />
            </a>
          </div>
        </div>

        {/* Expanded Content Area */}
        <div 
          className={`
            overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)]
            ${isOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}
          `}
        >
          <div className="px-8 pb-8 pt-2">
            <div className="grid grid-cols-2 gap-12">
              
              {/* Column 1 Links */}
              <ul className="flex flex-col gap-3">
                {navLinks.map((link, idx) => (
                  <li key={link.name} 
                      className="transform transition-all duration-500"
                      style={{ 
                        transitionDelay: isOpen ? `${idx * 30}ms` : '0ms',
                        opacity: isOpen ? 1 : 0,
                        transform: isOpen ? 'translateY(0)' : 'translateY(-10px)'
                      }}
                  >
                    <a href={link.href} className="text-[16px] text-[#5f6368] hover:text-[#4285F4] transition-colors block py-1" onClick={() => setIsOpen(false)}>
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>

              {/* Column 2 Links & Socials */}
              <div className="flex flex-col justify-between h-full">
                <ul className="flex flex-col gap-3">
                  {secondaryLinks.map((link, idx) => (
                    <li key={link.name}
                        className="transform transition-all duration-500"
                        style={{ 
                          transitionDelay: isOpen ? `${(idx + navLinks.length) * 30}ms` : '0ms',
                          opacity: isOpen ? 1 : 0,
                          transform: isOpen ? 'translateY(0)' : 'translateY(-10px)'
                        }}
                    >
                      <a href={link.href} className="text-[16px] text-[#5f6368] hover:text-[#4285F4] transition-colors block py-1" onClick={() => setIsOpen(false)}>
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>

                {/* Social Icons Aligned Bottom Right */}
                <div 
                  className="flex items-center justify-end gap-5 mt-8 pt-4"
                  style={{
                    transition: 'opacity 500ms ease 300ms, transform 500ms ease 300ms',
                    opacity: isOpen ? 1 : 0,
                    transform: isOpen ? 'translateY(0)' : 'translateY(10px)'
                  }}
                >
                  {[
                    { Icon: TwitterIcon, href: 'https://twitter.com' },
                    { Icon: LinkedInIcon, href: 'https://linkedin.com' },
                    { Icon: InstagramIcon, href: 'https://instagram.com' },
                    { Icon: YoutubeIcon, href: 'https://youtube.com' },
                    { Icon: DiscordIcon, href: 'https://discord.com' },
                  ].map((item, i) => (
                    <a 
                      key={i} 
                      href={item.href} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-[#9aa0a6] hover:text-[#4285F4] transition-colors hover:scale-110 transform duration-200"
                    >
                      <item.Icon className="w-5 h-5" />
                    </a>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;