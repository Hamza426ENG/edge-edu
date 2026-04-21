import { Navbar } from "@/components/marketing/Navbar";
import { Hero } from "@/components/marketing/Hero";
import { ClientsBar } from "@/components/marketing/ClientsBar";
import { FeaturedCourses } from "@/components/marketing/FeaturedCourses";
import { PopularCourses } from "@/components/marketing/PopularCourses";
import { CareerPaths } from "@/components/marketing/CareerPaths";
import { Certification } from "@/components/marketing/Certification";
import { Compliance } from "@/components/marketing/Compliance";
import { CTA, Footer } from "@/components/marketing/CTA";

export default function LandingPage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ClientsBar />
        <FeaturedCourses />
        <PopularCourses />
        <Certification />
        <CareerPaths />
        <Compliance />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
