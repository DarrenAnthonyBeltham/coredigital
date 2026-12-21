import { permanentRedirect, notFound } from "next/navigation";
import { projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.shortSlug }));
}

export default async function WorkShortRedirect({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.shortSlug === slug || p.slug === slug);

  if (!project) {
    notFound();
  }

  permanentRedirect(`/works/${project.slug}`);
}
