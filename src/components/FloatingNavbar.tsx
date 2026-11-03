import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Terminal } from 'lucide-react';

interface FloatingNavbarProps {
  avatarUrl: string;
}

export default function FloatingNavbar({ avatarUrl }: FloatingNavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about-me', 'projects', 'trajectory', 'contacts'];
      const scrollPosition = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Início', href: '#home', id: 'home', code: '~/' },
    { label: 'Especialidades', href: '#about-me', id: 'about-me', code: '01.' },
    { label: 'Projetos', href: '#projects', id: 'projects', code: '02.' },
    { label: 'Trajetória', href: '#trajectory', id: 'trajectory', code: '03.' },
    { label: 'Contato', href: '#contacts', id: 'contacts', code: '04.' },
  ];

  return (
    <nav className="sticky top-4 z-50 max-w-5xl mx-auto px-4 sm:px-6 w-full">
      <div className="w-full flex items-center justify-between bg-zinc-950/95 border border-zinc-800 hover:border-zinc-700 backdrop-blur-xl rounded-full px-4 sm:px-5 py-2.5 shadow-2xl transition-all">
        
        {/* Brand / Logo */}
        <a 
          href="#home" 
          className="flex items-center gap-2.5 group text-white cursor-pointer select-none"
        >
          <div className="relative shrink-0">
            <img 
              src={avatarUrl} 
              alt="Aldemir Sales" 
              onError={(e) => {
                (e.target as HTMLImageElement).src = 'https://avatars.githubusercontent.com/u/239443728?v=4';
              }}
              className="w-7 h-7 sm:w-8 sm:h-8 rounded-full object-cover border border-zinc-700 group-hover:border-emerald-400 transition-colors"
            />
            <span className="absolute bottom-0 right-0 w-2 h-2 rounded-full bg-emerald-400 border border-black" />
          </div>

          <div className="flex items-baseline gap-1">
            <span className="font-consolas text-emerald-400 text-xs sm:text-sm font-bold">
              &gt;
            </span>
            <span className="text-white font-extrabold text-sm sm:text-base tracking-tight group-hover:text-emerald-300 transition-colors">
              Aldemir Sales
            </span>
            <span className="font-consolas text-[11px] text-zinc-400 font-semibold hidden sm:inline-block">
              .dev
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <ul className="hidden sm:flex items-center gap-6 list-none m-0 p-0">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id} className="relative group py-1">
                <a 
                  href={item.href}
                  className={`text-xs sm:text-sm transition-all duration-200 flex items-center gap-1.5 ${
                    isActive 
                      ? 'text-white font-bold' 
                      : 'text-zinc-300 hover:text-white font-medium'
                  }`}
                >
                  <span className={`font-consolas text-xs ${isActive ? 'text-emerald-400 font-bold' : 'text-zinc-500 group-hover:text-zinc-300'}`}>
                    {item.code}
                  </span>
                  <span>{item.label}</span>
                </a>
                <div 
                  className={`absolute -bottom-1 left-0 right-0 h-[2px] transition-all duration-300 ${
                    isActive ? 'w-full bg-emerald-400' : 'w-0 bg-zinc-500 group-hover:w-full'
                  }`}
                />
              </li>
            );
          })}
        </ul>

        {/* Right CTA */}
        <div className="hidden sm:flex items-center gap-3">
          <a
            href="#contacts"
            className="h-8 inline-flex items-center justify-center gap-1.5 px-4 rounded-full bg-white text-black hover:bg-zinc-200 border border-white text-xs font-bold leading-none shadow-md active:scale-95 transition-all cursor-pointer"
          >
            <span>Falar Comigo</span>
            <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
          </a>
        </div>

        {/* Mobile Menu Toggle Button */}
        <button
          type="button"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
          className="sm:hidden text-zinc-200 hover:text-white p-1.5 rounded-lg focus:outline-none cursor-pointer"
        >
          {isMenuOpen ? <X className="w-5 h-5 text-white" /> : <Menu className="w-5 h-5 text-white" />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {isMenuOpen && (
        <div className="sm:hidden mt-2 p-3 bg-zinc-950 border border-zinc-800 backdrop-blur-2xl rounded-2xl flex flex-col gap-1.5 shadow-2xl animate-in fade-in slide-in-from-top-2 duration-200">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={() => setIsMenuOpen(false)}
              className={`text-xs py-2.5 px-3 rounded-lg transition-colors flex items-center justify-between font-medium ${
                activeSection === item.id 
                  ? 'bg-zinc-800 text-white font-bold' 
                  : 'text-zinc-300 hover:bg-zinc-900 hover:text-white'
              }`}
            >
              <span>{item.label}</span>
              <span className="font-consolas text-emerald-400 font-bold">{item.code}</span>
            </a>
          ))}
          <a
            href="#contacts"
            onClick={() => setIsMenuOpen(false)}
            className="mt-1 text-center text-xs font-bold py-2.5 px-4 rounded-full bg-white text-black hover:bg-zinc-200 transition-all shadow-md cursor-pointer"
          >
            Falar Comigo
          </a>
        </div>
      )}
    </nav>
  );
}
