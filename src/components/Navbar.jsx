import logoB from "../assets/images/nav_logo.png";
import { ChevronDown } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useEffect, useMemo, useRef, useState } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [retreatsOpen, setRetreatsOpen] = useState(false);

  const location = useLocation();
  const navRef = useRef(null);

  // scroll shadow + white bg
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // close menus on outside click
  useEffect(() => {
    const onDocClick = (e) => {
      if (!navRef.current) return;
      if (!navRef.current.contains(e.target)) {
        setMobileOpen(false);
        setRetreatsOpen(false);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  // close on route change
  useEffect(() => {
    setMobileOpen(false);
    setRetreatsOpen(false);
  }, [location.pathname]);

  const isBlogs = location.pathname.startsWith("/blogs");
  const isBlog2 = location.pathname === "/blogs/blog2";
  const isPackages =
    location.pathname === "/packages" || location.pathname.startsWith("/packages/");
  const isAdminRoute = location.pathname.startsWith("/admin");
  const isAuth = location.pathname === "/login" || location.pathname === "/signup";

  const activeScrolled = scrolled || isBlogs || isAuth || isPackages || isAdminRoute;

  const navbarStyle = useMemo(() => {
    if (activeScrolled) {
      return { backgroundColor: "#ffffff", boxShadow: "0 1px 6px rgba(16,24,40,0.08)" };
    }
    if (isBlog2) return { backgroundColor: "#B3E4BF" };
    return { backgroundColor: "transparent" };
  }, [activeScrolled, isBlog2]);

  const linkClass = activeScrolled
    ? "text-gray-900 font-medium hover:text-green-600 transition-colors"
    : "text-white font-medium hover:text-green-300 transition-colors";

  /**
   * FIX for dropdown not visible:
   * - dropdown needs a higher z-index than nav + any hero overlays
   * - parent wrappers must NOT have overflow-hidden (your navbar had overflow-hidden in desktop container earlier)
   * - dropdown should be positioned relative to the button wrapper
   */
  return (
    <nav
      ref={navRef}
      className="fixed top-0 left-0 right-0 z-[9999] transition-colors duration-200"
      style={navbarStyle}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-[76px] flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <img src={logoB} alt="Logo" className="w-36 h-14 object-contain border-0 outline-none" />
          </Link>

          {/* Desktop Nav (starts at lg to avoid wrapping on md sizes) */}
          {/* IMPORTANT: removed overflow-hidden so dropdown can appear */}
          <div className="hidden lg:flex items-center gap-5 xl:gap-7">
            <Link to="/" className={`${linkClass} whitespace-nowrap`}>
              Home
            </Link>

            <Link to="/packages" className={`${linkClass} whitespace-nowrap`}>
              Packages
            </Link>

            {/* Retreats dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setRetreatsOpen((v) => !v)}
                className={`${linkClass} whitespace-nowrap inline-flex items-center gap-1`}
                aria-expanded={retreatsOpen}
              >
                Retreats
                <ChevronDown
                  className={`w-4 h-4 ${
                    activeScrolled ? "text-gray-900" : "text-white"
                  } transition-transform ${retreatsOpen ? "rotate-180" : ""}`}
                />
              </button>

              {retreatsOpen && (
                <div
                  className="absolute left-0 top-full mt-3 w-56 rounded-xl bg-white shadow-xl ring-1 ring-black/5 overflow-hidden z-[10000]"
                  style={{ transform: "translateZ(0)" }}
                >
                  <Link
                    to="/wellness-retreats"
                    className="block px-4 py-3 text-gray-700 hover:bg-gray-50"
                    onClick={() => setRetreatsOpen(false)}
                  >
                    Wellness Retreats
                  </Link>
                  <Link
                    to="/corporate-retreats"
                    className="block px-4 py-3 text-gray-700 hover:bg-gray-50"
                    onClick={() => setRetreatsOpen(false)}
                  >
                    Corporate Retreats
                  </Link>
                </div>
              )}
            </div>

            <Link to="/community-tours" className={`${linkClass} whitespace-nowrap`}>
              Community Tours
            </Link>

            <Link to="/mice-tours" className={`${linkClass} whitespace-nowrap`}>
              MICE Tour
            </Link>

            <Link to="/about" className={`${linkClass} whitespace-nowrap`}>
              About Us
            </Link>

            <Link to="/blogs" className={`${linkClass} whitespace-nowrap`}>
              Blogs
            </Link>

            <Link to="/contact" className={`${linkClass} whitespace-nowrap`}>
              Contact Us
            </Link>

            {/* CTA */}
            <Link
              to="/login"
              className="shrink-0 text-white font-semibold inline-flex items-center justify-center px-4 py-2 rounded-full whitespace-nowrap"
              style={{
                background: "linear-gradient(91.87deg, #00C5C5 0%, #009F26 100%)",
              }}
            >
              Login/Sign Up
            </Link>
          </div>

          {/* Mobile button (visible below lg) */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
              className={`px-3 py-2 rounded-xl text-sm font-semibold transition-colors duration-150 focus:outline-none ${
                activeScrolled
                  ? "bg-white text-gray-900 border border-gray-200 shadow-sm"
                  : "bg-white/10 text-white ring-1 ring-white/20"
              }`}
            >
              {mobileOpen ? "Close" : "Menu"}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-gray-200 bg-white shadow-lg">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col gap-3">
            <Link to="/" className="text-gray-900 font-medium">
              Home
            </Link>
            <Link to="/packages" className="text-gray-900 font-medium">
              Packages
            </Link>

            {/* Mobile Retreats accordion */}
            <button
              type="button"
              onClick={() => setRetreatsOpen((v) => !v)}
              className="flex items-center justify-between text-gray-900 font-medium"
              aria-expanded={retreatsOpen}
            >
              <span>Retreats</span>
              <ChevronDown
                className={`w-5 h-5 text-gray-700 transition-transform ${
                  retreatsOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {retreatsOpen && (
              <div className="pl-3 flex flex-col gap-2">
                <Link
                  to="/wellness-retreats"
                  className="text-gray-700"
                  onClick={() => setRetreatsOpen(false)}
                >
                  Wellness Retreats
                </Link>
                <Link
                  to="/corporate-retreats"
                  className="text-gray-700"
                  onClick={() => setRetreatsOpen(false)}
                >
                  Corporate Retreats
                </Link>
              </div>
            )}

            <Link to="/community-tours" className="text-gray-900 font-medium">
              Community Tours
            </Link>
            <Link to="/mice-tours" className="text-gray-900 font-medium">
              MICE Tour
            </Link>
            <Link to="/about" className="text-gray-900 font-medium">
              About Us
            </Link>
            <Link to="/blogs" className="text-gray-900 font-medium">
              Blogs
            </Link>
            <Link to="/contact" className="text-gray-900 font-medium">
              Contact Us
            </Link>

            <Link
              to="/login"
              className="mt-2 text-white font-semibold inline-flex items-center justify-center px-4 py-2 rounded-full"
              style={{
                background: "linear-gradient(91.87deg, #00C5C5 0%, #009F26 100%)",
              }}
            >
              Login/Sign Up
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}