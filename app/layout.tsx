import type React from "react"
import type { Metadata } from "next"
import { Playfair_Display, Lato } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
})
const lato = Lato({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
})

const title = "Corazón Verde - Crianza Natural de Pollos"
const description = "Crianza natural, sabor real. Pollos de calidad premium de producción artesanal y sustentable."

export const metadata: Metadata = {
  metadataBase: new URL("https://corazonverde.vercel.app"),
  title,
  description,
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: "/",
    siteName: "Corazón Verde",
    title,
    description,
    images: [{ url: "/og-image.jpg", width: 1280, height: 960, alt: "Pollos criados al aire libre en Corazón Verde" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image.jpg"],
  },
  icons: {
    icon: "https://i.ibb.co/0RwMVv7Z/granja-corazon-verde-removebg-preview.png",
    apple: "https://i.ibb.co/0RwMVv7Z/granja-corazon-verde-removebg-preview.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className={`${playfairDisplay.variable} ${lato.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
