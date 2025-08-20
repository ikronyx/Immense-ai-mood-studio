export type Mood = 'calm' | 'happy' | 'sad' | 'angry' | 'romantic' | 'energetic' | 'mysterious' | 'anxious' | 'hopeful';

export function detectMood(text: string): Mood {
  const t = text.toLowerCase();
  const table: Array<[Mood, RegExp]> = [
    ['happy', /(happy|joy|excited|grateful|cheer|delight|sunny|smile)/],
    ['sad', /(sad|down|blue|lonely|heartbroken|cry|tears|hurt)/],
    ['angry', /(angry|mad|rage|furious|irritated|annoyed|frustrated)/],
    ['romantic', /(love|romance|tender|affection|kiss|date|sweet)/],
    ['energetic', /(energy|hype|pump|dance|power|drive|focus|motivated)/],
    ['mysterious', /(mystery|dark|noir|enigmatic|shadow|unknown|fog)/],
    ['anxious', /(anxious|nervous|worry|panic|scared|fear)/],
    ['hopeful', /(hope|optimistic|bright|future|possible|believe)/],
    ['calm', /(calm|peace|relax|serene|quiet|still|chill)/],
  ];
  for (const [m, r] of table) if (r.test(t)) return m;
  return 'calm';
}
