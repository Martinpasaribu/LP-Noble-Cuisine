import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import Image from 'next/image';

export default function MenuPage() {
  const categories = [
    {
      name: "Les Entrées",
      items: [
        { name: "Caviar de Beluga", desc: "Served with traditional blinis & gold leaf", price: "$120" },
        { name: "Escargot de Bourgogne", desc: "Garlic butter, parsley, and almond crust", price: "$45" }
      ]
    },
    {
      name: "Plats Principaux",
      items: [
        { name: "Wagyu A5 Striploin", desc: "Truffle mash, seasonal baby carrots", price: "$185" },
        { name: "Blue Lobster", desc: "Poached in vanilla butter, sea asparagus", price: "$140" }
      ]
    }
  ];

  return (
    <main className="min-h-screen bg-midnight text-ivory">
      <Navbar />
      <section className="pt-48 pb-32 px-6 max-w-4xl mx-auto">
        <div className="text-center mb-32 space-y-6">
          <h1 className="text-6xl lg:text-8xl font-serif font-black italic tracking-tighter">La Carte.</h1>
          <div className="w-24 h-[1px] bg-gold mx-auto" />
          <p className="text-[10px] font-black uppercase tracking-[0.5em] text-gold/60">The Art of Fine Dining</p>
        </div>

        <div className="space-y-24">
          {categories.map((cat, i) => (
            <div key={i} className="space-y-12">
              <h2 className="text-gold font-black uppercase tracking-[0.3em] text-xs text-center border-b border-gold/10 pb-6">{cat.name}</h2>
              <div className="grid gap-12">
                {cat.items.map((item, idx) => (
                  <div key={idx} className="group flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/5 pb-8 hover:border-gold/30 transition-colors">
                    <div className="space-y-2">
                      <h3 className="text-2xl font-serif font-black group-hover:text-gold transition-colors italic">{item.name}</h3>
                      <p className="text-ivory/30 text-xs font-medium uppercase tracking-widest">{item.desc}</p>
                    </div>
                    <span className="font-serif text-xl text-gold italic">{item.price}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
      <Footer />
    </main>
  );
}