import { css } from "styled-system/css";

import Hero from "@/components/organisms/Hero";
import PageBody from "@/components/templates/PageBody";
import { getLandingPage } from "@/utils/queries/home";

export const revalidate = 60;

export default async function Home() {
  const landingPage = await getLandingPage();

  // A fresh dataset has no landing page yet; render a placeholder rather than a 404.
  if (!landingPage) {
    return <p className={css({ p: "16", textAlign: "center" })}>Content coming soon.</p>;
  }

  return (
    <>
      {landingPage.hero && <Hero {...landingPage.hero} />}
      <PageBody components={landingPage.components} />
    </>
  );
}
