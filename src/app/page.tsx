import Hero from "@/components/sections/Hero";
import Story from "@/components/sections/Story";
import DishCarousel from "@/components/sections/DishCarousel";

export default function Home() {
  return (
    <div className="flex flex-col">
      <Hero />
      <Story />
      <DishCarousel />

      {/* Reservations CTA Section */}
      <section className="py-20 bg-gold text-black">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:row justify-between items-center gap-10">
          <div>
            <h2 className="text-4xl md:text-5xl font-serif mb-4">Reserve Your Experience</h2>
            <p className="tracking-widest uppercase text-sm opacity-70">Exclusive tables available for lunch and dinner</p>
          </div>
          <a
            href="/reserve"
            className="px-12 py-5 bg-black text-white uppercase tracking-[0.2em] font-bold text-sm hover:bg-white hover:text-black transition-all duration-500 transform hover:scale-105"
          >
            Book Now
          </a>
        </div>
      </section>
    </div>
  );
}
