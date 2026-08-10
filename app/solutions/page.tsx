import type { Metadata } from "next";
import PageHero from "../components/PageHero";
import SolutionsContent from "./SolutionsContent";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "Industry-specific vertical transportation solutions from Fuji Fenix — engineered for residential, commercial, healthcare, and infrastructure projects.",
};

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="INDUSTRY SOLUTIONS"
        title={["SOLUTIONS FOR", "EVERY SECTOR"]}
        highlight="EVERY SECTOR"
        description="From high-rise towers to shopping centers, villas to transit hubs, hospitals to dumb waiters — we have solutions for all your needs."
        image="/building-exterior.jpg"
        breadcrumb="SOLUTIONS"
      />
      <SolutionsContent />
    </>
  );
}
