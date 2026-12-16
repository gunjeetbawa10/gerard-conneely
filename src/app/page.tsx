"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function GerardConneelyMonograph() {
  const [bw, setBw] = useState(false);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", date: "" });

  return (
    <div className="min-h-screen bg-[#141413] text-[#EFECE6] selection:bg-[#B69564] selection:text-[#141413]">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#141413]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-5 text-[11px] uppercase tracking-[0.24em] lg:px-12">
          <a href="#">Gerard Conneely</a>
          <span className="hidden text-white/45 md:block">
            OUGHTERARD · CONNEMARA · GALWAY
          </span>
          <button
            onClick={() => setBw(!bw)}
            className="border-b border-[#B69564] pb-0.5 text-[#B69564] transition hover:text-white"
          >
            {bw ? "SWITCH TO COLOUR" : "SILVER-GELATIN B&W"}
          </button>
        </div>
      </header>

      {/* Split Leica Monograph Hero */}
      <section className="grid min-h-[88vh] lg:grid-cols-12">
        <div className="flex flex-col justify-between border-b border-white/10 px-6 py-14 lg:col-span-5 lg:border-r lg:border-b-0 lg:px-12 lg:py-20">
          <div className="text-[10px] uppercase tracking-[0.28em] text-[#B69564]">
            66 FIVE-STAR REVIEWS · WEST OF IRELAND
          </div>

          <div className="my-12">
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EASE }}
              className="font-serif text-5xl leading-[0.98] font-normal sm:text-6xl lg:text-7xl"
            >
              Quiet, unposed Irish{" "}
              <span className="italic text-[#B69564]">documentary</span>{" "}
              weddings.
            </motion.h1>
            <p className="mt-6 max-w-md text-sm leading-[1.8] text-[#EFECE6]/70">
              Rooted in Oughterard at the edge of Connemara. Photographing
              honest weddings, wild Atlantic landscapes, and teaching
              one-to-one photography across County Galway.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-8 text-[11px] uppercase tracking-[0.22em]">
            <a
              href="#contact"
              className="border-b border-[#EFECE6] pb-1 hover:border-[#B69564] hover:text-[#B69564]"
            >
              Check Your Date
            </a>
            <a
              href="https://instagram.com/gerardconneelyphotography"
              target="_blank"
              rel="noreferrer"
              className="text-white/55 hover:text-white"
            >
              @gerardconneelyphotography
            </a>
          </div>
        </div>

        <div className="relative min-h-[55vh] overflow-hidden bg-[#1D1D1B] lg:col-span-7">
          <img
            src="/images/gerard-hero.jpg"
            alt="Wedding couple on the Connemara coast in Galway"
            className={`h-full w-full object-cover transition duration-700 ${
              bw ? "grayscale contrast-125" : ""
            }`}
          />
          <span className="absolute right-6 bottom-5 bg-[#141413]/75 px-3 py-1.5 text-[10px] uppercase tracking-[0.24em] text-white/80 backdrop-blur-sm">
            PLATE 01 — CONNEMARA COASTLINE
          </span>
        </div>
      </section>

      {/* Contact Sheet Plates */}
      <section className="border-t border-white/10 py-24 lg:py-32">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="grid items-end gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <img
                src="/images/gerard-editorial.jpg"
                alt="Candid monochrome wedding couple in Galway streets"
                className={`aspect-[4/3] w-full object-cover transition duration-700 ${
                  bw ? "grayscale contrast-125" : ""
                }`}
              />
              <p className="mt-3 text-[10px] uppercase tracking-[0.24em] text-white/45">
                PLATE 02 — GALWAY CITY STREETS · CANDID DOCUMENTARY
              </p>
            </div>

            <div className="space-y-10 border-l border-white/12 pl-6 lg:col-span-5">
              <div>
                <span className="text-[10px] uppercase tracking-[0.26em] text-[#B69564]">
                  01 / WEDDINGS &amp; ELOPEMENTS
                </span>
                <p className="mt-3 text-sm leading-[1.8] text-white/70">
                  Full-day Galway, Mayo, Clare, and destination coverage. Calm
                  presence, natural West Coast light, and timeless colour +
                  monochrome galleries.
                </p>
              </div>
              <div className="border-t border-white/10 pt-8">
                <span className="text-[10px] uppercase tracking-[0.26em] text-[#B69564]">
                  02 / PHOTOGRAPHY TUITION
                </span>
                <p className="mt-3 text-sm leading-[1.8] text-white/70">
                  Practical one-to-one camera tuition and Connemara landscape
                  walks around Oughterard and Lough Corrib.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Minimal Contact */}
      <section id="contact" className="border-t border-white/10 bg-[#1B1B19] py-24">
        <div className="mx-auto max-w-3xl px-6">
          <p className="text-[10px] uppercase tracking-[0.26em] text-[#B69564]">
            OUGHTERARD, CO. GALWAY · 087 686 3360
          </p>
          <h2 className="font-serif mt-3 text-4xl font-normal sm:text-5xl">
            Enquire with Gerard.
          </h2>

          {sent ? (
            <p className="font-serif mt-8 border-t border-[#B69564] pt-6 text-2xl italic">
              Thank you, {form.name}. Gerard will call or text {form.phone} shortly.
            </p>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="mt-10 grid gap-8 sm:grid-cols-2"
            >
              <input
                required
                type="text"
                placeholder="Your name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="border-b border-white/25 bg-transparent pb-3 text-sm text-white outline-none focus:border-[#B69564]"
              />
              <input
                required
                type="tel"
                placeholder="Phone number"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="border-b border-white/25 bg-transparent pb-3 text-sm text-white outline-none focus:border-[#B69564]"
              />
              <input
                type="text"
                placeholder="Wedding date or tuition interest"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                className="border-b border-white/25 bg-transparent pb-3 text-sm text-white outline-none focus:border-[#B69564] sm:col-span-2"
              />
              <button
                type="submit"
                className="w-fit border border-[#EFECE6] bg-[#EFECE6] px-10 py-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#141413] transition hover:bg-transparent hover:text-[#EFECE6]"
              >
                Send Enquiry
              </button>
            </form>
          )}
        </div>
      </section>

      <footer className="border-t border-white/10 py-8 text-[10px] uppercase tracking-[0.24em] text-white/40">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-3 px-6 sm:flex-row lg:px-12">
          <span>© {new Date().getFullYear()} GERARD CONNEELY PHOTOGRAPHY</span>
          <span>087 686 3360 · @GERARDCONNEELYPHOTOGRAPHY</span>
        </div>
      </footer>
    </div>
  );
}
