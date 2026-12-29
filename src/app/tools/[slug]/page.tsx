import type { Metadata } from "next";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { notFound } from "next/navigation";
import ToolPage from "@/components/tools/ToolPage";
import { allTools, getToolBySlug } from "@/config/tools";

export function generateStaticParams() {
  return allTools.map((tool) => ({ slug: tool.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tool = getToolBySlug(slug);

  if (!tool) {
    return { title: "Tool not found | FoxiFile" };
  }

  const title = `${tool.name} | FoxiFile`;
  const description = tool.description;
  const url = `/tools/${slug}`;

  const illustrationPath = `/images/explanatory-illustration/${slug}-illustration.png`;
  const illustrationExists = existsSync(
    join(process.cwd(), "public", illustrationPath.slice(1))
  );

  const imagePath = illustrationExists
    ? illustrationPath
    : slug === "pdf-protection-lab" ? "/images/explanatory-illustration/pdf-page-protection-illustration.png" : "/brand/foxifile-hero-image.png";

  return {
    title,
    description,
    openGraph: {
      type: "website",
      siteName: "FoxiFile",
      title,
      description,
      url,
      images: [
        {
          url: imagePath,
          alt: `${tool.name} - FoxiFile`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imagePath],
    },
  };
}

export default async function ToolRoute({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const tool = getToolBySlug(slug);
  if (!tool) notFound();

  return <ToolPage tool={tool} />;
}