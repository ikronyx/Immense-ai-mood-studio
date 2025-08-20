import { NextResponse } from 'next/server';
import { detectMood, Mood } from '../../../lib/mood';

type Patch = 'rain' | 'ocean' | 'city' | 'space';

function patchForMood(mood: Mood): Patch {
  switch (mood) {
    case 'calm': return 'ocean';
    case 'happy': return 'city';
    case 'sad': return 'rain';
    case 'angry': return 'space';
    case 'romantic': return 'ocean';
    case 'energetic': return 'city';
    case 'mysterious': return 'space';
    case 'anxious': return 'rain';
    case 'hopeful': return 'city';
    default: return 'ocean';
  }
}

export async function POST(req: Request) {
  const { text } = await req.json();
  const mood = detectMood(text || '');
  const patch = patchForMood(mood);
  const params = {
    patch,
    gain: patch === 'space' ? 0.15 : 0.25,
    noiseColor: patch === 'rain' ? 'pink' : 'brown',
    lfoRate: patch === 'city' ? 0.2 : 0.1
  };
  return NextResponse.json({ mood, params });
}
