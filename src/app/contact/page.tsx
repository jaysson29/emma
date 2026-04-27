import { Mail, Phone, MapPin, Send } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Book your pet sitting service or get in touch with us.",
};

export default function Contact() {
  return (
    <div className="min-h-screen bg-stone-50 dark:bg-stone-900 dark:text-stone-100 pb-20 transition-colors duration-300">
      {/* Hero */}
      <div className="bg-amber-100 dark:bg-stone-800/50 py-20 px-4 text-center transition-colors">
        <h1 className="text-4xl lg:text-6xl font-bold text-amber-900 dark:text-amber-50 mb-6 transition-colors">
          Get in Touch
        </h1>
        <p className="text-xl text-amber-800/70 dark:text-amber-100/70 max-w-2xl mx-auto transition-colors">
          Ready to book your peace of mind? Fill out the form below or reach out
          directly. We can&apos;t wait to meet your furry family!
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
        <div className="bg-white dark:bg-stone-800 rounded-3xl shadow-xl overflow-hidden border border-amber-100 dark:border-stone-700 transition-colors">
          <div className="grid lg:grid-cols-2">
            {/* Contact Info Sidebar */}
            <div className="bg-amber-600 dark:bg-amber-900 p-10 lg:p-14 text-white flex flex-col justify-between transition-colors">
              <div>
                <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
                <p className="text-amber-100 mb-10 leading-relaxed">
                  Have a quick question? Prefer to chat? Here&apos;s where you
                  can find us. We usually respond within 24 hours.
                </p>

                <ul className="space-y-6">
                  <li className="flex items-start gap-4">
                    <div className="bg-white/10 p-3 rounded-lg">
                      <Phone className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="font-bold text-lg">Phone</p>
                      <p className="text-amber-100">07831 790898</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="bg-white/10 p-3 rounded-lg">
                      <Mail className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="font-bold text-lg">Email</p>
                      <p className="text-amber-100">pawsnclawsps@yahoo.com</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="bg-white/10 p-3 rounded-lg">
                      <MapPin className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="font-bold text-lg">Location</p>
                      <p className="text-amber-100">
                        7 The drive, Halesowen, West Midland, B63 4NT
                      </p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="mt-12 pt-12 border-t border-white/20">
                <h4 className="font-bold mb-4">Service Areas</h4>
                <p className="text-amber-100">
                  Proudly serving Halesowen and surrounding neighborhoods.
                </p>
              </div>
            </div>

            {/* Booking Form */}
            <div className="p-10 lg:p-14 bg-white dark:bg-stone-800 transition-colors">
              <h3 className="text-2xl font-bold text-amber-900 dark:text-amber-50 mb-2 transition-colors">
                Send us a Message
              </h3>
              <div className="mb-6 p-4 bg-amber-50 dark:bg-stone-700/50 rounded-xl border border-amber-200 dark:border-stone-600 transition-colors">
                <p className="text-amber-900 dark:text-amber-100 font-medium">
                  <strong>Please note:</strong> Standalone dog walking is not
                  currently offered.
                </p>
              </div>
              <form className="space-y-6 text-stone-700 dark:text-stone-300">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Your Name
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 rounded-xl border bg-transparent border-stone-200 dark:border-stone-600 focus:border-amber-500 focus:dark:border-amber-400 focus:ring-2 focus:ring-amber-200 dark:focus:ring-amber-500/20 outline-none transition-all placeholder:text-stone-400"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Pet&apos;s Name(s)
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 rounded-xl border bg-transparent border-stone-200 dark:border-stone-600 focus:border-amber-500 focus:dark:border-amber-400 focus:ring-2 focus:ring-amber-200 dark:focus:ring-amber-500/20 outline-none transition-all placeholder:text-stone-400"
                      placeholder="Buddy & Luna"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      className="w-full px-4 py-3 rounded-xl border bg-transparent border-stone-200 dark:border-stone-600 focus:border-amber-500 focus:dark:border-amber-400 focus:ring-2 focus:ring-amber-200 dark:focus:ring-amber-500/20 outline-none transition-all placeholder:text-stone-400"
                      placeholder="john@example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      className="w-full px-4 py-3 rounded-xl border bg-transparent border-stone-200 dark:border-stone-600 focus:border-amber-500 focus:dark:border-amber-400 focus:ring-2 focus:ring-amber-200 dark:focus:ring-amber-500/20 outline-none transition-all placeholder:text-stone-400"
                      placeholder="(555) 123-4567"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Service Interested In
                  </label>
                  <select className="w-full px-4 py-3 rounded-xl border bg-transparent border-stone-200 dark:border-stone-600 focus:border-amber-500 focus:dark:border-amber-400 focus:ring-2 focus:ring-amber-200 dark:focus:ring-amber-500/20 outline-none transition-all">
                    <option className="bg-white dark:bg-stone-800">
                      House Sitting
                    </option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Message / Dates
                  </label>
                  <textarea
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl border bg-transparent border-stone-200 dark:border-stone-600 focus:border-amber-500 focus:dark:border-amber-400 focus:ring-2 focus:ring-amber-200 dark:focus:ring-amber-500/20 outline-none transition-all placeholder:text-stone-400"
                    placeholder="Tell us about your needs..."
                  ></textarea>
                </div>

                <button
                  type="button"
                  className="w-full py-4 bg-amber-900 hover:bg-amber-800 text-white font-bold rounded-xl transition-colors flex items-center justify-center gap-2"
                >
                  <Send size={18} /> Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
