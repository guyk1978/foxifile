import type { Metadata } from "next";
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
  
  if (slug === "category" || slug === "tag") {
    return {};
  }

  const tool = getToolBySlug(slug);
  if (!tool) {
    return { title: "Tool not found | FoxiFile" };
  }

  return {
    title: `${tool.name} | FoxiFile`,
    description: tool.description,
  };
}

export default async function ToolRoute({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (slug === "category" || slug === "tag") {
    notFound();
  }

  const tool = getToolBySlug(slug);
  if (!tool) notFound();

  return <ToolPage tool={tool} />;
}