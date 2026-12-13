const areas = [
  "Dubai City Centre",
  "Dubai Marina",
  "Downtown Dubai",
  "Business Bay",
  "Jumeirah",
  "Al Barsha",
  "JLT",
  "Palm Jumeirah",
  "Deira",
  "Mirdif",
  "Al Quoz",
  "Dubai Hills",
  "JVC",
  "Arabian Ranches",
  "Dubai Silicon Oasis",
  "Bur Dubai",
  "Al Karama",
  "Dubai Sports City",
  "Motor City",
  "International City",
];

export default function Coverage() {
  return (
    <section id="coverage" className="w-full relative py-28 overflow-hidden">
      {/* BG */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80')",
        }}
      />
      <div className="absolute inset-0 bg-slate-950/80" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10">
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          {/* Left text */}
          <div className="lg:w-1/2">
            <span className="inline-block bg-white/10 text-white/70 text-xs font-semibold tracking-widest uppercase px-3 py-1.5 rounded-xl mb-4">
              Service Coverage
            </span>
            <h2 className="text-5xl md:text-6xl font-extrabold text-white leading-tight mb-6">
              We Cover
              <br />
              <span className="text-cyan-300">Dubai &amp; Central Dubai.</span>
            </h2>
            <p className="text-white/60 text-base leading-relaxed mb-10 max-w-md">
              With our Dubai depot and mobile units across the Dubai, we serve Greater Dubai
              and surrounding towns. Call us to confirm availability and get an instant quote.
            </p>
            <a
              href="tel:04 000 0000"
              className="inline-flex items-center gap-3 bg-cyan-500 text-white hover:bg-cyan-400 transition-colors text-white font-semibold px-8 py-4 rounded-xl cursor-pointer whitespace-nowrap"
            >
              <i className="ri-phone-line"></i>
              Call 04 000 0000
            </a>
          </div>

          {/* Right: area tags */}
          <div className="lg:w-1/2">
            <p className="text-white/40 text-xs font-semibold tracking-widest uppercase mb-5">
              Areas We Serve
            </p>
            <div className="flex flex-wrap gap-3">
              {areas.map((area) => (
                <span
                  key={area}
                  className="bg-white/10 hover:bg-cyan-500 text-white/80 transition-colors text-white/80 text-sm font-medium px-4 py-2 rounded-xl cursor-default"
                >
                  {area}
                </span>
              ))}
              <span className="bg-cyan-500 text-white/30 border border-cyan-400/40 text-red-300 text-sm font-semibold px-4 py-2 rounded-xl">
                + many more
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}