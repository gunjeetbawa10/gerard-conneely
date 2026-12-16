"use client";

import React, { useState, useRef } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { ArrowUpRight, BookOpen, Camera, Check, Compass, Phone, Star } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function GerardConneelyHome() {
  const [monoMode, setMonoMode] = useState(false);
  const [offering, setOffering] = useState<"weddings" | "tuition">("weddings");
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", date: "" });

  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);

  return (
    <div className="min-h-screen bg-[#111513] text-[#F2EFE9]">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#111513]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
          <a href="#" className="flex flex-col">
            <span className="font-serif text-2xl font-medium tracking-wide">
              Gerard Conneely
            </span>
            <span className="text-[10px] uppercase tracking-[0.26em] text-[#7C9A82]">
              Oughterard · Connemara · Galway
            </span>
          </a>

          <nav className="hidden items-center gap-8 text-xs uppercase tracking-[0.18em] text-[#F2EFE9]/70 md:flex">
            <a href="#darkroom" className="hover:text-[#D49B54]">
              Gallery Tone
            </a>
            <a href="#offerings" className="hover:text-[#D49B54]">
              Weddings &amp; Tuition
            </a>
            <a href="#book" className="hover:text-[#D49B54]">
              Enquire
            </a>
          </nav>

          <a
            href="#book"
            className="rounded-full bg-[#D49B54] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-[#111513] transition hover:bg-[#e5b06b]"
          >
            Check Date
          </a>
        </div>
      </header>

      {/* Connemara Coastline Hero */}
      <section ref={heroRef} className="relative overflow-hidden pt-14 pb-20 lg:pt-20 lg:pb-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#7C9A82]/35 bg-[#7C9A82]/10 px-4 py-1.5 text-xs text-[#9DC0A3]">
            <Star className="h-3.5 w-3.5 fill-[#D49B54] text-[#D49B54]" />
            <span>5.0★ · 66 Verified Google Reviews in Co. Galway</span>
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: EASE }}
            className="font-serif mt-6 max-w-4xl text-5xl leading-[1.02] font-normal sm:text-7xl"
          >
            Honest Irish wedding stories under{" "}
            <span className="italic text-[#D49B54]">wild Atlantic skies</span>.
          </motion.h1>

          <div className="mt-8 grid items-end gap-8 lg:grid-cols-12">
            <p className="text-base leading-relaxed text-[#F2EFE9]/75 lg:col-span-6">
              Based in Oughterard at the gateway to Connemara. Calm, unposed
              documentary wedding photography across Galway, the West of
              Ireland, and destination elopements — plus one-to-one photography
              tuition.
            </p>
            <div className="flex flex-wrap gap-4 lg:col-span-6 lg:justify-end">
              <a
                href="#book"
                className="group inline-flex items-center gap-2 rounded-full bg-[#D49B54] px-7 py-4 text-xs font-bold uppercase tracking-[0.16em] text-[#111513] transition hover:bg-[#e5b06b]"
              >
                Check Wedding Availability
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href="https://instagram.com/gerardconneelyphotography"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-4 text-xs font-semibold uppercase tracking-[0.14em] hover:border-[#D49B54]"
              >
                <Camera className="h-4 w-4 text-[#D49B54]" /> @gerardconneelyphotography
              </a>
            </div>
          </div>

          <div className="mt-12 overflow-hidden rounded-[2rem] border border-white/10 shadow-2xl">
            <motion.img
              style={{ y: imgY }}
              src="/images/gerard-hero.jpg"
              alt="Wedding couple on the windswept Connemara coastline in Galway"
              className={`aspect-[21/9] w-full scale-105 object-cover transition duration-700 ${
                monoMode ? "grayscale contrast-125" : ""
              }`}
            />
          </div>
        </div>
      </section>

      {/* Interactive Colour vs Leica Monochrome Toggle */}
      <section id="darkroom" className="border-y border-white/10 bg-[#171D1A] py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#7C9A82]">
                Timeless Irish Documentary
              </span>
              <h2 className="font-serif mt-3 text-4xl font-normal sm:text-5xl">
                Every gallery delivered in rich Atlantic colour &amp; classic
                monochrome.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#F2EFE9]/75">
                Toggle the preview to see how unposed Galway street moments and
                coastal portraits hold their emotional weight in timeless black
                and white.
              </p>

              <div className="mt-7 inline-flex rounded-full border border-white/15 bg-[#111513] p-1.5">
                <button
                  onClick={() => setMonoMode(false)}
                  className={`rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] transition ${
                    !monoMode
                      ? "bg-[#D49B54] text-[#111513]"
                      : "text-white/65 hover:text-white"
                  }`}
                >
                  Atlantic Colour
                </button>
                <button
                  onClick={() => setMonoMode(true)}
                  className={`rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] transition ${
                    monoMode
                      ? "bg-[#F2EFE9] text-[#111513]"
                      : "text-white/65 hover:text-white"
                  }`}
                >
                  Monochrome Grain
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-[2rem] border border-white/10">
                <img
                  src="/images/gerard-editorial.jpg"
                  alt="Candid documentary wedding couple walking on cobbled Galway street"
                  className={`aspect-[4/3] w-full object-cover transition duration-700 ${
                    monoMode ? "grayscale contrast-125" : "sepia-[0.08]"
                  }`}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Weddings vs Photography Tuition */}
      <section id="offerings" className="py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D49B54]">
                Two Crafts, One Eye
              </span>
              <h2 className="font-serif mt-2 text-4xl font-normal sm:text-5xl">
                Weddings &amp; West of Ireland Tuition
              </h2>
            </div>
            <div className="inline-flex rounded-full border border-white/15 bg-[#171D1A] p-1.5">
              <button
                onClick={() => setOffering("weddings")}
                className={`rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition ${
                  offering === "weddings"
                    ? "bg-[#7C9A82] text-[#111513]"
                    : "text-white/70"
                }`}
              >
                Weddings &amp; Elopements
              </button>
              <button
                onClick={() => setOffering("tuition")}
                className={`rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition ${
                  offering === "tuition"
                    ? "bg-[#7C9A82] text-[#111513]"
                    : "text-white/70"
                }`}
              >
                Photography Tuition
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={offering}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="mt-10 grid gap-6 md:grid-cols-3"
            >
              {(offering === "weddings"
                ? [
                    {
                      icon: Compass,
                      title: "Connemara & Wild Atlantic",
                      desc: "Intimate knowledge of Galway's lakes, coastal cliffs, and changing light so you get breathtaking frames in 20 minutes flat.",
                    },
                    {
                      icon: Camera,
                      title: "Calm, Unposed Presence",
                      desc: "66 five-star couples highlight the same thing: relaxed guidance that lets you stay with your guests instead of posing for hours.",
                    },
                    {
                      icon: Star,
                      title: "Full Day & Elopements",
                      desc: "From morning prep to the dance floor across Galway, Clare, Mayo, and destination weddings abroad.",
                    },
                  ]
                : [
                    {
                      icon: BookOpen,
                      title: "1-on-1 Camera Mastery",
                      desc: "Move off Auto mode for good. Practical field tuition covering exposure, composition, and natural light.",
                    },
                    {
                      icon: Compass,
                      title: "Connemara Landscape Walks",
                      desc: "Guided outdoor workshops around Oughterard, Lough Corrib, and the Wild Atlantic Way.",
                    },
                    {
                      icon: Camera,
                      title: "Post-Processing & Print",
                      desc: "Learn clean Lightroom colour grading, monochrome toning, and preparing photographs for gallery printing.",
                    },
                  ]
              ).map((c) => {
                const Icon = c.icon;
                return (
                  <div
                    key={c.title}
                    className="rounded-3xl border border-white/10 bg-[#171D1A] p-8"
                  >
                    <Icon className="h-5 w-5 text-[#D49B54]" />
                    <h3 className="font-serif mt-5 text-2xl">{c.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#F2EFE9]/70">
                      {c.desc}
                    </p>
                  </div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Contact */}
      <section id="book" className="border-t border-white/10 bg-[#171D1A] py-24">
        <div className="mx-auto max-w-4xl px-6 lg:px-10">
          <div className="rounded-[2rem] border border-[#D49B54]/25 bg-[#111513] p-8 sm:p-12">
            <div className="text-center">
              <span className="text-xs uppercase tracking-[0.22em] text-[#7C9A82]">
                Oughterard, Co. Galway · Ireland
              </span>
              <h2 className="font-serif mt-3 text-4xl font-normal">
                Check Your Date with Gerard
              </h2>
              <p className="mt-2 text-sm text-[#F2EFE9]/70">
                Direct mobile:{" "}
                <a href="tel:0876863360" className="text-[#D49B54] underline">
                  087 686 3360
                </a>
              </p>
            </div>

            {sent ? (
              <div className="mt-8 rounded-2xl border border-[#7C9A82]/35 bg-[#171D1A] p-8 text-center">
                <Check className="mx-auto h-9 w-9 text-[#D49B54]" />
                <h3 className="font-serif mt-3 text-3xl">
                  Thanks, {form.name}!
                </h3>
                <p className="mt-2 text-sm text-[#F2EFE9]/75">
                  Gerard will check availability and get back to you on{" "}
                  {form.phone}.
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
                className="mt-8 grid gap-5 sm:grid-cols-2"
              >
                <input
                  required
                  type="text"
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="rounded-xl border border-white/15 bg-[#171D1A] px-4 py-3.5 text-sm text-white outline-none focus:border-[#D49B54]"
                />
                <input
                  required
                  type="tel"
                  placeholder="Phone number"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="rounded-xl border border-white/15 bg-[#171D1A] px-4 py-3.5 text-sm text-white outline-none focus:border-[#D49B54]"
                />
                <input
                  type="date"
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  className="rounded-xl border border-white/15 bg-[#171D1A] px-4 py-3.5 text-sm text-white outline-none focus:border-[#D49B54] sm:col-span-2"
                />
                <button
                  type="submit"
                  className="rounded-full bg-[#D49B54] py-4 text-xs font-bold uppercase tracking-[0.18em] text-[#111513] transition hover:bg-[#e5b06b] sm:col-span-2"
                >
                  Send Enquiry to Gerard
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 py-8 text-xs text-[#F2EFE9]/45">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 sm:flex-row lg:px-10">
          <p>© {new Date().getFullYear()} Gerard Conneely Photography · Galway</p>
          <p className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1">
              <Phone className="h-3.5 w-3.5 text-[#D49B54]" /> 087 686 3360
            </span>
            <span>@gerardconneelyphotography</span>
          </p>
        </div>
      </footer>
    </div>
  );
}
