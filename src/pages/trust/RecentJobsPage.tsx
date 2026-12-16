import { useEffect } from "react";
import { Link } from "react-router-dom";
import { recentJobsList } from "../../data/recentJobs";
import { locationMicrosites } from "../../data/locations";

export default function RecentJobsPage() {
  useEffect(() => {
    document.title = "Recent Mobile Tyre Fitting Jobs in Dubai & UAE | FlashFit Mobile Tyres";
    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute("content", "See recent 24/7 mobile tyre replacements, puncture repairs, and locking wheel nut extractions completed by FlashFit Mobile Tyres across Dubai & UAE.");
    }
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="sticky top-0 z-50 bg-slate-950 text-white px-4 py-4 border-b border-gray-800">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link to="/" className="font-extrabold text-xl">
            FlashFit <span className="text-cyan-400">Mobile Tyres</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link to="/about" className="text-sm text-gray-300 hover:text-white hidden sm:inline">About Us</Link>
            <a href="tel:01313812432" className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold px-4 py-2 rounded-xl text-sm">Call 24/7: 0131 381 2432</a>
          </div>
        </div>
      </header>

      <section className="bg-slate-950 text-white py-14 px-4">
        <div className="max-w-6xl mx-auto">
          <span className="inline-block bg-cyan-50 text-cyan-600 text-xs font-bold px-3 py-1 rounded-full mb-4">Verified Fitting Log</span>
          <h1 className="text-3xl sm:text-5xl font-extrabold mb-4">Recent Mobile Tyre Jobs in Dubai & UAE</h1>
          <p className="text-gray-300 max-w-2xl text-base sm:text-lg">
            Examples of recent roadside blowouts, driveway tyre replacements, EV fittings, and puncture repairs completed by our mobile vans across Dubai and surrounding areas.
          </p>
        </div>
      </section>

      <main className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
          {recentJobsList.map((job, idx) => (
            <div key={idx} className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
              <div className="flex items-center justify-between text-xs mb-3">
                <span className="bg-cyan-50 text-cyan-600 font-bold px-2.5 py-1 rounded-full">{job.area} ({job.locationDetail})</span>
                <span className="text-gray-500 font-medium">Arrival: {job.responseTime}</span>
              </div>
              <h2 className="font-bold text-lg text-gray-900 mb-1">{job.vehicle}</h2>
              <p className="text-sm font-semibold text-cyan-600 hover:text-cyan-500 mb-3">{job.tyresFitted}</p>
              <p className="text-gray-600 text-sm">{job.notes}</p>
            </div>
          ))}
        </div>

        <div className="bg-slate-950 text-white rounded-xl p-8 text-center mb-12">
          <h2 className="text-2xl font-extrabold mb-2">Need a Mobile Tyre Technician Today?</h2>
          <p className="text-gray-300 text-sm mb-6">Call our 24/7 dispatch line for immediate pricing and arrival times across Dubai & UAE.</p>
          <a href="tel:01313812432" className="inline-block bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold px-8 py-3.5 rounded-xl">Call Now: 0131 381 2432</a>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <h3 className="font-bold text-base mb-3">Areas Covered Across Dubai & UAE</h3>
          <div className="flex flex-wrap gap-2">
            {locationMicrosites.slice(0, 16).map((loc) => (
              <Link key={loc.slug} to={/mobile-tyre-fitting- + loc.slug} className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1.5 rounded-full font-medium">
                {loc.name}
              </Link>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}