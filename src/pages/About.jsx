
import { useNavigate } from "react-router-dom";
import { ShoppingBag, Heart, Star, Truck } from "lucide-react";

function About() {
  const navigate = useNavigate();

  return (
    <div className="bg-[#F5F7FA] min-h-screen">

      {/* Hero section */}
      <section className="bg-[#E8EDF2] text-[#14243A] py-24 px-6 text-center">
  <p className="text-[#587A9E] font-semibold tracking-[0.25em] mb-4">
    OUR STORY
  </p>

        <h1 className="text-4xl md:text-6xl font-extrabold mb-6">
          About BroSis Clo.
        </h1>

        <p className="max-w-2xl mx-auto text-slate-600 text-lg leading-relaxed">
          Style is more than what you wear. It's how you express yourself.
          At BroSis Clo., we believe everyone deserves to feel confident
          and comfortable in what they wear.
        </p>
      </section>

      {/* Our story */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">

          <div>
            <p className="text-[#587A9E] font-bold tracking-widest mb-3">
              WHO WE ARE
            </p>

            <h2 className="text-3xl md:text-4xl font-bold text-[#14243A] mb-6">
              Fashion Made Simple.
            </h2>

            <p className="text-slate-600 leading-relaxed mb-4">
              BroSis Clo. is an online fashion store created for people
              who love simple, comfortable and stylish clothing.
            </p>

            <p className="text-slate-600 leading-relaxed">
              Our goal is to make everyday shopping easy by bringing
              together quality products, modern styles and affordable prices.
            </p>
          </div>

          <div className="bg-[#E8EDF2] rounded-3xl p-12 text-center border border-slate-200">
            <ShoppingBag size={80} className="mx-auto text-[#294767] mb-5" />
            <h3 className="text-2xl font-bold text-[#14243A]">
              Your Style, Your Choice.
            </h3>
            <p className="text-slate-600 mt-3">
              Discover styles that feel like you.
            </p>
          </div>

        </div>
      </section>

      {/* Mission and vision */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10">

          <div className="bg-[#F5F7FA] rounded-2xl p-8 border border-slate-100 hover:shadow-lg transition">
            <h2 className="text-2xl font-bold mb-4 text-[#14243A]">
              Our Mission
            </h2>
            <p className="text-slate-600 leading-relaxed">
              To make fashion accessible by offering comfortable,
              stylish and affordable products with a simple shopping experience.
            </p>
          </div>

          <div className="bg-[#F5F7FA] rounded-2xl p-8 border border-slate-100 hover:shadow-lg transition">
            <h2 className="text-2xl font-bold mb-4 text-[#14243A]">
              Our Vision
            </h2>
            <p className="text-slate-600 leading-relaxed">
              To become a trusted online fashion destination where
              customers can discover styles they love.
            </p>
          </div>

        </div>
      </section>

      {/* Why choose us */}
      <section className="max-w-6xl mx-auto px-6 py-20 text-center">
        <p className="text-[#587A9E] font-bold tracking-widest mb-3">
          THE BROSIS EXPERIENCE
        </p>

        <h2 className="text-3xl md:text-4xl font-bold text-[#14243A] mb-12">
          Why Choose BroSis Clo.?
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">

          <div className="p-6 rounded-2xl hover:bg-white hover:shadow-md transition">
            <Heart size={36} className="mx-auto text-[#587A9E] mb-4" />
            <h3 className="font-bold text-lg mb-2 text-[#14243A]">Customer First</h3>
            <p className="text-slate-500">
              Your satisfaction matters to us.
            </p>
          </div>

          <div className="p-6 rounded-2xl hover:bg-white hover:shadow-md transition">
            <Star size={36} className="mx-auto text-[#587A9E] mb-4" />
            <h3 className="font-bold text-lg mb-2 text-[#14243A]">Quality Products</h3>
            <p className="text-slate-500">
              Products selected with care.
            </p>
          </div>

          <div className="p-6 rounded-2xl hover:bg-white hover:shadow-md transition">
            <ShoppingBag size={36} className="mx-auto text-[#587A9E] mb-4" />
            <h3 className="font-bold text-lg mb-2 text-[#14243A]">Easy Shopping</h3>
            <p className="text-slate-500">
              A simple and convenient experience.
            </p>
          </div>

          <div className="p-6 rounded-2xl hover:bg-white hover:shadow-md transition">
            <Truck size={36} className="mx-auto text-[#587A9E] mb-4" />
            <h3 className="font-bold text-lg mb-2 text-[#14243A]">Convenience</h3>
            <p className="text-slate-500">
              Shop your favourite styles with ease.
            </p>
          </div>

        </div>

        <button
          onClick={() => navigate("/")}
          className="mt-10 bg-[#14243A] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#294767] transition duration-300"
        >
          Back to Shopping
        </button>

      </section>

    </div>
  );
}

export default About;
