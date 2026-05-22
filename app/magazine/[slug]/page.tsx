import type { Metadata } from "next";
import MagazinePage from "@/screens/MagazinePage";
import { getMagazineIssue, getMagazineSlugs } from "@/lib/magazines";

type RouteProps = {
  params: Promise<{ slug: string }> | { slug: string };
};

export const revalidate = 60;
export const dynamicParams = true;

export async function generateMetadata({ params }: RouteProps): Promise<Metadata> {
  const { slug } = await params;
  const issue = await getMagazineIssue(slug);

  if (!issue) {
    return {
      title: "Magazine Archive",
      description: "Browse the Neighbourhood Voice magazine archive.",
    };
  }

  return {
    title: `${issue.month} ${issue.year} Magazine`,
    description: issue.description,
  };
}

export async function generateStaticParams() {
  const slugs = await getMagazineSlugs();
  return slugs.map((slug) => ({ slug }));
}

export default async function MagazineRoute({ params }: RouteProps) {
  const { slug } = await params;
  const issue = await getMagazineIssue(slug);

  return <MagazinePage slug={slug} issue={issue} />;
}
