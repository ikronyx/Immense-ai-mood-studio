import { NextResponse } from 'next/server';
import { detectMood, Mood } from '../../../lib/mood';

async function hfGenerate(prompt: string) {
  const apiKey = process.env.HUGGINGFACE_API_KEY;
  if (!apiKey) return null;
  try {
    const res = await fetch('https://api-inference.huggingface.co/models/gpt2', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ inputs: prompt, parameters: { max_new_tokens: 40, temperature: 0.8 } })
    });
    if (!res.ok) return null;
    const json = await res.json();
    const text = Array.isArray(json) ? json[0]?.generated_text : json?.generated_text;
    return (text || '').trim();
  } catch {
    return null;
  }
}

function fallbackQuote(mood: Mood, text: string) {
  const base: Record<Mood, string[]> = {
    calm: ["In the quiet, your strength returns.", "Breathe. The stillness is speaking for you."],
    happy: ["Let this light spill into everything you do.", "Joy is courage dressed in color."],
    sad: ["Even the heaviest clouds run out of rain.", "Your heart is learning a new shape."],
    angry: ["Turn the fire into fuel, not ash.", "Your voice can be fierce and kind."],
    romantic: ["Love writes letters in soft light.", "Two hearts, one steady horizon."],
    energetic: ["Momentum is a promise you keep to yourself.", "Make today run to your rhythm."],
    mysterious: ["Not all doors show their hinges.", "Walk softly—wonder is listening."],
    anxious: ["One small breath can move a mountain inside you.", "You are safe in this moment."],
    hopeful: ["Tomorrow is already rooting for you.", "The horizon is a quiet yes."],
  };
  const variants = base[mood];
  const pick = variants[Math.floor(Math.random()*variants.length)];
  return pick + (text ? " " : "");
}

export async function POST(req: Request) {
  const { text } = await req.json();
  const mood = detectMood(text || '');
  const prompt = `Write a short original motivational quote in one sentence for someone who feels ${mood}. Keep it under 18 words.`;
  const ai = await hfGenerate(prompt);
  const quote = ai && ai.length > 0 ? ai.split('\n')[0].slice(0, 140) : fallbackQuote(mood, text || '');
  return NextResponse.json({ mood, quote });
}
