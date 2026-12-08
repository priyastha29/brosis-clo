
function Hero() {
  function scrollToProducts() {
    document.getElementById("products")?.scrollIntoView({
      behavior: "smooth"
    });
  }

  return (
    <section className="bg-[#E8EDF2] text-[#14243A]">
      <div className="max-w-7xl mx-auto px-6 py-16 md:py-24 grid md:grid-cols-2 gap-12 items-center">

        {/* Left content */}
        <div>
          <p className="text-[#587A9E] font-bold tracking-[0.25em] mb-5">
            NEW COLLECTION
          </p>

          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight tracking-tight">
            DEFINE YOUR
            <span className="block text-[#587A9E]">
              STYLE.
            </span>
          </h1>

          <p className="text-slate-600 text-lg mt-6 max-w-lg leading-relaxed">
            Discover clothing and accessories that match your personality.
            Simple styles, everyday comfort and confidence in every outfit.
          </p>

          <button
            onClick={scrollToProducts}
            className="mt-8 bg-[#14243A] text-white px-8 py-4 rounded-lg font-bold hover:bg-[#294767] transition duration-300"
          >
            Shop Now →
          </button>

          {/* Highlights */}
          <div className="flex flex-wrap gap-8 mt-12">
            <div>
              <h3 className="text-2xl font-bold">Style</h3>
              <p className="text-sm text-slate-500">Everyday fashion</p>
            </div>

            <div>
              <h3 className="text-2xl font-bold">Comfort</h3>
              <p className="text-sm text-slate-500">Made for you</p>
            </div>

            <div>
              <h3 className="text-2xl font-bold">Confidence</h3>
              <p className="text-sm text-slate-500">Be yourself</p>
            </div>
          </div>
        </div>

        {/* Right image */}
        <div className="relative">
          <div className="absolute -top-4 -right-4 w-full h-full border-2 border-[#587A9E] rounded-3xl"></div>

          <div className="relative h-[350px] md:h-[480px] rounded-3xl overflow-hidden shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200"
              alt="BroSis Clo fashion collection"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Image label */}
          <div className="absolute bottom-5 left-5 bg-white/95 backdrop-blur-sm px-5 py-3 rounded-xl shadow-lg">
            <p className="text-xs text-slate-500 tracking-widest">
              BROSIS CLO.
            </p>
            <p className="font-bold text-[#14243A]">
              Your Style, Your Choice.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Hero;
