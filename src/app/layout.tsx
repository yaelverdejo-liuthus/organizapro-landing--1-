// src/app/layout.tsx
import type React from "react"
import type { Metadata } from "next"
import { Inter, Manrope } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Analytics } from "@vercel/analytics/next"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
})

export const metadata: Metadata = {
  title: "OrganizaPro — Organiza tu vida sin fricción",
  description: "Calendario inteligente, listas colaborativas y recordatorios potentes en un solo lugar.",
  robots: "index,follow",
  openGraph: {
    title: "OrganizaPro — Organiza tu vida sin fricción",
    description: "Calendario inteligente, listas colaborativas y recordatorios potentes en un solo lugar.",
    type: "website",
    locale: "es_ES",
    images: [
      {
        url: "/organizapro-app-preview.jpg",
        width: 1200,
        height: 630,
        alt: "OrganizaPro - Organiza tu vida sin fricción",
      },
    ],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${inter.variable} ${manrope.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "OrganizaPro",
              url: "https://organizapro.com",
              logo: "https://organizapro.com/logo.png",
              sameAs: [
                "https://twitter.com/organizapro",
                "https://linkedin.com/company/organizapro",
              ],
            }),
          }}
        />
      </head>
      <body className="font-sans antialiased">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          {children}
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  )
}