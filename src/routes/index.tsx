import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { Academics } from "@/components/Academics";
import { Resume } from "@/components/Resume";
import { Certificates } from "@/components/Certificates";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Cursor } from "@/components/Cursor";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Francis Vinoth — Creative Developer, Editor & Designer" },
      {
        name: "description",
        content:
          "Portfolio of Francis Vinoth — a creative-tech student crafting cinematic digital experiences across code, video, and design.",
      },
      { property: "og:title", content: "Francis Vinoth — Creative Developer" },
      { property: "og:description", content: "Code. Motion. Design. A cinematic creative-tech portfolio." },
    ],
  }),
});

function Index() {
  return (
    <main className="relative">
      <Cursor />
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Academics />
      <Resume />
      <Certificates />
      <Contact />
      <Footer />
    </main>
  );
}
