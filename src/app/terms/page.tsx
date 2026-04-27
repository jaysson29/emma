import { Metadata } from "next";
import {
  CreditCard,
  Shield,
  Dog,
  Stethoscope,
  AlertTriangle,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Read our policies on bookings, cancellations, and liability.",
};

export default function Terms() {
  return (
    <div className="min-h-screen bg-stone-50 dark:bg-stone-900 pb-20 transition-colors duration-300">
      <div className="bg-amber-900 dark:bg-black dark:border-b dark:border-stone-800 text-amber-50 py-16 px-4 transition-colors">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl font-bold mb-4">Terms & Conditions</h1>
          <p className="text-amber-200/80">
            Please read our service policies carefully
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10">
        <div className="space-y-8">
          {/* Booking & Payments */}
          <section className="bg-white dark:bg-stone-800 rounded-2xl shadow-sm border border-stone-200 dark:border-stone-700 p-8 transition-colors">
            <h2 className="text-2xl font-bold text-amber-900 dark:text-amber-50 mb-6 flex items-center gap-3 transition-colors">
              <div className="w-10 h-10 bg-amber-100 dark:bg-stone-700 rounded-lg flex items-center justify-center text-amber-600 dark:text-amber-400">
                <CreditCard size={20} />
              </div>
              Booking & Payments
            </h2>
            <ul className="space-y-3 text-stone-600 dark:text-stone-300 list-disc pl-5 marker:text-amber-400 transition-colors">
              <li>
                Charges for sitting are done on a per day basis and overstays
                are charged at the same rate.
              </li>
              <li>
                Bookings are secured by a 50% deposit, with the remaining
                balance to be paid before the sitting. Refunds are at the
                discretion of Paws n Claws.
              </li>
            </ul>
          </section>

          {/* Privacy & Data */}
          <section className="bg-white dark:bg-stone-800 rounded-2xl shadow-sm border border-stone-200 dark:border-stone-700 p-8 transition-colors">
            <h2 className="text-2xl font-bold text-amber-900 dark:text-amber-50 mb-6 flex items-center gap-3 transition-colors">
              <div className="w-10 h-10 bg-amber-100 dark:bg-stone-700 rounded-lg flex items-center justify-center text-amber-600 dark:text-amber-400">
                <Shield size={20} />
              </div>
              Privacy & Data
            </h2>
            <ul className="space-y-3 text-stone-600 dark:text-stone-300 list-disc pl-5 marker:text-amber-400 transition-colors">
              <li>
                Any information gathered during the time of stay will not be
                passed on to any third parties without the express permission of
                the owners with the exception of an animal welfare issue.
              </li>
              <li>
                Information stored will be secured in either paper or digital
                form in compliance with the GDPR regulations.
              </li>
            </ul>
          </section>

          {/* Owner Responsibilities */}
          <section className="bg-white dark:bg-stone-800 rounded-2xl shadow-sm border border-stone-200 dark:border-stone-700 p-8 transition-colors">
            <h2 className="text-2xl font-bold text-amber-900 dark:text-amber-50 mb-6 flex items-center gap-3 transition-colors">
              <div className="w-10 h-10 bg-amber-100 dark:bg-stone-700 rounded-lg flex items-center justify-center text-amber-600 dark:text-amber-400">
                <Dog size={20} />
              </div>
              Owner Responsibilities
            </h2>
            <ul className="space-y-3 text-stone-600 dark:text-stone-300 list-disc pl-5 marker:text-amber-400 transition-colors">
              <li>
                The owner grants permission for the sitter to use amenities such
                as the Wifi, kitchen, bathroom and living/sleeping area during
                stay as part of the sitting agreement.
              </li>
              <li>
                The owner will provide their pets with sufficient food and
                medication to cover the agreed length of stay plus 2 days
                minimum in case of emergency overstay.
              </li>
              <li>
                The owner must supply leads, harness, and collars as needed by
                the pet for the use of the sitter.
              </li>
            </ul>
          </section>

          {/* Emergency & Veterinary Care */}
          <section className="bg-white dark:bg-stone-800 rounded-2xl shadow-sm border border-stone-200 dark:border-stone-700 p-8 transition-colors">
            <h2 className="text-2xl font-bold text-amber-900 dark:text-amber-50 mb-6 flex items-center gap-3 transition-colors">
              <div className="w-10 h-10 bg-amber-100 dark:bg-stone-700 rounded-lg flex items-center justify-center text-amber-600 dark:text-amber-400">
                <Stethoscope size={20} />
              </div>
              Emergency & Veterinary Care
            </h2>
            <ul className="space-y-3 text-stone-600 dark:text-stone-300 list-disc pl-5 marker:text-amber-400 transition-colors">
              <li>
                In the event that your listed veterinarian is unavailable, or
                that by traveling to them will cause your pet further pain or
                suffering you consent to the use of another veterinarian in an
                emergency situation.
              </li>
              <li>
                If you the owner is unable to be contacted you give consent for
                your emergency contact to act on your behalf without further
                contact to you.
              </li>
              <li>
                We will try to contact you the owner, or failing that your
                emergency contact, for authorization prior to any treatment, but
                reserve the right to institute veterinary treatment if no
                contact can be made or your animal is in distress or discomfort.
              </li>
              <li>
                Any and all veterinary costs or treatments will be the sole
                responsibility of you the owner and you agree to reimburse Paws
                n Claws pet sitting services the full amount.
              </li>
              <li>
                Any emergency repairs needed during the stay will remain the
                responsibility of the householder unless caused by our neglect
                or negligence.
              </li>
              <li>
                Should we become unable to provide sitting services due to
                unforeseen circumstances during the stay, we will contact you
                the owner or your emergency contact to inform you of the
                situation and arrange alternative care for the remainder of the
                stay. If this is not possible to then you the owner agree to me
                making other arrangements to ensure the welfare and well-being
                of your pet/pets.
              </li>
            </ul>
          </section>

          {/* Liability & Property */}
          <section className="bg-white dark:bg-stone-800 rounded-2xl shadow-sm border border-stone-200 dark:border-stone-700 p-8 transition-colors">
            <h2 className="text-2xl font-bold text-amber-900 dark:text-amber-50 mb-6 flex items-center gap-3 transition-colors">
              <div className="w-10 h-10 bg-amber-100 dark:bg-stone-700 rounded-lg flex items-center justify-center text-amber-600 dark:text-amber-400">
                <AlertTriangle size={20} />
              </div>
              Liability & Property
            </h2>
            <ul className="space-y-3 text-stone-600 dark:text-stone-300 list-disc pl-5 marker:text-amber-400 transition-colors">
              <li>
                Whilst we make every effort to ensure the health and well being
                of your pet/pets in our care, will not accept responsibility for
                injury or death except in the cases of neglect, mistreatment or
                negligence on our part.
              </li>
              <li>
                We will make every effort to ensure your property is in the
                condition we find it, we will not accept responsibility for
                damage or destruction unless cause by our neglect, misuse or
                negligence.
              </li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
