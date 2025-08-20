'use client';
import { useEffect, useState } from 'react';

export default function MoodQuotesPage() {
  const [text, setText] = useState('Feeling lost but hopeful');
  const [quote, setQuote] = useState<string>('');
  const [mood, setMood] = useState<string>('—');

  async function generate() {
    const r = await fetch('/api/mood-to-quotes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text }),
    });
    const data = await r.json();
    setMood(data.mood);
    setQuote(data.quote);
  }

  function downloadPoster() {
    const canvas = document.createElement('canvas');
    const width = 1200,
      height = 1600;
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d')!;
    const g = ctx.createLinearGradient(0, 0, width, height);
    g.addColorStop(0, '#e3f2fd');
    g.addColorStop(1, '#fce4ec');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = '#111827';
    ctx.font = 'bold 64px ui-sans-serif, system-ui';
    ctx.fillText('AI Mood Studio', 64, 120);
    const lines = wrapText(
      ctx,
      `“${quote || 'Your quote will appear here.'}”`,
      width - 128,
      '48px ui-sans-serif, system-ui'
    );
    ctx.font = '48px ui-sans-serif, system-ui';
    let y = 400;
    for (const line of lines) {
      ctx.fillText(line, 64, y);
      y += 64;
    }
    ctx.font = 'bold 40px ui-sans-serif, system-ui';
    ctx.fillText(`#${mood}`, 64, y + 40);
    const url = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = url;
    a.download = 'quote-poster.png';
    a.click();
  }

  function wrapText(
    ctx: CanvasRenderingContext2D,
    text: string,
    maxWidth: number,
    font: string
  ) {
    ctx.font = font;
    const words = text.split(' ');
    const lines: string[] = [];
    let current = '';
    for (const w of words) {
      const test = current ? current + ' ' + w : w;
      if (ctx.measureText(test).width < maxWidth) current = test;
      else {
        lines.push(current);
        current = w;
      }
    }
    if (current) lines.push(current);
    return lines;
  }

  useEffect(() => {
    generate();
  }, []);

  return (
    <div className="grid gap-6">
      {/* Input Card */}
      <div className="card bg-white p-6 rounded-2xl shadow-soft">
        <label className="text-sm font-medium text-gray-700">
          Describe your mood
        </label>
        <textarea
          className="mt-2 w-full rounded-xl border border-gray-300 p-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-pink-400"
          rows={3}
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <div className="mt-4 flex gap-3">
          <button
            className="btn px-4 py-2 rounded-xl text-white font-medium bg-gradient-to-r from-pink-500 to-indigo-500 shadow-md hover:opacity-90 transition"
            onClick={generate}
          >
            Generate Quote
          </button>
          <button
            className="btn px-4 py-2 rounded-xl text-white font-medium bg-gradient-to-r from-indigo-500 to-pink-500 shadow-md hover:opacity-90 transition"
            onClick={downloadPoster}
          >
            Download Poster
          </button>
        </div>
      </div>

      {/* Quote Display */}
      <div className="card bg-white p-8 rounded-2xl shadow-soft text-center">
        <div className="text-sm text-gray-600 mb-3">
          Detected mood: <span className="font-semibold">#{mood}</span>
        </div>
        <blockquote className="text-2xl md:text-3xl leading-snug font-medium text-gray-800 italic">
          &ldquo;{quote || 'Your quote will appear here.'}&rdquo;
        </blockquote>
      </div>
    </div>
  );
}
