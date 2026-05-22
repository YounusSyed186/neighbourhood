import { redirect } from "next/navigation";

type RouteProps = {
  params: Promise<{ slug: string }> | { slug: string };
};

export default async function MagzineTypoEditionRoute({ params }: RouteProps) {
  const { slug } = await params;
  redirect(`/magazine/${slug}`);
}
