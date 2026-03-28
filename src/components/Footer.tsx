import { Utensils, MapPin, Mail, Phone } from 'lucide-react';
import { FaInstagram, FaFacebook, FaTwitter } from "react-icons/fa";
import Link from 'next/link';

export const Footer = () => (
  <footer className="bg-midnight text-ivory/60 pt-24 pb-12 px-6 lg:px-12 rounded-t-[5rem] border-t border-gold/10">
    <div className="max-w-7xl mx-auto">
      
      {/* --- TOP SECTION --- */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 pb-20 border-b border-gold/10">
        
        {/* Brand Info */}
        <div className="space-y-8">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="bg-gold p-2.5 rounded-full text-midnight shadow-[0_0_15px_rgba(212,175,55,0.3)]">
              <Utensils size={20} />
            </div>
            <span className="font-serif text-2xl font-black text-ivory tracking-widest uppercase">
              Noble<span className="text-gold">Cuisine</span>
            </span>
          </Link>
          <p className="text-ivory/40 font-medium text-sm leading-relaxed italic">
            "Seni kuliner dalam balutan kemewahan yang tak lekang oleh waktu."
          </p>
        </div>

        {/* Navigation */}
        <div className="space-y-8">
          <h4 className="text-gold font-black uppercase text-[10px] tracking-[0.3em]">Discovery</h4>
          <ul className="space-y-4 text-[11px] font-bold uppercase tracking-widest">
            <li><Link href="/menu" className="hover:text-gold transition-colors">The Menu</Link></li>
            <li><Link href="/about" className="hover:text-gold transition-colors">Heritage</Link></li>
            <li><Link href="/reservasi" className="hover:text-gold transition-colors">Reservations</Link></li>
            <li><Link href="/blog" className="hover:text-gold transition-colors">Culinary Blog</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div className="space-y-8">
          <h4 className="text-gold font-black uppercase text-[10px] tracking-[0.3em]">Concierge</h4>
          <ul className="space-y-5 text-[11px] font-bold uppercase tracking-widest">
            <li className="flex items-center gap-3"><MapPin size={14} className="text-gold" /> Mayfair, London</li>
            <li className="flex items-center gap-3"><Mail size={14} className="text-gold" /> concierge@noblecuisine.com</li>
            <li className="flex items-center gap-3"><Phone size={14} className="text-gold" /> +44 20 7946 0958</li>
          </ul>
        </div>

        {/* Newsletter: Elevated Box */}
        <div className="bg-white/5 p-10 rounded-[2.5rem] border border-gold/10">
          <h4 className="font-serif text-lg font-black text-ivory mb-4 italic">Privilege Club</h4>
          <p className="text-ivory/30 text-[10px] font-bold uppercase tracking-widest mb-8 leading-loose">
            Dapatkan undangan eksklusif ke acara Chef's Table kami.
          </p>
          <div className="relative group">
            <input 
              type="email" 
              placeholder="YOUR EMAIL" 
              className="bg-transparent border-b border-gold/30 w-full pb-3 text-[10px] font-black tracking-widest outline-none focus:border-gold transition-colors placeholder:text-ivory/20" 
            />
            <button className="absolute right-0 bottom-3 text-gold hover:text-ivory transition-colors">
              <Mail size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* --- BOTTOM SECTION --- */}
      <div className="pt-12 flex flex-col lg:flex-row justify-between items-center gap-8">
        <p className="text-ivory/20 font-black text-[9px] uppercase tracking-[0.5em]">
          © 2026 NOBLE CUISINE LUXURY GROUP.
        </p>

        <div className="flex gap-10 text-ivory/30">
          <FaInstagram size={18} className="hover:text-gold cursor-pointer transition-all hover:-translate-y-1" />
          <FaFacebook size={18} className="hover:text-gold cursor-pointer transition-all hover:-translate-y-1" />
          <FaTwitter size={18} className="hover:text-gold cursor-pointer transition-all hover:-translate-y-1" />
        </div>
      </div>
    </div>
  </footer>
);