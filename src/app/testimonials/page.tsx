import TestimonialsList from "@/components/TestimonialsList";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Testimonials",
  description: "Read reviews from our happy clients and their tails.",
};

export default function Testimonials() {
  return (
    <div className="min-h-screen bg-stone-50 dark:bg-stone-900 pb-20 transition-colors duration-300">
      <div className="bg-amber-100 dark:bg-stone-800/50 py-20 px-4 text-center transition-colors">
        <h1 className="text-4xl lg:text-6xl font-bold text-amber-900 dark:text-amber-50 mb-6 transition-colors">
          Happy Tails
        </h1>
        <p className="text-xl text-amber-800/70 dark:text-amber-100/70 max-w-2xl mx-auto transition-colors">
          Don&apos;t just take our word for it. Here&apos;s what our furry
          clients and their humans have to say.
        </p>
      </div>

      <TestimonialsList />
    </div>
  );
}
