import Navbar from "../components/Navbar";


import Footer from "../components/Footer";
import { useRef } from "react";
import {
  CalendarDays,
  Users,
  Baby,
  Info,
  Tag,
  MessageSquare,
  User,
  Mail,
  Phone,
  Send,
} from "lucide-react";

export default function Enquire() {
  const dateRef = useRef(null);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <section className="relative pt-16 sm:pt-20">
        {/* soft background */}
        <div className="absolute inset-0 -z-10">
          <div className="h-[520px] w-full bg-[radial-gradient(ellipse_at_top,rgba(0,197,197,0.18),transparent_55%),radial-gradient(ellipse_at_top,rgba(34,197,94,0.16),transparent_55%)]" />
          <div className="absolute top-0 left-0 right-0 h-[520px] bg-white" />
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-14">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">
              Details <span className="text-[#00C5C5]">(Community Tours)</span>
            </h2>
            <p className="mt-3 text-slate-600">
              Share your preferences and we’ll get back with the best plan.
            </p>
          </div>

          {/* CARD */}
          <div className="mt-10">
            <div className="relative mx-auto max-w-5xl">
              {/* glow */}
              <div className="pointer-events-none absolute -inset-6 -z-10 blur-2xl opacity-70">
                <div className="h-full w-full rounded-[2rem] bg-[radial-gradient(circle_at_20%_20%,rgba(0,197,197,0.35),transparent_45%),radial-gradient(circle_at_80%_30%,rgba(34,197,94,0.28),transparent_45%),radial-gradient(circle_at_60%_80%,rgba(59,130,246,0.18),transparent_45%)]" />
              </div>

              <div className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-2xl">
                {/* LEFT GREEN PANEL (no white strip) */}
                <div className="absolute inset-0">
                  <div className="absolute inset-y-0 left-0 w-[44%] bg-[linear-gradient(135deg,#00C5C5_0%,#22C55E_100%)]" />

                  {/* remove the white middle strip: we use a green skew overlay to cover the seam */}
                  <div
                    className="absolute inset-y-0 left-[40%] w-[10%] bg-[linear-gradient(135deg,#00C5C5_0%,#22C55E_100%)]"
                    style={{ clipPath: "polygon(0 0, 100% 0, 70% 100%, 0% 100%)" }}
                  />

                  {/* subtle inner stroke */}
                  <div className="absolute inset-3 rounded-[1.7rem] ring-1 ring-slate-200" />
                </div>

                {/* layout */}
                <div className="relative grid grid-cols-1 lg:grid-cols-12">
                  {/* LEFT */}
                  <div className="lg:col-span-5 p-8 sm:p-10 text-white">
                    <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold ring-1 ring-white/20">
                      <span className="h-2 w-2 rounded-full bg-white" />
                      Retreats by Traveon
                    </div>

                    <h3 className="mt-8 text-4xl sm:text-5xl font-extrabold tracking-tight">
                      WELCOME!
                    </h3>
                    <p className="mt-4 max-w-sm text-white/90 leading-relaxed">
                      Tell us your dates, group size, and preferences. Our team will share the best
                      options and pricing.
                    </p>

                    <div className="mt-10 space-y-3 text-sm text-white/90">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 ring-1 ring-white/20">
                          <CalendarDays className="h-4 w-4" />
                        </span>
                        Quick date + pax capture
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 ring-1 ring-white/20">
                          <MessageSquare className="h-4 w-4" />
                        </span>
                        Add notes & special requests
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 ring-1 ring-white/20">
                          <Send className="h-4 w-4" />
                        </span>
                        Fast response on working days
                      </div>
                    </div>
                  </div>

                  {/* RIGHT WHITE FORM */}
                  <div className="lg:col-span-7 p-6 sm:p-10">
                    <div className="rounded-2xl bg-white p-6 sm:p-8 ring-1 ring-slate-200 shadow-[0_18px_60px_rgba(2,6,23,0.08)]">
                      <h4 className="text-2xl font-bold text-slate-900">Submit Enquiry</h4>
                      <p className="mt-2 text-sm text-slate-600">
                        Fill in details below. We’ll contact you shortly.
                      </p>

                      {/* fields */}
                      <div className="mt-7 space-y-6">
                        {/* Row 1 */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          {/* date */}
                          <div>
                            <label className="mb-2 block text-xs font-semibold tracking-wide text-slate-600">
                              Tour Start Date
                            </label>
                            <div className="relative">
                              <input
                                ref={dateRef}
                                type="date"
                                className="w-full rounded-xl bg-white px-4 py-3 pr-11 text-sm text-slate-900 outline-none ring-1 ring-slate-200 focus:ring-2 focus:ring-[#00C5C5]"
                                aria-label="Tour start date"
                              />
                              <button
                                type="button"
                                onClick={() => dateRef.current?.showPicker?.()}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-[#00C5C5]"
                                aria-label="Open date picker"
                              >
                                <CalendarDays className="h-5 w-5" />
                              </button>
                            </div>
                          </div>

                          {/* adults */}
                          <div>
                            <label className="mb-2 block text-xs font-semibold tracking-wide text-slate-600">
                              Number of Adults
                            </label>
                            <div className="relative">
                              <Users className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-[#00C5C5]" />
                              <input
                                type="number"
                                min="1"
                                defaultValue={1}
                                className="w-full rounded-xl bg-white pl-11 pr-4 py-3 text-sm text-slate-900 outline-none ring-1 ring-slate-200 focus:ring-2 focus:ring-[#00C5C5]"
                              />
                            </div>
                          </div>

                          {/* children */}
                          <div>
                            <label className="mb-2 block text-xs font-semibold tracking-wide text-slate-600">
                              Number of Children
                            </label>
                            <div className="relative">
                              <Baby className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-[#22C55E]" />
                              <input
                                type="number"
                                min="0"
                                defaultValue={0}
                                className="w-full rounded-xl bg-white pl-11 pr-4 py-3 text-sm text-slate-900 outline-none ring-1 ring-slate-200 focus:ring-2 focus:ring-[#00C5C5]"
                              />
                            </div>
                          </div>
                        </div>

                        {/* Additional info */}
                        <div>
                          <label className="mb-2 block text-xs font-semibold tracking-wide text-slate-600">
                            (Optional) Additional Info
                          </label>
                          <div className="relative">
                            <Info className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-[#00C5C5]" />
                            <input
                              type="text"
                              placeholder="Any short notes"
                              className="w-full rounded-xl bg-white pl-11 pr-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 outline-none ring-1 ring-slate-200 focus:ring-2 focus:ring-[#00C5C5]"
                            />
                          </div>
                        </div>

                        {/* Interested in */}
                        <div>
                          <label className="mb-2 block text-xs font-semibold tracking-wide text-slate-600">
                            Interested In
                          </label>
                          <div className="relative">
                            <Tag className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-[#00C5C5]" />
                            <input
                              type="text"
                              placeholder="E.g., Community Tours, Wellness, Custom"
                              className="w-full rounded-xl bg-white pl-11 pr-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 outline-none ring-1 ring-slate-200 focus:ring-2 focus:ring-[#00C5C5]"
                            />
                          </div>
                        </div>

                        {/* Details */}
                        <div>
                          <label className="mb-2 block text-xs font-semibold tracking-wide text-slate-600">
                            Details / Comments (preferred destinations, any health conditions,
                            traveling with children?)
                          </label>
                          <div className="relative">
                            <MessageSquare className="absolute left-3 top-4 h-5 w-5 text-[#00C5C5]" />
                            <textarea
                              className="w-full min-h-[120px] rounded-xl bg-white pl-11 pr-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 outline-none ring-1 ring-slate-200 focus:ring-2 focus:ring-[#00C5C5]"
                              placeholder="Write your details here..."
                            />
                          </div>
                        </div>

                        {/* Contact row */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div>
                            <label className="mb-2 block text-xs font-semibold tracking-wide text-slate-600">
                              Full Name
                            </label>
                            <div className="relative">
                              <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-[#00C5C5]" />
                              <input
                                type="text"
                                className="w-full rounded-xl bg-white pl-11 pr-4 py-3 text-sm text-slate-900 outline-none ring-1 ring-slate-200 focus:ring-2 focus:ring-[#00C5C5]"
                              />
                            </div>
                          </div>

                          <div>
                            <label className="mb-2 block text-xs font-semibold tracking-wide text-slate-600">
                              Email
                            </label>
                            <div className="relative">
                              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-[#00C5C5]" />
                              <input
                                type="email"
                                className="w-full rounded-xl bg-white pl-11 pr-4 py-3 text-sm text-slate-900 outline-none ring-1 ring-slate-200 focus:ring-2 focus:ring-[#00C5C5]"
                              />
                            </div>
                          </div>

                          <div>
                            <label className="mb-2 block text-xs font-semibold tracking-wide text-slate-600">
                              WhatsApp Number
                            </label>
                            <div className="relative">
                              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-[#00C5C5]" />
                              <input
                                type="tel"
                                className="w-full rounded-xl bg-white pl-11 pr-4 py-3 text-sm text-slate-900 outline-none ring-1 ring-slate-200 focus:ring-2 focus:ring-[#00C5C5]"
                              />
                            </div>
                          </div>
                        </div>

                        {/* Submit */}
                        <div className="flex justify-end">
                          <button className="group inline-flex items-center gap-2 rounded-xl bg-[linear-gradient(90deg,#00C5C5_0%,#22C55E_100%)] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#00C5C5]/20 hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-[#00C5C5]/40">
                            Submit Enquiry
                            <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                          </button>
                        </div>
                      </div>
                    </div>

                    <p className="mt-4 text-xs text-slate-500">
                      By submitting, you agree to be contacted by our team.
                    </p>
                  </div>
                </div>
              </div>

              <div className="h-10" />
            </div>
          </div>
        </div>
      </section>

     
    
      <Footer />
    </div>
  );
}