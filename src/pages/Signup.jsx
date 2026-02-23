import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  User,
  Mail,
  Phone,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const [firstName, ...rest] = name.trim().split(" ");
      const lastName = rest.join(" ") || "";

      const response = await fetch("http://localhost:5050/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: firstName || "",
          lastName,
          email,
          phoneNumber,
          password,
        }),
      });

      if (!response.ok) {
        throw new Error("Signup failed");
      }

      await response.json();

      navigate("/verify-email", {
        replace: true,
        state: { email },
      });
    } catch (err) {
      setError(err.message || "An error occurred during signup");
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <section className="pt-28 pb-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          {/* Background accents */}
          <div className="relative">
            <div className="pointer-events-none absolute -top-16 -left-16 h-60 w-60 rounded-full bg-[#00C5C5]/15 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-20 -right-10 h-72 w-72 rounded-full bg-[#009F26]/12 blur-3xl" />

            <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_24px_70px_rgba(2,6,23,0.12)]">
              <div className="grid grid-cols-1 md:grid-cols-12">
                {/* Left: Form */}
                <div className="md:col-span-7 p-6 sm:p-10">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                        Create your account
                      </h2>
                      <p className="mt-2 text-sm sm:text-base text-slate-600">
                        Get started with Retreats by Traveon — save preferences and bookings.
                      </p>
                    </div>

                    <div className="hidden sm:flex items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-2 text-emerald-700">
                      <ShieldCheck className="h-4 w-4" />
                      <span className="text-xs font-semibold">Secure signup</span>
                    </div>
                  </div>

                  <form className="mt-8 space-y-5" onSubmit={onSubmit}>
                    {/* Full name */}
                    <div>
                      <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-500">
                        Full name
                      </label>
                      <div className="relative">
                        <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                          <User className="h-5 w-5" />
                        </span>
                        <input
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g., Priya Sharma"
                          className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-11 pr-4 py-3 text-slate-900 outline-none transition-all focus:border-[#00C5C5]/50 focus:bg-white focus:ring-2 focus:ring-[#00C5C5]/25"
                        />
                      </div>
                    </div>

                    {/* Email */}
                    <div>
                      <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-500">
                        Email
                      </label>
                      <div className="relative">
                        <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                          <Mail className="h-5 w-5" />
                        </span>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-11 pr-4 py-3 text-slate-900 outline-none transition-all focus:border-[#00C5C5]/50 focus:bg-white focus:ring-2 focus:ring-[#00C5C5]/25"
                        />
                      </div>
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-500">
                        Phone
                      </label>
                      <div className="relative">
                        <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                          <Phone className="h-5 w-5" />
                        </span>
                        <input
                          type="tel"
                          required
                          value={phoneNumber}
                          onChange={(e) => setPhoneNumber(e.target.value)}
                          placeholder="+91 9XXXXXXXXX"
                          className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-11 pr-4 py-3 text-slate-900 outline-none transition-all focus:border-[#00C5C5]/50 focus:bg-white focus:ring-2 focus:ring-[#00C5C5]/25"
                        />
                      </div>
                    </div>

                    {/* Password */}
                    <div>
                      <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-500">
                        Password
                      </label>
                      <div className="relative">
                        <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                          <Lock className="h-5 w-5" />
                        </span>

                        <input
                          type={showPassword ? "text" : "password"}
                          required
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="Create a strong password"
                          className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-11 pr-12 py-3 text-slate-900 outline-none transition-all focus:border-[#00C5C5]/50 focus:bg-white focus:ring-2 focus:ring-[#00C5C5]/25"
                        />

                        <button
                          type="button"
                          onClick={() => setShowPassword((v) => !v)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-800"
                          aria-label={showPassword ? "Hide password" : "Show password"}
                        >
                          {showPassword ? (
                            <EyeOff className="h-5 w-5" />
                          ) : (
                            <Eye className="h-5 w-5" />
                          )}
                        </button>
                      </div>

                      <p className="mt-2 text-xs text-slate-500">
                        Use 8+ characters with a mix of letters, numbers, and symbols.
                      </p>
                    </div>

                    {/* Submit */}
                    <div className="pt-1">
                      <button
                        disabled={isLoading}
                        className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[linear-gradient(91.87deg,#00C5C5_0%,#009F26_100%)] py-3.5 font-semibold text-white shadow-lg shadow-emerald-500/15 transition-all hover:opacity-95 focus:outline-none focus:ring-2 focus:ring-emerald-400/35 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70"
                      >
                        {isLoading ? "Creating..." : "Create account"}
                        {!isLoading && (
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                        )}
                      </button>

                      {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
                    </div>
                  </form>

                  <p className="mt-6 text-sm text-slate-600">
                    Already have an account?{" "}
                    <Link to="/login" className="font-semibold text-emerald-700 hover:underline">
                      Sign in
                    </Link>
                  </p>
                </div>

                {/* Right: Promo panel */}
                <div className="md:col-span-5 relative overflow-hidden bg-[linear-gradient(135deg,#00C5C5_0%,#009F26_100%)] text-white">
                  <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-white/15 blur-3xl" />
                  <div className="pointer-events-none absolute -bottom-28 -left-28 h-80 w-80 rounded-full bg-black/10 blur-3xl" />

                  <div className="relative h-full p-8 sm:p-10 flex flex-col justify-center">
                    <p className="inline-flex w-fit items-center rounded-full bg-white/15 px-3 py-1 text-xs font-semibold ring-1 ring-white/20">
                      Member benefits
                    </p>

                    <h3 className="mt-5 text-2xl sm:text-3xl font-extrabold leading-tight">
                      A better way to book
                    </h3>

                    <p className="mt-3 text-sm sm:text-base text-white/90">
                      Save your favourite packages, track enquiries, and get early-bird offers.
                    </p>

                    <div className="mt-8 grid gap-3 text-sm text-white/90">
                      <div className="flex items-start gap-3">
                        <span className="mt-0.5 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 ring-1 ring-white/20">
                          <ShieldCheck className="h-5 w-5" />
                        </span>
                        <div>
                          <p className="font-semibold">Verified updates</p>
                          <p className="text-xs text-white/80">Receive confirmations and reminders.</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <span className="mt-0.5 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 ring-1 ring-white/20">
                          <User className="h-5 w-5" />
                        </span>
                        <div>
                          <p className="font-semibold">Personalized experience</p>
                          <p className="text-xs text-white/80">We remember your preferences.</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <span className="mt-0.5 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 ring-1 ring-white/20">
                          <Mail className="h-5 w-5" />
                        </span>
                        <div>
                          <p className="font-semibold">Early-bird offers</p>
                          <p className="text-xs text-white/80">Get access to member-only deals.</p>
                        </div>
                      </div>
                    </div>

                    <p className="mt-10 text-xs text-white/80">
                      By creating an account, you agree to our Terms & Privacy Policy.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}