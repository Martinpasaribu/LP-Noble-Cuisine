'use client'

import { Utensils, ShoppingBag, Search, Globe } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation'; // Untuk deteksi halaman aktif

export const Navbar = () => {
  const pathname = usePathname();

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'The Menu', href: '/menu' },
    { name: 'Heritage', href: '/about' },
    { name: 'Location', href: '/contact' },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-midnight/90 backdrop-blur-xl border-b border-gold/10 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto h-24 flex items-center justify-between">
        
        {/* Logo Section */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="bg-gold p-2.5 rounded-full text-midnight group-hover:scale-110 transition-transform shadow-[0_0_25px_rgba(212,175,55,0.4)]">
            <Utensils size={20} />
          </div>
          <span className="font-serif text-2xl font-black text-ivory tracking-[0.15em] uppercase">
            Noble<span className="text-gold italic">Cuisine</span>
          </span>
        </Link>

        {/* Dynamic Navigation Links */}
        <div className="hidden md:flex items-center gap-12 font-black text-[10px] uppercase tracking-[0.3em]">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link 
                key={link.name} 
                href={link.href} 
                className={`relative group transition-colors duration-300 ${
                  isActive ? 'text-gold' : 'text-ivory/50 hover:text-gold'
                }`}
              >
                {link.name}
                {/* Underline Animation */}
                <span className={`absolute -bottom-2 left-0 h-[1px] bg-gold transition-all duration-300 ${
                  isActive ? 'w-full' : 'w-0 group-hover:w-full'
                }`} />
              </Link>
            );
          })}
        </div>

        {/* Right Side Icons */}
        <div className="flex items-center gap-8 text-ivory/80">
          {/* Language Switcher */}
          <div className="hidden lg:flex items-center gap-2 text-[10px] font-black tracking-widest text-gold cursor-pointer hover:opacity-80 transition-opacity">
            <Globe size={14} /> 
            <span>EN</span>
          </div>

          {/* Cart Icon with Gold Glow */}
          <div className="relative cursor-pointer group">
            <div className="group-hover:text-gold transition-colors">
              <ShoppingBag size={20} strokeWidth={1.5} />
            </div>
            <span className="absolute -top-2 -right-2 bg-gold text-midnight text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-black shadow-[0_0_10px_rgba(212,175,55,0.5)]">
              1
            </span>
          </div>
          
          {/* Search Trigger */}
          <div className="hidden sm:block cursor-pointer hover:text-gold transition-colors">
            <Search size={20} strokeWidth={1.5} />
          </div>
        </div>
      </div>
    </nav>
  );
};