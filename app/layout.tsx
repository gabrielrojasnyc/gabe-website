import type React from "react"
import type { Metadata } from "next"
import { Analytics } from "@vercel/analytics/next"
import { Geist, Geist_Mono } from "next/font/google"
import { site } from "@/lib/portfolio-content"
import "./globals.css"

const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" })
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" })

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: { title: site.title, description: site.description, url: site.url, siteName: site.name, type: "website", locale: "en_US", images: [{ url: "/portfolio-og.png", width: 1200, height: 630, alt: "Gabriel Rojas, enterprise AI, product and engineering leader" }] },
  twitter: { card: "summary_large_image", title: site.title, description: site.description, images: ["/portfolio-og.png"] },
  icons: { icon: "/icon.svg" },
}
export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {
  return <html lang="en"><body className={`${geist.variable} ${geistMono.variable}`}>{children}<Analytics /></body></html>
}
