//import logoA from '../assets/images/image1.png';
import logoB from "../assets/images/nav_logo.png";
import { ChevronDown, UserCircle2 } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState, useRef } from "react";


export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const menuRef = useRef(null);


 

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onDocClick = (e) => {
      if (!menuRef.current) return;
      if (!menuRef.current.contains(e.target)) {
        setMobileOpen(false);
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  const isBlogs = location.pathname.startsWith("/blogs");
  const isBlog2 = location.pathname === "/blogs/blog2";
  const isPackages = location.pathname === "/packages" || location.pathname.startsWith("/packages/");
  const isAdminRoute = location.pathname.startsWith("/admin");
  const isAuth = location.pathname === "/login" || location.pathname === "/signup";

  // Make admin pages use the scrolled/active style so navbar text is black there
  const activeScrolled = scrolled || isBlogs || isAuth || isPackages || isAdminRoute;

  const linkClass = activeScrolled
    ? "text-gray-900 font-medium hover:text-green-600 transition-colors"
    : "text-white font-medium hover:text-green-300 transition-colors";

  const navbarStyle = activeScrolled
    ? { backgroundColor: "#ffffff", boxShadow: "0 1px 6px rgba(16,24,40,0.08)" }
    : isBlog2
    ? { backgroundColor: "#B3E4BF" }
    : { backgroundColor: "transparent" };


  return (
    <nav className="fixed top-0 left-0 right-0 z-50 py-4 px-6 md:px-8 transition-colors duration-200" style={navbarStyle}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <img src={logoB} alt="Logo" className="w-36 h-14 object-contain" />
        </div>

        <div className="hidden md:flex items-center gap-6 lg:gap-10">
          <Link to="/" className={linkClass}>Home</Link>
          <Link to="/packages" className={linkClass}>Packages</Link>
           <div className="relative group">
            <button className={`${linkClass} flex items-center gap-1`}>Retreats<ChevronDown className={`${scrolled ? "text-gray-900" : "text-white"} w-4 h-4`} /></button>
            <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
              <Link to="/wellness-retreats" className="block px-4 py-3 text-gray-700 hover:bg-gray-100">Wellness Retreats</Link>
              <Link to="/corporate-retreats" className="block px-4 py-3 text-gray-700 hover:bg-gray-100">Corporate Retreats</Link>
            </div>
          </div> 
          <Link to="/community-tours" className={linkClass}>Community Tours</Link>
          <Link to="/mice-tour" className={linkClass}>Mice Tour</Link>
          <Link to="/about" className={linkClass}>About Us</Link>
          <Link to="/blogs" className={linkClass}>Blogs</Link>
          <Link to="/contact"  className={linkClass}>Contact Us</Link>

            <>
                <Link to="/login" className="text-white font-medium inline-flex items-center justify-center px-4 py-2 rounded-full" style={{ background: "linear-gradient(91.87deg, #00C5C5 0%, #009F26 100%)" }}>Login/Sign Up</Link>
               
              </>
          
            {/* <div className="relative" ref={menuRef}>
              <button
                onClick={() => setMenuOpen((s) => !s)}
                className="inline-flex items-center gap-2 bg-transparent focus:outline-none"
                aria-expanded={menuOpen}
              >
               
                  <div className="w-9 h-9 rounded-full flex items-center justify-center bg-gray-100">
                    <UserCircle2 className="text-gray-700 w-7 h-7" />
                  </div>
                
                <ChevronDown className={`${activeScrolled ? 'text-gray-900' : 'text-white'} w-4 h-4`} />
              </button>

              {menuOpen && (
                <div className="absolute right-0 mt-3 w-56 bg-white rounded-lg shadow-lg text-left z-50">
                  <div className="px-4 py-3 border-b">
                    <p className="text-sm font-semibold">Super Admin</p>
                    <p className="text-xs text-gray-500">{user?.emailAddress}</p>
                  </div>
                  <div className="flex flex-col p-3 gap-2">
                    <Link to="/admin/dashboard" className="px-3 py-2 text-sm text-gray-800 rounded hover:bg-gray-100">Dashboard</Link>
                    <button
                      onClick={() => {
                        clearAuth();
                        setMenuOpen(false);
                        navigate('/', { replace: true });
                      }}
                      className="px-3 py-2 text-sm text-red-600 text-left rounded hover:bg-gray-50"
                    >
                      Logout
                    </button>
                  </div>
                </div>
              )}
            </div> */}
      
        </div>

        <div className="md:hidden flex items-center">
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            className={`p-2 rounded-md transition-colors duration-150 focus:outline-none ${activeScrolled ? 'bg-white text-gray-900 border border-gray-200 shadow-sm' : 'bg-white/10 text-white'}`}
          >
            {mobileOpen ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white z-40 shadow-lg">
          <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col gap-3">
            <Link to="/" className="text-gray-900 font-medium">Home</Link>
            <Link to="/packages" className="text-gray-900 font-medium">Packages</Link>
            <div className="relative group">
            <button className={`${linkClass} flex items-center gap-1`}>Retreats<ChevronDown className={`${scrolled ? "text-gray-900" : "text-white"} w-4 h-4`} /></button>
            <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
              <Link to="/wellness-retreats" className="block px-4 py-3 text-gray-700 hover:bg-gray-100">Wellness Retreats</Link>
              <Link to="/corporate-retreats" className="block px-4 py-3 text-gray-700 hover:bg-gray-100">Corporate Retreats</Link>
            </div>
          </div> 
            <Link to="/mice-tour" className="text-gray-900 font-medium">MICE Tour</Link>
            <Link to="/about" className="text-gray-900 font-medium">About Us</Link>
            <Link to="/blogs" className="text-gray-900 font-medium">Blogs</Link>
            <Link to="/contact"  className="text-gray-900 font-medium">Contact Us</Link>

           
              <>
                <Link to="/login" className="text-white font-medium inline-flex items-center justify-center px-4 py-2 rounded-full" style={{ background: "linear-gradient(91.87deg, #00C5C5 0%, #009F26 100%)" }}>Login/Sign Up</Link>
               
              </>
           
          </div>
        </div>
      )}

    </nav>
  );
}
