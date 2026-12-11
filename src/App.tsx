export default function App() {
  return (
    <section className="relative w-full h-screen overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://image.qwenlm.ai/generated-images/7467a221-ba0d-4095-8a7e-5ecf1f2cb721/_result.png')",
        }}
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Gold Gradient Accent at Bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/80 to-transparent" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">
        {/* Decorative Line */}
        <div className="flex items-center gap-4 mb-8">
          <span className="block w-16 h-px bg-amber-400/70" />
          <span className="text-amber-400 text-sm tracking-[0.3em] uppercase font-light">
            Est. 1987
          </span>
          <span className="block w-16 h-px bg-amber-400/70" />
        </div>

        {/* Main Heading */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-white mb-6 tracking-wide leading-tight">
          Timeless
          <span className="block text-amber-300 italic font-light mt-2">
            Elegance
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-xl text-gray-200 max-w-2xl mb-10 font-light leading-relaxed">
          Discover exquisite jewelry crafted with passion and precision.
          Each piece tells a story of beauty, luxury, and enduring artistry.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4">
          <button className="px-10 py-4 bg-amber-500 hover:bg-amber-400 text-black font-medium tracking-wider uppercase text-sm transition-all duration-300 rounded-none hover:shadow-lg hover:shadow-amber-500/20">
            Explore Collection
          </button>
          <button className="px-10 py-4 border border-white/40 hover:border-amber-400 text-white hover:text-amber-300 font-light tracking-wider uppercase text-sm transition-all duration-300 rounded-none">
            Our Story
          </button>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <span className="text-amber-400/60 text-xs tracking-widest uppercase">
            Scroll
          </span>
          <svg
            className="w-5 h-5 text-amber-400/60"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </div>
      </div>

      {/* Corner Decorations */}
      <div className="absolute top-8 left-8 w-16 h-16 border-t border-l border-amber-400/30" />
      <div className="absolute top-8 right-8 w-16 h-16 border-t border-r border-amber-400/30" />
      <div className="absolute bottom-8 left-8 w-16 h-16 border-b border-l border-amber-400/30" />
      <div className="absolute bottom-8 right-8 w-16 h-16 border-b border-r border-amber-400/30" />
    </section>
  );
}
