'use client';
import { useState } from 'react';

export default function MoodColorsPage() {
  const [text, setText] = useState('I feel calm and hopeful today');
  const [colors, setColors] = useState<string[]>([]);
  const [mood, setMood] = useState<string>('—');
  const [gradient, setGradient] = useState<string>('');

  async function generate() {
    const r = await fetch('/api/mood-to-colors', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text }),
    });
    const data = await r.json();
    setMood(data.mood);
    setColors(data.colors);
    setGradient(`linear-gradient(135deg, ${data.colors[0]}, ${data.colors[4]})`);
  }

  function copyHex(c: string) {
    navigator.clipboard.writeText(c);
  }

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8">
      {/* Input card */}
      <div className="rounded-2xl bg-white/70 backdrop-blur-md shadow-lg border border-gray-200 p-6">
        <label className="block text-sm font-semibold text-gray-700">
          Describe your mood
        </label>
        <textarea
          className="mt-3 w-full rounded-xl border border-gray-300 bg-white/50 p-3 text-gray-800 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-300 transition"
          rows={3}
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button
          className="mt-4 w-full rounded-xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 px-4 py-3 font-medium text-white shadow-md hover:opacity-90 transition"
          onClick={generate}
        >
          🎨 Generate Palette
        </button>
      </div>

      {/* Results */}
      {colors.length > 0 && (
        <div className="rounded-2xl bg-white/70 backdrop-blur-md shadow-lg border border-gray-200 p-6">
          <div className="mb-4 text-sm text-gray-600">
            Detected mood:{' '}
            <span className="font-semibold text-gray-800">{mood}</span>
          </div>

          {/* Colors */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {colors.map((c, i) => (
              <button
                key={i}
                className="h-24 rounded-xl border shadow-md hover:scale-105 transition"
                style={{ background: c }}
                onClick={() => copyHex(c)}
                title={`Click to copy ${c}`}
              />
            ))}
          </div>

          {/* Gradient */}
          <div
            className="mt-8 h-40 w-full rounded-2xl border shadow-lg"
            style={{ backgroundImage: gradient }}
          />
        </div>
      )}
    </div>
  );
}
