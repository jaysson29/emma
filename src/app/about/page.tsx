import Image from "next/image";
import { Heart, Shield, Award, PawPrint } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | Paws n Claws",
  description:
    "Learn about our mission, our team, and why we are the perfect choice for your dog.",
};

export default function About() {
  return (
    <div className="bg-stone-50 dark:bg-stone-900 min-h-screen pb-20 overflow-hidden transition-colors duration-300">
      {/* Decorative Background Elements */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-20 left-10 w-64 h-64 bg-amber-200/20 rounded-full blur-3xl mix-blend-multiply animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-orange-200/20 rounded-full blur-3xl mix-blend-multiply animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-80 h-80 bg-rose-200/20 rounded-full blur-3xl mix-blend-multiply animate-blob animation-delay-4000"></div>
      </div>

      {/* Header */}
      <div className="relative z-10 bg-linear-to-b from-amber-100 to-transparent pt-20 pb-16 md:pt-28 md:pb-20 px-4 text-center">
        <div className="inline-block mb-4 px-4 py-1.5 bg-amber-200 text-amber-800 font-bold rounded-full text-sm uppercase tracking-wider transform -rotate-2">
          Pawsitively Passionate
        </div>
        <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold text-amber-900 dark:text-amber-50 mb-6 tracking-tight transition-colors">
          About Me
        </h1>
        <p className="text-xl lg:text-2xl text-amber-800/80 dark:text-amber-100/80 max-w-2xl mx-auto font-medium leading-relaxed transition-colors">
          Dedicated dog lover committed to providing the highest quality care
          for your canine companions.
        </p>
      </div>

      {/* Mission / Hello Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="order-2 md:order-1 space-y-8">
            <div className="space-y-2">
              <h2 className="text-4xl font-bold text-amber-900 flex items-center gap-3">
                Hello! <span className="text-4xl">👋</span>
              </h2>
              <div className="h-1.5 w-20 bg-amber-400 rounded-full"></div>
            </div>

            <div className="space-y-6 text-lg text-stone-600 dark:text-stone-300 leading-relaxed font-medium transition-colors">
              <p>
                My name is{" "}
                <span className="text-amber-700 font-bold">Emma</span>, and I’m
                thrilled to share my passion for pet sitting with you. Inspired
                by my parents and their successful pet care business, I turned
                my dream into reality.
              </p>
              <p>
                Here at{" "}
                <span className="font-bold text-amber-900 dark:text-amber-400">
                  Paws and Claws
                </span>
                , your furry friends will receive the love and care they deserve
                while you&apos;re away. It&apos;s not just business, it&apos;s
                family.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 pt-4">
              {[
                { icon: Award, text: "Pro & Experienced" },
                { icon: Heart, text: "First Aid Certified" },
                { icon: Shield, text: "Insured & Bonded" },
                { icon: PawPrint, text: "Dog Lover" },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white dark:bg-stone-800 p-4 rounded-2xl shadow-sm border border-amber-100 dark:border-stone-700 flex items-center gap-3 text-amber-900 dark:text-amber-100 font-bold hover:shadow-md transition-all hover:scale-105 transform duration-200"
                >
                  <div className="bg-amber-100 dark:bg-stone-700 p-2 rounded-full">
                    <item.icon className="text-amber-600 dark:text-amber-400 h-5 w-5" />
                  </div>
                  <span>{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="order-1 md:order-2 flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-amber-500 rounded-4xl rotate-6 opacity-20 scale-105"></div>
              <div className="absolute inset-0 bg-stone-800 rounded-4xl -rotate-3 opacity-10 scale-105"></div>
              <div className="relative bg-white p-3 rounded-4xl shadow-xl rotate-3 hover:rotate-0 transition-transform duration-500 ease-out w-80 sm:w-100 mx-auto">
                <div className="relative h-100 w-full overflow-hidden rounded-3xl">
                  <Image
                    src="/images/emma.jpg"
                    alt="Emma from Paws n Claws"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 350px"
                  />
                </div>
              </div>

              {/* Fun floaty element */}
              <div className="absolute -bottom-6 -right-2 md:-right-6 bg-white dark:bg-stone-800 p-4 rounded-2xl shadow-lg border border-amber-100 dark:border-stone-700 rotate-12 animate-bounce-slow">
                <span className="text-4xl">🐾</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* My Story Section */}
      <section className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-white dark:bg-stone-800 rounded-4xl p-8 md:p-16 shadow-xl border border-amber-50 dark:border-stone-700 relative overflow-hidden transition-colors">
          {/* Background decoration inside card */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-amber-50 dark:bg-stone-700/50 rounded-full translate-x-1/3 -translate-y-1/3 opacity-50"></div>

          <div className="relative z-10">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-5xl font-bold text-amber-900 dark:text-amber-50 mb-4 transition-colors">
                My Story
              </h2>
              <div className="w-24 h-1.5 bg-amber-200 mx-auto rounded-full"></div>
            </div>

            <div className="prose prose-xl text-stone-600 dark:text-stone-300 mx-auto leading-relaxed space-y-6 transition-colors">
              <p className="text-lg">
                My story is rooted in a{" "}
                <span className="highlight-text bg-amber-100 dark:bg-amber-900/40 px-1 rounded">
                  deep love for animals
                </span>{" "}
                that has been present throughout my whole life. Growing up, I
                always had pets and a fascination with all creatures—whether
                they were cute, furry, or otherwise! I honestly can&apos;t
                remember a time in my life without one.
              </p>
              <p className="text-lg">
                As an adult, I worked in retail but longed for something more
                fulfilling. After gaining years of invaluable experience working
                with my parents at their <strong>Pet Care Business</strong>, I
                realized my true calling was to follow in their footsteps.
              </p>
              <p className="text-lg">
                In March 2025, I took the plunge into entrepreneurship to launch{" "}
                <span className="font-bold text-amber-900 dark:text-amber-400">
                  Paws n Claws
                </span>
                .
              </p>
              <div className="bg-amber-50 dark:bg-stone-700/50 p-6 rounded-2xl border border-amber-100 dark:border-stone-600 my-8 italic text-amber-900/80 dark:text-amber-100/80 font-bold text-center text-lg transition-colors">
                &quot;My ultimate goal is to bring you peace of mind, knowing
                your family member and home are safe and sound.&quot;
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
