import SharedBackground from "./components/SharedBackground.jsx";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import TrustedBy from "./components/TrustedBy.jsx";
import Programs from "./components/Programs.jsx";
import Why from "./components/Why.jsx";
import ImageCTA from "./components/ImageCTA.jsx";
import Testimonials from "./components/Testimonials.jsx";
import FAQ from "./components/FAQ.jsx";
import Latest from "./components/Latest.jsx";
import Subscribe from "./components/Subscribe.jsx";
import Footer from "./components/Footer.jsx";
import WellnessRetreats from "./pages/WellnessRetreats.jsx";
import CorporateRetreats from "./pages/CorporateRetreats.jsx";
import CommunityTours from "./pages/CommunityTours.jsx";
import MICETours from "./pages/MICETours.jsx";
import AboutUs from "./pages/AboutUs.jsx";
import Packages from "./pages/Packages.jsx";
import PackagesIndex from "./pages/PackagesIndex.jsx";
import Contact from "./pages/Enquire.jsx";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import { Routes, Route } from "react-router-dom";
import AdminLogin from "./pages/Admin/Login.jsx";
import Dashboard from "./pages/Admin/Dashboard.jsx";
import PackageView from "./pages/Admin/PackageView.jsx";

import AdminRoute from "./components/AdminRoute.jsx";
import VerifyEmail from "./pages/VerifyEmail.jsx";
import Profile from "./pages/Profile.jsx";
import Blogs from "./pages/Blogs.jsx";
import BlogDetail from "./pages/BlogDetail.jsx";
import PackageDetails from './components/packages/PackageDetails.jsx';
import PackagesSectionGrid from "./components/packages/Homepagecards.jsx";
import { useEffect,useState} from "react";
import PackagesCarousel from "./components/packages/PackageCrawsel.jsx";

function HomePage() {

  const [ApiPackages,setApiPackages] = useState([]);
  const [activeTab, setActiveTab] = useState('oman');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("http://localhost:5050/packages"); // if your endpoint is /pack, change here
        if (!res.ok) throw new Error("API error");
        const jsondata = await res.json();
        console.log("API packages:", jsondata);
        setApiPackages(jsondata);
      } catch (error) {
        console.error("Error fetching packages:", error);
      }
    };

    fetchData();
  }, []);



  return (
    // prevent any page-level horizontal overflow (full-bleed children, transforms, etc.)
    <div className="min-h-screen pt-28 overflow-x-hidden">
      <SharedBackground />
      <Navbar />
      <Hero />
      <TrustedBy />
   <div className="py-16 bg-white">
  <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
    {/* ✅ Tabs */}
    {/* ✅ Tabs with real images */}
<div
  className="mb-10 rounded-[28px] p-4 sm:p-6 ring-1 ring-black/5"
  style={{ background: "rgba(49, 206, 201, 0.10)" }}
>
  <div className="flex flex-col items-center gap-5">
    <div className="text-center">
      <div className="text-sm font-semibold text-slate-700">Explore Packages</div>
      <div className="mt-1 text-2xl sm:text-4xl font-extrabold text-slate-900">
        Choose your{" "}
        <span
          className="bg-clip-text text-transparent"
          style={{
            backgroundImage:
              "linear-gradient(90deg, #31CEC9 0%, #00B277 50%, #2AB153 100%)",
          }}
        >
          Destination
        </span>
      </div>
    </div>

    <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-3">
      {[
        {
          id: "oman",
          label: "Oman",
          img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQdDw6nf1dGTz2p3a54EeC2S7ixXh3EYC6EsQ&s",
        },
        {
          id: "vietnam",
          label: "Vietnam",
          img: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/39/Flag_orb_Vietnam.svg/1280px-Flag_orb_Vietnam.svg.png",
        },
        {
          id: "seychelles",
          label: "Seychelles",
          img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkNrvrayOh3_KK5g6TqL3LaMME900OUGdmvA&s",
        },
      ].map((d) => {
        const isActive = activeTab === d.id;

        return (
          <button
            key={d.id}
            onClick={() => setActiveTab(d.id)}
            className={`relative flex w-full items-center gap-4 rounded-2xl p-5 text-left transition-all ring-1 shadow-sm
              ${isActive ? "bg-white ring-black/10" : "bg-white/70 ring-black/5 hover:bg-white"}`}
          >
            {isActive && (
              <span
                className="absolute inset-0 -z-10 rounded-2xl opacity-40"
                style={{
                  background:
                    "linear-gradient(90deg, #31CEC9 0%, #00B277 50%, #2AB153 100%)",
                  filter: "blur(14px)",
                }}
              />
            )}

            {/* image */}
            <span className="h-16 w-16 overflow-hidden rounded-full bg-white p-1">
              <img
                src={d.img}
                alt={d.label}
                className="h-full w-full object-cover"
              />
            </span>

            <div>
              <div className="text-lg font-extrabold text-slate-900">
                {d.label}
              </div>
              <div className="text-sm text-slate-500">
                {(ApiPackages?.length || 0)} packages
              </div>
            </div>

            <span className="ml-auto grid h-10 w-10 place-items-center rounded-full bg-slate-50 ring-1 ring-black/5">
              <svg viewBox="0 0 24 24" className="h-5 w-5 text-slate-500" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </span>
          </button>
        );
      })}
    </div>
  </div>
</div>


    {/* ✅ Content */}
    {activeTab === "oman" && (
     
          <PackagesCarousel
               title="Group Tour Packages"
                items={ApiPackages
                }
                 onViewAll={() => (window.location.href = "/packages")}
            />
    )}

    {activeTab === "vietnam" && (
      <PackagesCarousel
        title="Vietnam Tour Packages"
        items={ApiPackages}
        onViewAll={() => (window.location.href = "/packages")}
      />
    )}

    {activeTab === "seychelles" && (
      <PackagesCarousel
        title="Seychelles Tour Packages"
        items={ApiPackages}
        onViewAll={() => (window.location.href = "/packages")}
      />
    )}
  </div>
</div>


      <Programs />
      <Why />
      <ImageCTA />
      <Testimonials />
      <FAQ />
      <Latest />
      <Subscribe />
      <Footer />
    </div>
  );
}

function App() {
  return (
    <>
      <Routes>

        {/* React Router example */}
        <Route path="/packages/:id" element={<PackageDetails />} />

        <Route path="/" element={<HomePage />} />
        <Route path="/wellness-retreats" element={<WellnessRetreats />} />
        <Route path="/corporate-retreats" element={<CorporateRetreats />} />
        <Route path="/community-tours" element={<CommunityTours />} />
        <Route path="/mice-tours" element={<MICETours />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/packages" element={<PackagesIndex />} />
        <Route path="/packages/detail" element={<Packages />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/verify-email" element={<VerifyEmail />} />
        <Route path="/profile" element={<Profile />} />
       
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/blogs/:id" element={<BlogDetail />} />

        <Route element={<AdminRoute />}>
          <Route path="/admin/dashboard" element={<Dashboard />} />
          <Route path="/admin/packages/:id" element={<PackageView />} />
        </Route>
        <Route path="/admin/login" element={<AdminLogin />} />
        {/* fallback to home for unknown routes */}
        <Route path="*" element={<HomePage />} />
      </Routes>
    </>
  );
}

export default App;
