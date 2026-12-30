import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { interests, profile } from "@/data/profile";
import { social, socialLinks } from "@/data/social-links";
import { siteUrl } from "@/lib/site";
import { Backdrop } from "@/components/canvas/backdrop";
import { Field } from "@/components/canvas/field";
import { LightboxHost } from "@/components/interactive/lightbox-host";
import { PaletteHost } from "@/components/interactive/palette-host";
import { Navigation } from "@/components/layout/navigation";
import { MotionProvider } from "@/components/shared/motion-provider";
import { PageEffects } from "@/components/shared/page-effects";
import "./globals.css";

/** One family. Its width axis (75 to 125%) carries the hierarchy. */
const monaSans = localFont({
  src: "./fonts/mona-sans-latin.woff2",
  variable: "--font-mona",
  weight: "200 900",
  declarations: [{ prop: "font-stretch", value: "75% 125%" }],
});

/** Only used for small technical details, so it never delays first paint. */
const geistMono = localFont({
  src: "../node_modules/geist/dist/fonts/geist-mono/GeistMono-Variable.woff2",
  variable: "--font-geist-mono",
  weight: "100 900",
  preload: false,
});

const title = profile.name + " | Computer Engineering & AI";
const description =
  "Computer Engineering undergraduate at KDU building with Linux, cloud infrastructure, automation, data engineering and AI. Projects, certifications, writing and community work.";

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: { default: title, template: "%s | " + profile.name },
  description,
  authors: [{ name: profile.name, url: social.github }],
  openGraph: { type: "website", siteName: profile.name, title, description },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  themeColor: "#060807",
  colorScheme: "dark",
};

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  description: profile.about,
  affiliation: {
    "@type": "CollegeOrUniversity",
    name: profile.university,
  },
  jobTitle: profile.role,
  knowsAbout: interests,
  sameAs: socialLinks.map((link) => link.href),
  ...(siteUrl && { url: siteUrl }),
};

/**
 * Runs before first paint. Marks that JavaScript works, so reveals may hide
 * content, and undoes that if the app never hydrates.
 */
const boot = `(function(d){d.dataset.js="";setTimeout(function(){if(!("hydrated" in d.dataset))delete d.dataset.js},6000)})(document.documentElement)`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${monaSans.variable} ${geistMono.variable}`}
    >
      <body>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(person).replace(/</g, "\\u003c"),
          }}
        />
        <Backdrop />
        <Field />
        <MotionProvider>
          <Navigation />
          {children}
          <LightboxHost />
        </MotionProvider>
        <PaletteHost />
        <PageEffects />
      </body>
    </html>
  );
}
