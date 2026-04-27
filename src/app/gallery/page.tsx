import GalleryGrid from "@/components/GalleryGrid";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "See photos of our happy dogs and comfortable home environments.",
};

export default function Gallery() {
  return (
    <div className="min-h-screen bg-white dark:bg-stone-900 pb-20 transition-colors duration-300">
      <div className="bg-amber-100 dark:bg-stone-800/50 py-20 px-4 text-center transition-colors">
        <h1 className="text-4xl lg:text-6xl font-bold text-amber-900 dark:text-amber-50 mb-6 transition-colors">
          Our Gallery
        </h1>
        <p className="text-xl text-amber-800/70 dark:text-amber-100/70 max-w-2xl mx-auto transition-colors">
          A glimpse into the happy lives of the dogs we care for and the
          comfortable homes we visit.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <GalleryGrid />
      </div>
    </div>
  );
}
