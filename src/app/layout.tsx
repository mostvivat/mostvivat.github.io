import type { Metadata } from "next";
import localFont from "next/font/local";
import { Header } from "@/components/header";
import { SocialLinks } from "@/components/contact";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import "./globals.css";

const inter = localFont({
  src: "../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  weight: "100 900", display: "swap", variable: "--sans",
});

const title = profile.name + " — " + profile.role;
export const metadata: Metadata = {
  metadataBase: new URL(profile.site),
  title: { default: title, template: "%s · " + profile.name },
  description: profile.intro,
  authors: [{ name: profile.name }],
  openGraph: {
    title, description: profile.intro, url: "/", type: "website", siteName: profile.name,
    images: [{ url: "/images/overview.png", width: 1200, height: 630, alt: title }],
  },
  twitter: { card: "summary_large_image", title, description: profile.intro, images: ["/images/overview.png"] },
};

const themeScript = 'try{document.documentElement.dataset.theme=localStorage.getItem("theme")==="light"?"light":"dark"}catch{}';

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="dark" data-scroll-behavior="smooth" className={inter.variable} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Header cases={projects.map(({ title, slug }) => ({ label: title, href: "/projects/" + slug + "/" }))} />
        {children}
        <footer>
          <div className="wrap flex flex-wrap items-center justify-between gap-4">
            <span>© {new Date().getUTCFullYear()} {profile.name}</span>
            <SocialLinks />
          </div>
        </footer>
      </body>
    </html>
  );
}
