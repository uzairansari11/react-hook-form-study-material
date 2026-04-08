import { Noto_Sans, Noto_Sans_Mono } from "next/font/google"
import "./globals.css"
import { Navigation } from "@/components/layout/Navigation"
import { Toaster } from "@/components/ui/sonner"

const notoSans = Noto_Sans({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
})

const notoMono = Noto_Sans_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
})

export const metadata = {
  title: "React Hook Form — Complete Tutorial",
  description:
    "A production-grade Next.js playground covering every React Hook Form feature: validation, arrays, multi-step forms, localStorage persistence, and custom RHF components.",
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={`${notoSans.variable} ${notoMono.variable} antialiased`}>
        <div className="flex h-screen overflow-hidden bg-background">
          <Navigation />
          <div className="flex flex-1 flex-col overflow-hidden pt-14 md:pt-0">
            {children}
          </div>
        </div>
        <Toaster position="top-right" richColors />
      </body>
    </html>
  )
}
