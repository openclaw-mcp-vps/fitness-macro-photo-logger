import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'MacroSnap – Log Macros by Photographing Your Meals',
  description: 'AI-powered macro tracking. Snap a photo of your meal and instantly get protein, carbs, fat, and calorie estimates. Built for serious fitness enthusiasts.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="ac30bbf4-39b6-42ce-a45c-90a6771974ec"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
