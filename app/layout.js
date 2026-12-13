import { Montserrat } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ThemeProvider } from "@/context/ThemeContext";
import { navLinks } from "@/data/navLinks";
import { profile } from "@/data/profile";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

export const metadata = {
  title: {
    default: `${profile.fullName} | Portfolio`,
    template: `%s | ${profile.fullName}`,
  },
  description: `Portfolio of ${profile.fullName}, ${profile.role} from ${profile.location}.`,
};

// Applies the saved theme before the page paints, so there is no flash of the wrong theme.
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"){document.documentElement.classList.add("dark")}}catch(e){document.documentElement.classList.add("dark")}})();`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${montserrat.variable} antialiased`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-screen flex-col bg-zinc-100 font-sans text-zinc-800 dark:bg-[#1b1b1d] dark:text-zinc-100">
        {/* Fixed star layer behind all content */}
        <div aria-hidden="true" className="starfield animate-twinkle pointer-events-none fixed inset-0 -z-0" />
        <ThemeProvider>
          <Navbar links={navLinks} />
          <main className="relative flex-1">{children}</main>
          <Footer
            name={profile.fullName}
            email={profile.email}
            github={profile.github}
            year={profile.copyrightYear}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
