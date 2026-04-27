import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Dog,
  Home as HomeIcon,
  ShieldCheck,
  Heart,
} from "lucide-react";
import HeroCarousel from "@/components/HeroCarousel";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      {/* Hero Section */}
      <section className="relative h-dvh flex items-center overflow-hidden">
        <HeroCarousel />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full text-center">
          <div className="flex flex-col items-center">
            {/* Logo & Title */}
            <div className="flex flex-col items-center mb-4 md:mb-8">
              <div className="relative w-32 h-32 md:w-56 md:h-56 lg:w-72 lg:h-72 mb-4 md:mb-8 animate-fade-in bg-white/90 backdrop-blur-md rounded-full p-4 md:p-6 shadow-2xl ring-4 ring-white/50">
                <Image
                  src="/images/logonew.png"
                  fill
                  alt="Paws n Claws Logo"
                  className="object-contain drop-shadow-lg p-2 md:p-4"
                />
              </div>
              <h1 className="text-5xl sm:text-7xl lg:text-8xl xl:text-9xl font-bold font-display text-white tracking-tighter leading-none mb-2 md:mb-6 drop-shadow-2xl whitespace-nowrap">
                Paws n Claws
              </h1>
              <p className="text-lg sm:text-2xl lg:text-3xl xl:text-4xl text-amber-100 font-bold drop-shadow-lg max-w-lg leading-relaxed">
                Pet and home sitting services
              </p>
            </div>

            {/* Paragraph & Buttons */}
            <div className="bg-black/20 backdrop-blur-sm p-6 md:p-8 lg:p-12 rounded-3xl border border-white/10 max-w-3xl mx-auto">
              <p className="text-base sm:text-xl lg:text-2xl text-white mb-6 md:mb-10 leading-relaxed font-medium drop-shadow-md">
                Planning your next getaway? ✈️ Don&apos;t let &quot;pet-parent guilt&quot; pack
                its bags too! At Paws N Claws, we treat your furry family like
                our own and keep your home safe while you&apos;re out exploring.
                Relax, enjoy, and leave the cuddles to us. 🐾🏠
              </p>
              <div className="flex flex-col sm:flex-row gap-3 md:gap-5 justify-center">
                <Link
                  href="/contact"
                  className="inline-flex justify-center items-center px-6 py-3 md:px-8 md:py-4 text-base md:text-lg font-bold rounded-full text-amber-900 bg-amber-400 hover:bg-amber-300 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                  Book a Sitter
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
                <Link
                  href="/about"
                  className="inline-flex justify-center items-center px-6 py-3 md:px-8 md:py-4 text-base md:text-lg font-bold rounded-full text-white bg-white/10 hover:bg-white/20 backdrop-blur-sm border-2 border-white/30 transition-all shadow-sm hover:shadow-md"
                >
                  Learn More
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services/Features */}
      <section className="py-24 bg-white dark:bg-stone-900 transition-colors duration-300" id="services">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-amber-900 dark:text-amber-50 mb-4 transition-colors">
              House Sitting Services
            </h2>
            <p className="text-lg text-amber-800/60 dark:text-amber-100/60 max-w-2xl mx-auto transition-colors">
              Premium, constant-care for your pets. We ensure they stay
              safe, happy, and loved in their own home while you&apos;re away.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            <div className="bg-amber-50 dark:bg-stone-800 rounded-3xl p-8 hover:shadow-xl transition-all border border-amber-100 dark:border-stone-700">
              <div className="w-14 h-14 bg-amber-200/50 dark:bg-stone-700 rounded-2xl flex items-center justify-center mb-6 text-amber-700 dark:text-amber-400">
                <Dog size={32} />
              </div>
              <h3 className="text-2xl font-bold text-amber-900 dark:text-amber-50 mb-3">
                Tailored Exercise
              </h3>
              <p className="text-amber-900/70 dark:text-stone-300 leading-relaxed">
                Minimum two 30-minute walks per day, adapted to your dog&apos;s age, health, and energy level.
              </p>
            </div>

            <div className="bg-amber-50 dark:bg-stone-800 rounded-3xl p-8 hover:shadow-xl transition-all border border-amber-100 dark:border-stone-700">
              <div className="w-14 h-14 bg-amber-200/50 dark:bg-stone-700 rounded-2xl flex items-center justify-center mb-6 text-amber-700 dark:text-amber-400">
                <HomeIcon size={32} />
              </div>
              <h3 className="text-2xl font-bold text-amber-900 dark:text-amber-50 mb-3">
                24/7 On-Site Presence
              </h3>
              <p className="text-amber-900/70 dark:text-stone-300 leading-relaxed">
                Full-time companionship—pets are never left unattended during the sit, ensuring a constant peace of mind.
              </p>
            </div>

            <div className="bg-amber-50 dark:bg-stone-800 rounded-3xl p-8 hover:shadow-xl transition-all border border-amber-100 dark:border-stone-700">
              <div className="w-14 h-14 bg-amber-200/50 dark:bg-stone-700 rounded-2xl flex items-center justify-center mb-6 text-amber-700 dark:text-amber-400">
                <Heart size={32} />
              </div>
              <h3 className="text-2xl font-bold text-amber-900 dark:text-amber-50 mb-3">
                Specialized Behavior Support
              </h3>
              <p className="text-amber-900/70 dark:text-stone-300 leading-relaxed">
                Extensive experience managing high anxiety, separation distress, and attachment issues, ensuring a calm and consistent environment.
              </p>
            </div>

            <div className="bg-amber-50 dark:bg-stone-800 rounded-3xl p-8 hover:shadow-xl transition-all border border-amber-100 dark:border-stone-700">
              <div className="w-14 h-14 bg-amber-200/50 dark:bg-stone-700 rounded-2xl flex items-center justify-center mb-6 text-amber-700 dark:text-amber-400">
                <ShieldCheck size={32} />
              </div>
              <h3 className="text-2xl font-bold text-amber-900 dark:text-amber-50 mb-3">
                Inclusive Care & Safety
              </h3>
              <p className="text-amber-900/70 dark:text-stone-300 leading-relaxed">
                All breeds and sizes are welcome. A mandatory meet-and-greet is required before any booking is confirmed.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-amber-900 dark:bg-black border-t dark:border-stone-800 text-amber-50 text-center px-4 transition-colors">
        <div className="max-w-4xl mx-auto">
          <Dog className="w-16 h-16 mx-auto mb-6 text-amber-400" />
          <h2 className="text-3xl lg:text-5xl font-bold mb-6">
            Ready to give your dog the best care?
          </h2>
          <p className="text-xl text-amber-200/80 mb-10 max-w-2xl mx-auto">
            Book a meet-and-greet today. It&apos;s free, and gives us a chance to
            make sure we&apos;re the perfect fit for your furry friend.
          </p>
          <Link
            href="/contact"
            className="inline-block px-10 py-5 bg-amber-500 hover:bg-amber-400 text-amber-950 text-xl font-bold rounded-full transition-colors shadow-lg"
          >
            Schedule a Meet & Greet
          </Link>
        </div>
      </section>
    </div>
  );
}
