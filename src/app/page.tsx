import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { ArrowRight, Star, Clock, Award, Play } from 'lucide-react';
import Image from 'next/image';

export default function LuxuryFoodLanding() {
  return (
    <main className="min-h-screen bg-midnight text-ivory selection:bg-gold/30">
      <Navbar />

      {/* --- HERO SECTION: CINEMATIC EXPERIENCE --- */}
      <section className="relative pt-44 pb-20 px-6 lg:px-12 overflow-hidden">
        {/* Abstract Gold Glow */}
        <div className="absolute -top-40 -right-40 w-[700px] h-[700px] bg-gold/5 rounded-full blur-[120px] -z-10" />

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-10 animate-fade-up">
            <div className="inline-flex items-center gap-3 border border-gold/30 bg-gold/5 px-5 py-2 rounded-full shadow-sm">
              <Award className="text-gold" size={18} />
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-gold-light">Michelin Standard 2026</span>
            </div>

            <h1 className="text-7xl lg:text-[100px] font-serif font-black leading-[0.9] tracking-tighter">
              Simfoni <br /> <span className="text-gold italic">Rasa</span> Abadi.
            </h1>

            <p className="text-xl text-ivory/40 font-medium leading-relaxed max-w-lg border-l-2 border-gold/20 pl-6 italic">
              Menyajikan mahakarya kuliner yang dikurasi dengan presisi tinggi untuk memanjakan indra perasa Anda.
            </p>

            <div className="flex flex-wrap gap-6 pt-4">
              <button className="bg-gold text-midnight px-12 py-6 rounded-full font-black text-lg hover:bg-ivory transition-all shadow-[0_20px_50px_rgba(212,175,55,0.2)] active:scale-95 flex items-center gap-4">
                Reservasi Meja <ArrowRight />
              </button>
              
              <div className="flex items-center gap-4 border-l-2 border-white/10 pl-6">
                <button className="flex items-center gap-3 group">
                  <div className="w-12 h-12 rounded-full border border-gold/50 flex items-center justify-center group-hover:bg-gold group-hover:text-midnight transition-all">
                    <Play size={16} fill="currentColor" />
                  </div>
                  <span className="text-xs font-black uppercase tracking-widest text-ivory/60">Watch Story</span>
                </button>
              </div>
            </div>
          </div>

          {/* Featured Image with Luxury Frame */}
          <div className="relative flex justify-center items-center">
            {/* Rotating Decorative Ring */}
            <div className="absolute w-[120%] h-[120%] border border-gold/10 rounded-full animate-slow-spin" />
            
            <div className="relative z-10 w-full aspect-square animate-float">
              <div className="relative w-full h-full rounded-full overflow-hidden border-[1px] border-gold/30 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.8)]">
                <Image 
                  src="/assets/image/p1.jpg" 
                  alt="Signature Dish"
                  fill
                  className="object-cover scale-110"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-midnight/60 to-transparent" />
              </div>
              
              {/* Premium Badge */}
              <div className="absolute -bottom-6 -left-10 bg-slate-dark/90 backdrop-blur-xl p-6 rounded-[2rem] border border-gold/20 shadow-2xl flex items-center gap-4 animate-bounce">
                <div className="w-14 h-14 bg-gold/10 rounded-2xl flex items-center justify-center text-gold">
                  <Star size={28} fill="currentColor" />
                </div>
                <div>
                  <p className="font-serif text-gold text-xl font-black italic">Bintang 5</p>
                  <p className="text-[8px] font-black uppercase tracking-[0.2em] text-ivory/40">Ulasan Google</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- SIGNATURE MENU GRID --- */}
      <section className="py-32 px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="space-y-4">
            <h2 className="text-gold font-black uppercase tracking-[0.5em] text-[10px]">Chef's Special</h2>
            <h3 className="text-5xl lg:text-7xl font-serif font-black italic tracking-tighter">Menu Utama.</h3>
          </div>
          <div className="flex gap-3">
            {['All', 'Steaks', 'Caviar', 'Dessert'].map((tab) => (
              <button key={tab} className="px-8 py-3 rounded-full border border-gold/20 font-black text-[10px] uppercase tracking-widest hover:bg-gold hover:text-midnight transition-all">
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-16">
          {[
            { title: "Truffle Risotto", price: "285k", img: "/assets/image/p5.jpg", tag: "Signature" },
            { title: "Wagyu A5 Ribeye", price: "1.2jt", img: "/assets/image/p3.jpg", tag: "Premium" },
            { title: "Atlantic Lobster", price: "850k", img: "/assets/image/p1.jpg", tag: "Fresh" },
          ].map((food, i) => (
            <div key={i} className="group space-y-8 text-center">
              <div className="relative aspect-[3/4] overflow-hidden rounded-[4rem] border border-gold/10 transition-all duration-700 grayscale hover:grayscale-0">
                <Image src={food.img} alt={food.title} fill className="object-cover group-hover:scale-110 transition-transform duration-1000" />
                <div className="absolute inset-0 bg-gradient-to-t from-midnight via-transparent to-transparent opacity-60" />
                <span className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-gold/90 text-midnight font-black text-[10px] px-6 py-2 rounded-full uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all">
                  Pesan Sekarang
                </span>
              </div>
              <div className="space-y-2">
                <h4 className="text-3xl font-serif font-black italic group-hover:text-gold transition-colors">{food.title}</h4>
                <div className="flex justify-center items-center gap-4">
                  <div className="h-[1px] w-8 bg-gold/30" />
                  <span className="text-gold font-serif text-lg italic">{food.price}</span>
                  <div className="h-[1px] w-8 bg-gold/30" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- CTA SECTION: THE NOBLE TABLE --- */}
      <section className="px-6 pb-32">
        <div className="max-w-7xl mx-auto bg-slate-dark border border-gold/20 rounded-[4rem] p-16 lg:p-24 text-center text-ivory relative overflow-hidden shadow-2xl">
          {/* Subtle Texture Overlay */}
          <div className="absolute inset-0 opacity-5 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
          
          <div className="relative z-10 space-y-12">
            <h2 className="text-6xl lg:text-[90px] font-serif font-black leading-none tracking-tighter italic">
              Rasakan Kemewahan <br /> <span className="text-gold">Meja Kami.</span>
            </h2>
            <p className="max-w-xl mx-auto text-ivory/40 font-bold uppercase tracking-[0.3em] text-xs">
              Bergabunglah dengan keanggotaan eksklusif untuk akses prioritas.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-6 pt-6">
              <button className="bg-gold text-midnight px-16 py-6 rounded-full font-black text-xl hover:bg-ivory transition-all shadow-2xl">
                Join Member
              </button>
              <button className="border border-gold text-gold px-16 py-6 rounded-full font-black text-xl hover:bg-gold hover:text-midnight transition-all">
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}