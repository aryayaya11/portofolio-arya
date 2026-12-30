import type { Metadata } from "next";
import { portfolioData } from "@/data/portfolio";
const { projects } = portfolioData.en;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);
  if (!project) return {};
  const title = `${project.title} — Arya Putra Permana`;
  const description = project.description;
  const url = `/projects/${id}`;
  const image = project.isConfidential
    ? "/opengraph-image.jpg"
    : `/_next/image?url=${encodeURIComponent(project.images[0])}&w=1200&q=75`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: "article", images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export default function ProjectLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
