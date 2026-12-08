
import { Link } from "react-router-dom";

function Footer() {
  function scrollToSection(id) {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth"
    });
  }

  return (
    <footer className="bg-[#14243A] text-white mt-16">
      <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

        {/* Brand */}
        <div>
          <h2 className="text-2xl font-extrabold tracking-wide">
            BroSis <span className="text-[#8EABC8]">Clo.</span>
          </h2>
          <p className="text-slate-300 mt-4 text-sm leading-7">
            Discover your style with clothing and accessories
            made for everyday comfort and confidence.
          </p>

         <div className="flex gap-4 mt-6">
  <a href="#" className="hover:text-[#8EABC8] transition">
    Instagram
  </a>
  <a href="#" className="hover:text-[#8EABC8] transition">
    Facebook
  </a>
  <a href="#" className="hover:text-[#8EABC8] transition">
    Twitter
  </a>
</div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-bold text-lg mb-5">Quick Links</h3>
          <ul className="space-y-3 text-sm text-slate-300">
            <li>
              <Link to="/" className="hover:text-white transition">
                Home
              </Link>
            </li>
            <li>
              <button onClick={() => scrollToSection("products")}
                className="hover:text-white transition">
                Products
              </button>
            </li>
            <li>
              <Link to="/about" className="hover:text-white transition">
                About Us
              </Link>
            </li>
            <li>
              <button onClick={() => scrollToSection("wishlist")}
                className="hover:text-white transition">
                Wishlist
              </button>
            </li>
          </ul>
        </div>

        {/* Customer Service */}
        <div>
          <h3 className="font-bold text-lg mb-5">Customer Service</h3>
          <ul className="space-y-3 text-sm text-slate-300">
            <li>Contact Us</li>
            <li>Shipping Information</li>
            <li>Returns & Exchanges</li>
            <li>Privacy Policy</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-bold text-lg mb-5">Get in Touch</h3>
          <p className="text-sm text-slate-300 leading-7">
            Have questions about your style or order?
            We'd love to hear from you.
          </p>
          <p className="text-sm mt-4 text-[#8EABC8]">
            Email: support@brosisclo.com
          </p>
        </div>
      </div>

      <div className="border-t border-slate-700">
        <p className="text-center text-slate-400 text-sm py-5">
          © {new Date().getFullYear()} BroSis Clo. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
