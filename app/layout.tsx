import "./globals.css";

export const metadata = {
  title: "AI Mood Studio",
  description: "Turn moods into palettes, sounds, and posters.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
