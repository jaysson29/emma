"use client";

import { Star } from "lucide-react";
import Image from "next/image";

const testimonials = [
  {
    id: 1,
    name: "Sarah & Goldie",
    role: "House Sitting Client",
    image: "/images/testimonial-1.png",
    text: "Paws n Claws has been a lifesaver! I can tell Goldie is treated with so much love and patience in her own home. The photo updates are the highlight of my day!",
  },
  {
    id: 2,
    name: "Mike & Rocco",
    role: "House Sitting Client",
    image: "/images/testimonial-2.png",
    text: "Rocco is usually anxious with new people, but he warmed up to the team immediately. It's such a relief to know he's happy and comfortable at home while I'm traveling.",
  },
  {
    id: 3,
    name: "Emily & Tom",
    role: "House Sitting Clients",
    image: "/images/testimonial-3.png",
    text: "We were nervous about leaving our husky, Luna, for a week, but the house sitting service was phenomenal. Our home was spotless, and Luna was relaxed and content when we returned.",
  },
];

export default function TestimonialsList() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10">
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Mock Testimonials */}
        {testimonials.map((testimonial) => (
          <div
            key={testimonial.id}
            className="bg-white dark:bg-stone-800 p-8 rounded-2xl shadow-sm border border-stone-100 dark:border-stone-700 flex flex-col h-full transition-colors"
          >
            <div className="flex gap-1 mb-4 text-amber-400">
              {[...Array(5)].map((_, idx) => (
                <Star key={idx} fill="currentColor" size={20} />
              ))}
            </div>
            <p className="text-stone-600 dark:text-stone-300 mb-6 italic grow transition-colors">
              &quot;{testimonial.text}&quot;
            </p>
            <div className="flex items-center gap-4 mt-auto">
              <div className="relative w-14 h-14 bg-stone-200 dark:bg-stone-700 rounded-full overflow-hidden border-2 border-amber-100 dark:border-stone-600">
                <Image
                  src={testimonial.image}
                  alt={testimonial.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <h4 className="font-bold text-amber-900 dark:text-amber-50 transition-colors">{testimonial.name}</h4>
                <p className="text-sm text-stone-500 dark:text-stone-400 transition-colors">{testimonial.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Submission Form Section */}
      <div className="mt-24 max-w-3xl mx-auto bg-white dark:bg-stone-800 rounded-3xl overflow-hidden shadow-lg border border-amber-100 dark:border-stone-700 transition-colors">
        <div className="bg-amber-600 dark:bg-amber-900 px-8 py-6 transition-colors">
          <h2 className="text-2xl font-bold text-white text-center">
            Leave a Review
          </h2>
        </div>
        <div className="p-8 lg:p-12">
          <form className="space-y-6 text-black dark:text-stone-300 transition-colors">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-3 bg-transparent rounded-xl border border-stone-200 dark:border-stone-600 focus:border-amber-500 focus:dark:border-amber-400 focus:ring-2 focus:ring-amber-200 dark:focus:ring-amber-500/20 outline-none transition-all"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-2">
                  Dog&apos;s Name
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-3 bg-transparent rounded-xl border border-stone-200 dark:border-stone-600 focus:border-amber-500 focus:dark:border-amber-400 focus:ring-2 focus:ring-amber-200 dark:focus:ring-amber-500/20 outline-none transition-all"
                  placeholder="Buddy"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-2">
                Your Experience
              </label>
              <textarea
                rows={4}
                className="w-full px-4 py-3 bg-transparent rounded-xl border border-stone-200 dark:border-stone-600 focus:border-amber-500 focus:dark:border-amber-400 focus:ring-2 focus:ring-amber-200 dark:focus:ring-amber-500/20 outline-none transition-all"
                placeholder="Tell us about your experience..."
              ></textarea>
            </div>
            <button
              type="button"
              className="w-full py-4 bg-amber-900 hover:bg-amber-800 text-white font-bold rounded-xl transition-colors"
            >
              Submit Review
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
