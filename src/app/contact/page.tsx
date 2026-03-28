import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function LocationPage() {
  return (
    <main className="min-h-screen bg-midnight text-ivory">
      <Navbar />
      <section className="pt-48 pb-32 px-6 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-20">
          <div className="space-y-16">
            <div className="space-y-6">
              <h1 className="text-6xl font-serif font-black italic tracking-tighter">The Sanctuary.</h1>
              <p className="text-ivory/40 uppercase font-black text-xs tracking-[0.4em]">Our Flagship Restaurant in London</p>
            </div>

            <div className="grid gap-12">
              <div className="flex items-start gap-8 group">
                <div className="w-14 h-14 rounded-full border border-gold/30 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-midnight transition-all">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-serif text-2xl font-black italic mb-2">Address</h4>
                  <p className="text-ivory/40 text-sm font-medium">17 Berkeley St, Mayfair, London W1J 8EA, United Kingdom</p>
                </div>
              </div>

              <div className="flex items-start gap-8 group">
                <div className="w-14 h-14 rounded-full border border-gold/30 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-midnight transition-all">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-serif text-2xl font-black italic mb-2">Opening Hours</h4>
                  <p className="text-ivory/40 text-sm font-medium uppercase tracking-widest">Dinner: 18:00 — 23:00 <br /> Late Lounge: 23:00 — 02:00</p>
                </div>
              </div>
            </div>
          </div>

          {/* Map Placeholder / Aesthetic Visual */}
          <div className="relative h-[600px] rounded-[4rem] overflow-hidden border border-gold/20 grayscale">
             <iframe 
               src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2483.1114227788484!2d-0.14446402337777!3d51.51111627181315!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487604d502268421%3A0x6a7d6cc13115f1d!2sMayfair%2C%20London%2C%20UK!5e0!3m2!1sen!2sid!4v1710500000000!5m2!1sen!2sid" 
               className="w-full h-full opacity-40 hover:opacity-100 transition-opacity duration-1000 border-none" 
               loading="lazy"
             />
             <div className="absolute inset-0 pointer-events-none border-[20px] border-midnight/50 rounded-[4rem]" />
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}