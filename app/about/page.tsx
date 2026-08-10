import type { Metadata } from "next";
import PageHero from "../components/PageHero";
import AboutContent from "./AboutContent";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Fuji Fenix Elevator is a leading elevator and escalator manufacturer, combining advanced technology with precision engineering for residential, commercial, healthcare, and infrastructure projects worldwide.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="ABOUT FUJI FENIX"
        title={["ABOUT", "FUJI FENIX"]}
        highlight="FUJI FENIX"
        description="Advanced technology, precision engineering, and total solutions for vertical transportation."
        image="/about-lobby.jpg"
        breadcrumb="ABOUT"
      />
      <AboutContent />
    </>
  );
}
