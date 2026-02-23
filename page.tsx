"use client";
import React from "react";
import { motion } from "framer-motion";
import { Mic, Users, Film, Mail } from "lucide-react";

export default function FMDubWebsite() {
  return (
    <div className="bg-gradient-to-b from-orange-500 to-orange-600 border border-orange-700 rounded-2xl shadow-lg p-6 text-center text-white">
      
      {/* هدر */}
      <section className="flex flex-col items-center justify-center text-center py-24 px-6">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-extrabold mb-6"
        >
          FMDub
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-lg md:text-xl text-zinc-300 max-w-2xl"
        >
          گروه حرفه‌ای دوبله انیمیشن — کیفیت سینمایی، صداگذاری خلاقانه و تجربه‌ای متفاوت
        </motion.p>
        <button className="mt-8 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-2xl">
          همکاری با ما
        </button>
      </section>

      {/* خدمات / کارت‌ها */}
      <section className="py-20 px-6 max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl shadow-lg p-6 text-center">
          <Mic size={40} className="mx-auto mb-4" />
          <h3 className="text-2xl font-bold mb-2">دوبله حرفه‌ای</h3>
          <p className="text-zinc-400">
            دوبله انواع انیمیشن با گویندگان حرفه‌ای و تجهیزات استودیویی پیشرفته.
          </p>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl shadow-lg p-6 text-center">
          <Film size={40} className="mx-auto mb-4" />
          <h3 className="text-2xl font-bold mb-2">صداگذاری و میکس</h3>
          <p className="text-zinc-400">
            میکس و مسترینگ حرفه‌ای برای خلق تجربه‌ای جذاب و باکیفیت.
          </p>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl shadow-lg p-6 text-center">
          <Users size={40} className="mx-auto mb-4" />
          <h3 className="text-2xl font-bold mb-2">تیم خلاق</h3>
          <p className="text-zinc-400">
            تیمی متشکل از گویندگان، تدوین‌گران و متخصصان صدا.
          </p>
        </div>
      </section>

      {/* درباره ما */}
      <section className="py-20 px-6 bg-zinc-950 text-center">
        <h2 className="text-4xl font-bold mb-6">درباره ما</h2>
        <p className="text-zinc-400 max-w-3xl mx-auto leading-8">
          FMDub با هدف ارائه دوبله‌ای حرفه‌ای و متفاوت در حوزه انیمیشن فعالیت خود را آغاز کرده است.
          ما باور داریم صدا می‌تواند جان تازه‌ای به تصویر ببخشد.
        </p>
      </section>

      {/* تماس با ما */}
      <section className="py-20 px-6 text-center">
        <h2 className="text-4xl font-bold mb-8">تماس با ما</h2>
        <button className="text-lg mt-4 bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-4 rounded-2xl inline-flex items-center gap-2">
          <Mail size={20} />
          ارسال پیام
        </button>
      </section>

      {/* فوتر */}
      <footer className="py-8 text-center text-zinc-500 text-sm">
        © {new Date().getFullYear()} FMDub - تمامی حقوق محفوظ است.
      </footer>
    </div>
  );
}