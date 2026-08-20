import { getSiteSettings } from "@/utils/queries/siteSettings";
import LandingPage from "../components/templates/LandingPage";

export const revalidate = 60;

export default async function Home() {
  const { coverImages, siteName } = await getSiteSettings();

  return <LandingPage coverImages={coverImages} siteName={siteName} />;
}
