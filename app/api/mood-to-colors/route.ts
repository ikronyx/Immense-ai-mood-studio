import { NextResponse } from 'next/server';
import { detectMood, Mood } from '../../../lib/mood';

function paletteForMood(mood: Mood) {
  const hueMap: Record<Mood, number> = {
    calm: 200, happy: 45, sad: 220, angry: 0, romantic: 340, energetic: 120, mysterious: 260, anxious: 15, hopeful: 160,
  };
  const h = hueMap[mood] ?? 200;
  const colors = [0.15, 0.3, 0.45, 0.6, 0.75].map((l, i) => `hsl(${h} ${40 + i*8}% ${l*100}%)`);
  return colors;
}

export async function POST(req: Request) {
  const { text } = await req.json();
  const mood = detectMood(text || '');
  const colors = paletteForMood(mood);
  return NextResponse.json({ mood, colors });
}
