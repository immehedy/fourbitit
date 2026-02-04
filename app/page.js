"use client";

import Technologies from "./_components/section/Technologies";
import HomeEngagement from "./_components/section/HomeEngagement";
import ProductRoadmap from "./_components/section/ProductRoadmap";
import HomeApproach from "./_components/section/HomeApproach";
import HomeHero from "./_components/section/HomeHero";
import HomeVision from "./_components/section/HomeVision";
import Community from "./_components/section/Community";
import TalkToUs from "./_components/section/TalkToUs";
// import FAQ from "./_components/section/FAQ";
import OurServices from "./_components/section/OurServices";
import Projects from "./_components/section/Projects";
import Head from "next/head";

export default function Home() {
  return (
    <main>
      <HomeHero />
      <HomeVision />
      <OurServices />
      <HomeEngagement />

      <ProductRoadmap />
      <Projects />
      <Technologies />
      {/* <HomeApproach /> */}
      <Community />
      <TalkToUs />
      {/* <FAQ /> */}
    </main>
  );
}
