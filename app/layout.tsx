import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "PostOptimizer – Schedule Posts at Peak Engagement Times",
  description: "Analyze follower activity patterns and auto-schedule posts for maximum engagement across all your social platforms."
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="1742bb22-fe5a-4670-b280-ea37a3567a1f"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
