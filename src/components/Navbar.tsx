"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

const links = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/#services" }, // Anchor link for now, or could be a page
  { name: "Testimonials", href: "/testimonials" },
  { name: "Gallery", href: "/gallery" },
  { name: "Terms & Conditions", href: "/terms" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    setIsOpen(false);
    if (pathname === "/") {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  return (
    <nav className="bg-amber-100! dark:bg-stone-900! border-b border-amber-100/50 dark:border-stone-800 sticky top-0 z-50 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link
              href="/"
              className="flex items-center gap-2 group z-50 relative"
              onClick={handleLogoClick}
            >
              <div className="relative h-14 w-14 transition-transform group-hover:scale-110">
                <Image
                  src="/images/logonew.png"
                  alt="Paws n Claws Logo"
                  fill
                  className="object-contain"
                />
              </div>
              <span className="font-bold text-xl text-amber-900 dark:text-amber-50 tracking-tight transition-colors">
                Paws n Claws
              </span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-4">
            {links.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-amber-900/80 dark:text-amber-100/80 hover:text-amber-700 dark:hover:text-amber-400 text-lg tracking-wide font-medium transition-colors"
              >
                {link.name}
              </Link>
            ))}
            <ThemeToggle />
            <Link
              href="/contact"
              className="bg-amber-600 text-white px-4 py-2 rounded-full w-30 text-center font-medium hover:bg-amber-700 transition-colors shadow-sm hover:shadow-md uppercase"
            >
              Book Now
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center lg:hidden z-50 relative">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-amber-900 dark:text-amber-50 hover:text-amber-700 dark:hover:text-amber-300 p-2 transition-colors"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="lg:hidden fixed inset-0 bg-white! dark:bg-stone-900! z-40 flex flex-col items-center justify-center space-y-8 animate-in fade-in duration-200 transition-colors">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-3xl font-bold text-amber-900 dark:text-amber-50 hover:text-amber-600 dark:hover:text-amber-300 transition-colors uppercase"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <ThemeToggle />
          <Link
            href="/contact"
            className="mt-8 bg-amber-600 text-white text-2xl uppercase rounded-full px-8 py-4 font-bold hover:bg-amber-700 transition-all shadow-lg"
            onClick={() => setIsOpen(false)}
          >
            Book Now
          </Link>
        </div>
      )}
    </nav>
  );
}
