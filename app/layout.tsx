import type { Metadata, Viewport } from "next"
import { Outfit, JetBrains_Mono } from "next/font/google"
import "./globals.css"

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
})

export const metadata: Metadata = {
  title: "Dhananjay Tyagi - Product & AI",
  description:
    "Dhananjay Tyagi - Product Manager | Building with AI Agents, RAGs & n8n | SQL • Product Analytics • BRD/PRD | Google APM Shortlisted | McKinsey Forward Learner",
  openGraph: {
    title: "Dhananjay Tyagi - Product & AI",
    description: "Product Manager | AI, Data & UX | Google APM Shortlisted | McKinsey Forward Learner",
  },
  twitter: {
    card: "summary_large_image",
  },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${jetbrainsMono.variable}`}>
      <head>
        <link
          rel="icon"
          href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>👋</text></svg>"
        />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
