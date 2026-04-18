import type { Metadata } from "next"
import { Geist_Mono, Inter, Playfair_Display } from "next/font/google"

import "./globals.css"
import { Footer15 } from "@/components/footer15"
import { Navbar33 } from "@/components/navbar33"
import { ThemeProvider } from "@/components/theme-provider"
import { TopBar } from "@/components/top-bar"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: {
    default: "Conference.care — Connected Care. Better Care.",
    template: "%s | Conference.care",
  },
  description:
    "Conference.care connects GPs, specialists, and allied health professionals through Medicare-funded case conferences. Completely free for GPs and specialists.",
  metadataBase: new URL("https://conference.care"),
}

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" })

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  style: ["normal", "italic"],
  weight: ["400", "500", "600", "700"],
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        fontMono.variable,
        playfair.variable,
        "font-sans",
        inter.variable
      )}
    >
      <body>
        <ThemeProvider>
          <TopBar />
          <div className="relative">
            <Navbar33 />
            {children}
          </div>
          <Footer15 />
        </ThemeProvider>
      </body>
    </html>
  )
}
