import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "What Project Lab is and how experiments get built.",
};

export default function AboutPage() {
  return (
    <section className="lab-section" style={{ borderTop: "none", paddingTop: "1.5rem" }}>
      <h1 style={{ fontFamily: "var(--lab-font-display)", fontSize: "2rem" }}>
        About the Lab
      </h1>
      <p style={{ color: "var(--lab-muted)", maxWidth: "52ch", lineHeight: 1.6 }}>
        Project Lab is a public experiment factory. Ideas become tiny products,
        products meet real users, and weak ideas get archived without drama.
        AI helps ship faster — it is not the brand.
      </p>
      <ul style={{ color: "var(--lab-ink)", lineHeight: 1.8, paddingLeft: "1.2rem" }}>
        <li>Ship over perfection</li>
        <li>Validate before scaling</li>
        <li>Honest scarcity, optional monetization</li>
        <li>Every experiment needs a kill condition</li>
      </ul>
    </section>
  );
}
