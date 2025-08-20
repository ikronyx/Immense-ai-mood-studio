'use client';
import { useEffect, useRef, useState } from 'react';

type Params = {
  patch: 'rain' | 'ocean' | 'city' | 'space';
  gain: number;
  noiseColor: 'pink' | 'brown';
  lfoRate: number;
};

export default function MoodSoundsPage() {
  const [text, setText] = useState('Rainy night in Tokyo but hopeful');
  const [params, setParams] = useState<Params | null>(null);
  const [mood, setMood] = useState<string>('—');
  const audioCtxRef = useRef<AudioContext | null>(null);
  const nodesRef = useRef<{gain?: GainNode, noise?: AudioBufferSourceNode, lfo?: OscillatorNode, lfoGain?: GainNode}>({});

  async function generate() {
    const r = await fetch('/api/mood-to-sounds', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({ text })
    });
    const data = await r.json();
    setMood(data.mood);
    setParams(data.params);
  }

  function stopAudio() {
    const ctx = audioCtxRef.current;
    if (!ctx) return;
    Object.values(nodesRef.current).forEach(n => n?.disconnect());
    nodesRef.current = {};
  }

  async function playAudio(p: Params) {
    stopAudio();
    const ctx = audioCtxRef.current ?? new (window.AudioContext || (window as any).webkitAudioContext)();
    audioCtxRef.current = ctx;

    const bufferSize = 2 * ctx.sampleRate;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      const prev = i > 0 ? data[i - 1] : 0;
      data[i] = p.noiseColor === 'pink' ? (0.97 * prev + 0.03 * white) : (0.99 * prev + 0.01 * white);
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = p.patch === 'space' ? 400 : p.patch === 'city' ? 1500 : 800;

    const lfo = ctx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.value = p.lfoRate;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = p.patch === 'city' ? 800 : 400;
    lfo.connect(lfoGain).connect(filter.frequency);

    const gain = ctx.createGain();
    gain.gain.value = p.gain;

    noise.connect(filter).connect(gain).connect(ctx.destination);
    noise.start();
    lfo.start();

    nodesRef.current = { gain, noise, lfo, lfoGain };
  }

  useEffect(() => {
    if (params) playAudio(params);
    return () => stopAudio();
  }, [params]);

  return (
    <div className="grid gap-6">
      <div className="bg-white rounded-2xl shadow-soft border border-gray-200 p-6">
        <label className="text-sm font-medium text-gray-700">Describe a mood or scene</label>
        <textarea
          className="mt-2 w-full rounded-xl border border-gray-300 p-3 text-sm shadow-inner focus:outline-none focus:ring-2 focus:ring-blue-400"
          rows={3}
          value={text}
          onChange={e => setText(e.target.value)}
        />
        <div className="mt-4 flex gap-3">
          <button className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-500 text-white text-sm font-medium shadow-md hover:opacity-90 transition" onClick={generate}>
            🎵 Generate Soundscape
          </button>
          <button className="px-4 py-2 rounded-xl bg-gray-100 text-gray-700 text-sm font-medium shadow hover:bg-gray-200 transition" onClick={stopAudio}>
            ⏹ Stop
          </button>
        </div>
      </div>

      {params && (
        <div className="bg-white rounded-2xl shadow-soft border border-gray-200 p-6">
          <div className="text-sm text-gray-600">
            Detected mood: <span className="font-medium text-gray-800">{mood}</span>
          </div>
          <div className="mt-2 text-xs text-gray-500">
            Patch: <span className="font-medium">{params.patch}</span> • Noise: <span className="font-medium">{params.noiseColor}</span> • LFO: <span className="font-medium">{params.lfoRate} Hz</span>
          </div>
          <p className="mt-4 text-gray-600 text-sm">
            💡 Tip: Keep this tab active to hear the loop. Adjust system volume for comfort.
          </p>
        </div>
      )}
    </div>
  );
}
