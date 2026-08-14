import type { Metadata } from "next";
import Link from "next/link";
import "@fontsource-variable/fraunces";
import "@fontsource-variable/sora";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Project Lab",
    template: "%s · Project Lab",
  },
  description:
    "I turn random ideas into real products. Small experiments. Real users. Fast learning.",
  openGraph: {
    title: "Project Lab",
    description:
      "A public experiment factory for tiny, fun, useful web apps.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Project Lab",
    description: "I turn random ideas into real products.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col antialiased">
        <header className="lab-shell">
          <nav className="lab-nav" aria-label="Primary">
            <Link href="/" className="lab-brand">
              Project Lab
            </Link>
            <div className="lab-nav-links">
              <Link href="/experiments">Experiments</Link>
              <Link href="/ideas">Ideas</Link>
              <Link href="/about">About</Link>
            </div>
          </nav>
        </header>
        <main className="lab-shell flex-1">{children}</main>
        <footer className="lab-shell lab-footer">
          Build small. Launch small. Learn fast. Kill what doesn’t work.
        </footer>
      </body>
    </html>
  );
}
