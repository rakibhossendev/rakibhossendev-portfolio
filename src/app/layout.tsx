import type { Metadata } from "next"
import { Inter, Montserrat, JetBrains_Mono } from "next/font/google"
import "./globals.css"
import { personal } from "@/src/data/personal"
import { CustomCursor } from "@/src/components/animations/CustomCursor"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://rakibhossen.dev"),
  title: {
    default: `${personal.name} — ${personal.role}`,
    template: `%s | ${personal.name}`,
  },
  description: personal.shortBio,
  keywords: [
    "Full Stack Developer",
    "Software Engineer",
    "TypeScript",
    "Next.js",
    "Node.js",
    "Python",
    "Flask",
    "MongoDB",
    "MongoDB Atlas",
    "MySQL",
    "Bangladesh Developer",
    "Rakib Hossen",
  ],
  authors: [{ name: personal.name }],
  creator: personal.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://rakibhossen.dev",
    title: `${personal.name} — ${personal.role}`,
    description: personal.shortBio,
    siteName: `${personal.name} Portfolio`,
    images: [
      {
        url: personal.profileImage,
        width: 1200,
        height: 630,
        alt: `${personal.name} — ${personal.role}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${personal.name} — ${personal.role}`,
    description: personal.shortBio,
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${montserrat.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-[var(--bg)] text-[var(--text-primary)] antialiased">
        <CustomCursor />
        {children}
      </body>
    </html>
  )
}
