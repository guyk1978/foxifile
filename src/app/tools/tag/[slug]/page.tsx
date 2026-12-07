
import { notFound } from "next/navigation";
import { allTools, slugifyUrlSegment } from "@/config/tools";
import ToolGrid from "@/components/home/ToolGrid";
import LocalizedTaxonomyArchiveHeading from "@/components/tools/LocalizedTaxonomyArchiveHeading";

export function generateStaticParams() {
  const tags = Array.from(
    new Set(allTools.flatMap((tool) => tool.tags || []))
  );

  return Array.from(
    new Set(tags.map((tag) => slugifyUrlSegment(tag)))
  ).map((slug) => ({ slug }));
}

export default async function TagPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const normalizedSlug = slug.toLowerCase();

  const tagNames = Array.from(
    new Set(allTools.flatMap((tool) => tool.tags || []))
  );

  const tagName = tagNames.find(
    (tag) => slugifyUrlSegment(tag) === normalizedSlug
  );

  if (!tagName) {
    notFound();
  }

  const tagTools = allTools.filter((tool) =>
    tool.tags?.some(
      (tag) => slugifyUrlSegment(tag) === normalizedSlug
    )
  );

  return (
    <main className="ff-home-page">
      <section
        className="ff-home-panel"
        aria-labelledby="taxonomy-archive-title"
        aria-describedby="taxonomy-archive-description"
      >
        <LocalizedTaxonomyArchiveHeading
          type="tag"
          value={tagName}
        />

        <ToolGrid items={tagTools} />
      </section>
    </main>
  );
}
