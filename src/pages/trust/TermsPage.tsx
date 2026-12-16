import { useEffect } from "react";
import { Link } from "react-router-dom";

export default function TermsPage() {
  useEffect(() => {
    document.title = "Terms of Service | FlashFit Mobile Tyres";
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="sticky top-0 z-50 bg-slate-950 text-white px-4 py-4 border-b border-gray-800">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <Link to="/" className="font-extrabold text-xl">FlashFit <span className="text-cyan-400">Mobile Tyres</span></Link>
          <a href="tel:01313812432" className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold px-4 py-2 rounded-xl text-sm">Call 24/7: 0131 381 2432</a>
        </div>
      </header>
      <main className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-white border border-gray-200 rounded-xl p-6 sm:p-10 shadow-sm space-y-6">
          <h1 className="text-3xl font-extrabold">Terms of Service</h1>
          <p className="text-sm text-gray-500">Last updated: 2026 | FlashFit Mobile Tyres (allstatesautoshippers.com)</p>
          <h2 className="text-xl font-bold">1. Mobile Fitting &amp; Safe Working Location</h2>
          <p className="text-gray-700 text-sm leading-relaxed">
            Customers must ensure the vehicle is parked on a reasonably level, safe surface with sufficient clearance around the affected wheel(s). On high-speed roads or narrow verges, our technician may require the vehicle to be moved to the nearest safe lay-by or exit before jacking commences.
          </p>
          <h2 className="text-xl font-bold">2. Tyre Sizes, Locking Wheel Nuts &amp; Puncture Repairs</h2>
          <p className="text-gray-700 text-sm leading-relaxed">
            Quotes are based on the tyre size and specification supplied at the time of booking. Puncture repairs are carried out strictly in accordance with UAE RTA safety standards; if a tyre is deemed unsafe to repair upon internal inspection, a replacement tyre option will be offered. Customers must provide a functioning locking wheel nut key unless locking wheel nut removal has been booked.
          </p>
          <h2 className="text-xl font-bold">3. Payment, Warranty &amp; Governing Law</h2>
          <p className="text-gray-700 text-sm leading-relaxed">
            Payment is due upon completion of fitting via card, contactless, or approved business account. All new tyres carry the manufacturer's standard structural warranty. These terms are governed by the laws of the United Arab Emirates.
          </p>
        </div>
      </main>
    </div>
  );
}