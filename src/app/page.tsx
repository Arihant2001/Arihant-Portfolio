import { Header } from "@/components/Header";
import { ScrollyCanvas } from "@/components/ScrollyCanvas";
import { Projects } from "@/components/Projects";
import { Profiles } from "@/components/Profiles";
import { Footer } from "@/components/Footer";
import { FloatingSocialDock } from "@/components/SocialIcons";
import { getPortfolioContent } from "@/lib/portfolio-loader";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const { settings, projects, source } = await getPortfolioContent();

  return (
    <main className="min-h-screen bg-[#121212] text-[#F5F5F7]">
      <Header fullName={settings.fullName} />
      <ScrollyCanvas settings={settings} projects={projects} />
      <Projects projects={projects} settings={settings} />
      <Profiles settings={settings} />
      <Footer settings={settings} source={source} />
      <FloatingSocialDock settings={settings} />
    </main>
  );
}
