import "./globals.css";
import { JetBrains_Mono } from "next/font/google";

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "700"],
});

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${jetbrainsMono.className}`}>
      <head>
        <title>Pedro&apos;s Portfolio</title>
        <meta name="description" content="Pedro Boudoux's Portfolio" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </head>

      <body className="bg-[#282828] text-[#ebdbb2]" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
