import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import Image from 'next/image';

export default function HeritagePage() {
  return (
    <main className="min-h-screen bg-midnight text-ivory">
      <Navbar />
      <section className="pt-48 pb-32 px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <div className="relative aspect-[4/5] rounded-[4rem] overflow-hidden border border-gold/20 shadow-2xl">
            <Image src="/assets/image/p1.jpg" alt="Our History" fill className="object-cover opacity-60" />
            <div className="absolute inset-0 bg-gradient-to-t from-midnight/80 to-transparent" />
          </div>
          
          <div className="space-y-10">
            <h1 className="text-7xl lg:text-[100px] font-serif font-black leading-none tracking-tighter italic">
              Legacy <br /> <span className="text-gold underline decoration-1 underline-offset-8 uppercase">Since 1924.</span>
            </h1>
            <p className="text-lg text-ivory/40 leading-relaxed font-medium italic">
              "Noble Cuisine bukan sekadar restoran. Ia adalah perjalanan waktu, sebuah simfoni rasa yang diwariskan dari kakek kami, yang percaya bahwa setiap bumbu memiliki jiwa."
            </p>
            <div className="grid grid-cols-2 gap-10 pt-8">
               <div>
                  <h4 className="text-gold font-black text-4xl italic">100+</h4>
                  <p className="text-[10px] font-black uppercase tracking-widest text-ivory/20 mt-2">Years of Tradition</p>
               </div>
               <div>
                  <h4 className="text-gold font-black text-4xl italic">3</h4>
                  <p className="text-[10px] font-black uppercase tracking-widest text-ivory/20 mt-2">Michelin Stars</p>
               </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}