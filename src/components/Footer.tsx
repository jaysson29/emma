import Link from "next/link";
import {
  Facebook,
  Instagram,
  Mail,
  Phone,
  MapPin,
  PawPrint,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-amber-900 text-amber-50 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <PawPrint className="h-6 w-6 text-amber-400" />
              <span className="font-bold text-xl tracking-tight">
                Paws n Claws
              </span>
            </div>
            <p className="text-amber-200/80 text-sm max-w-xs">
              Professional, loving care for your furry best friends when you
              can&apos;t be there.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4 text-amber-100">Quick Links</h3>
            <ul className="space-y-2 text-sm text-amber-200/80">
              <li>
                <Link
                  href="/about"
                  className="hover:text-white transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/gallery"
                  className="hover:text-white transition-colors"
                >
                  Gallery
                </Link>
              </li>
              <li>
                <Link
                  href="/testimonials"
                  className="hover:text-white transition-colors"
                >
                  Testimonials
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="hover:text-white transition-colors"
                >
                  Terms & Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Service Areas (Placeholder) */}
          <div>
            <h3 className="font-semibold mb-4 text-amber-100">Service Areas</h3>
            <ul className="space-y-2 text-sm text-amber-200/80">
              <li>Halesowen</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4 text-amber-100">Contact Us</h3>
            <ul className="space-y-3 text-sm text-amber-200/80">
              <li className="flex items-center gap-2">
                <Phone size={16} className="text-amber-400" />
                <span>07831 790898</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} className="text-amber-400" />
                <span>pawsnclawsps@yahoo.com</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin size={16} className="text-amber-400" />
                <span>7 The drive, Halesowen, West Midland, B63 4NT</span>
              </li>
            </ul>
            <div className="flex gap-4 mt-6">
              <a
                href="#"
                className="p-2 bg-amber-800 rounded-full hover:bg-amber-700 transition-colors"
              >
                <Facebook size={18} />
              </a>
              <a
                href="#"
                className="p-2 bg-amber-800 rounded-full hover:bg-amber-700 transition-colors"
              >
                <Instagram size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-amber-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-amber-300/60">
          <p>© {new Date().getFullYear()} Paws n Claws. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/terms" className="hover:text-amber-200">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-amber-200">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
