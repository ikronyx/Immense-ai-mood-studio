"use client";

import { motion } from "framer-motion";
import { Palette, Music, Quote } from "lucide-react";

export default function Page() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-100 via-white to-indigo-200 flex flex-col items-center justify-center px-6 py-12">
      {/* Hero Section */}
      <div className="text-center max-w-2xl mb-14">
        <h1 className="text-5xl font-extrabold text-gray-900 mb-4">
          Welcome to <span className="text-indigo-600">AI Mood Studio</span>
        </h1>
        <p className="text-lg text-gray-600">
          Transform your feelings into <span className="font-semibold">colors</span>,{" "}
          <span className="font-semibold">soundscapes</span>, and{" "}
          <span className="font-semibold">inspiring posters</span>.  
        </p>
      </div>

      {/* Cards Grid */}
      <div className="grid gap-8 md:grid-cols-3 w-full max-w-6xl">
        {/* Card 1 */}
        <motion.a
          href="/mood-colors"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
          className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all p-8 border border-gray-200 hover:border-indigo-300 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-100 rounded-full blur-2xl opacity-30 group-hover:opacity-60 transition" />
          <Palette className="w-10 h-10 text-indigo-600 mb-6" />
          <h2 className="text-xl font-bold mb-3 text-gray-800 group-hover:text-indigo-600 transition-colors">
            Mood → Color Palette
          </h2>
          <p className="text-gray-600 text-sm leading-relaxed">
            Type a feeling or sentence, and generate a palette & gradient
            that matches your mood.
          </p>
        </motion.a>

        {/* Card 2 */}
        <motion.a
          href="/mood-sounds"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
          className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all p-8 border border-gray-200 hover:border-indigo-300 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-100 rounded-full blur-2xl opacity-30 group-hover:opacity-60 transition" />
          <Music className="w-10 h-10 text-indigo-600 mb-6" />
          <h2 className="text-xl font-bold mb-3 text-gray-800 group-hover:text-indigo-600 transition-colors">
            Mood → Soundscape
          </h2>
          <p className="text-gray-600 text-sm leading-relaxed">
            Generate immersive ambient loops — rain, ocean, city, or even space — all from your mood.
          </p>
        </motion.a>

        {/* Card 3 */}
        <motion.a
          href="/mood-quotes"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
          className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all p-8 border border-gray-200 hover:border-indigo-300 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-100 rounded-full blur-2xl opacity-30 group-hover:opacity-60 transition" />
          <Quote className="w-10 h-10 text-indigo-600 mb-6" />
          <h2 className="text-xl font-bold mb-3 text-gray-800 group-hover:text-indigo-600 transition-colors">
            Mood → Quote Poster
          </h2>
          <p className="text-gray-600 text-sm leading-relaxed">
            Create a personalized, shareable poster with a beautiful quote that
            matches your emotional vibe.
          </p>
        </motion.a>
      </div>
    </main>
  );
}
