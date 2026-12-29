import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vadde Uday Kumar — Data Analyst Portfolio",
  description:
    "Data Analyst skilled in SQL, Microsoft Excel, Power BI, and Python (Pandas, NumPy). Based in Hyderabad, India. Turning raw data into clear dashboards and reports.",
  keywords: [
    "Vadde Uday Kumar",
    "Data Analyst",
    "SQL",
    "Power BI",
    "Microsoft Excel",
    "Python",
    "Pandas",
    "NumPy",
    "Hyderabad",
    "Portfolio",
  ],
  openGraph: {
    title: "Vadde Uday Kumar — Data Analyst Portfolio",
    description:
      "Interactive Data Analyst portfolio highlighting Power BI dashboards, SQL skills, Python projects, education, and certifications.",
    type: "website",
  },
};

const themeInitScript = `
(function () {
  try {
    var stored = localStorage.getItem('theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (stored === 'dark' || (!stored && true) || (stored === 'system' && prefersDark)) {
      if (stored !== 'light') {
        document.documentElement.classList.add('dark');
      }
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
