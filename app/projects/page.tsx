import type { Metadata } from "next";
import PageHero from "../components/PageHero";
import ProjectsContent from "./ProjectsContent";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "A selection of Fuji Fenix vertical transportation projects — high-rise towers, retail complexes, executive towers, and luxury residences.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="OUR PROJECTS"
        title={["FEATURED", "PROJECTS"]}
        highlight="PROJECTS"
        description="A selection of vertical transportation installations across residential, commercial, healthcare, and infrastructure projects."
        image="/building-exterior.jpg"
        breadcrumb="PROJECTS"
      />
      <ProjectsContent />
    </>
  );
}
