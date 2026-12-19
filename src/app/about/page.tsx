import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { AboutContent } from "@/components/AboutContent";
import { FloatingSocialDock } from "@/components/SocialIcons";
import { getPortfolioContent } from "@/lib/portfolio-loader";
import { DEFAULT_SITE_SETTINGS } from "@/data/portfolio";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "About Me | Arihant Jain",
  description:
    "The person behind the work — education, personal journey, what energizes me, values outside work, and creator profiles.",
};

export default async function AboutPage() {
  const { settings } = await getPortfolioContent();
  const about = settings.aboutMe || DEFAULT_SITE_SETTINGS.aboutMe!;

  return (
    <main className="min-h-screen bg-[#121212] text-[#F5F5F7]">
      <Header fullName={settings.fullName} />
      <AboutContent about={about} />
      <FloatingSocialDock
        settings={settings}
        creatorProfiles={about.creatorProfiles}
      />
    </main>
  );
}
