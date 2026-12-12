import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { Experience } from "@/components/Experience";
import { Academics } from "@/components/Academics";
import { Resume } from "@/components/Resume";
import { Certificates } from "@/components/Certificates";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Cursor } from "@/components/Cursor";
import { Background3D } from "@/components/Background3D";
import { contact, education, profile, siteUrl, skills } from "@/data/site";

const title = `${profile.name} — ${profile.jobTitle} | Portfolio`;
const url = `${siteUrl}/`;
const image = `${siteUrl}/og-image.jpg`;

// Structured data so Google understands who this page is about.
const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  alternateName: profile.fullName,
  jobTitle: profile.jobTitle,
  description: profile.description,
  url,
  image,
  email: `mailto:${contact.email}`,
  sameAs: [contact.github, contact.instagram, contact.linkedin],
  knowsAbout: [...skills.technical, ...skills.creative],
  alumniOf: education
    .filter((e) => !e.period.includes("Present"))
    .map((e) => ({ "@type": "EducationalOrganization", name: e.place })),
  affiliation: education
    .filter((e) => e.period.includes("Present"))
    .map((e) => ({ "@type": "CollegeOrUniversity", name: e.place })),
};

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title },
      { name: "description", content: profile.description },
      { name: "author", content: profile.name },
      { name: "robots", content: "index, follow" },
      { property: "og:type", content: "profile" },
      { property: "og:site_name", content: profile.name },
      { property: "og:title", content: title },
      { property: "og:description", content: profile.description },
      { property: "og:url", content: url },
      { property: "og:image", content: image },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: profile.description },
      { name: "twitter:image", content: image },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(personSchema) }],
  }),
});

function Index() {
  return (
    <main className="relative">
      <Background3D />
      <Cursor />
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Academics />
      <Resume />
      <Certificates />
      <Contact />
      <Footer />
    </main>
  );
}
