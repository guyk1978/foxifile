
import { notFound } from "next/navigation";
import { allTools, slugifyUrlSegment } from "@/config/tools";
import CategoryToolGrid from "@/components/home/CategoryToolGrid";
import LocalizedTaxonomyArchiveHeading from "@/components/tools/LocalizedTaxonomyArchiveHeading";

export function generateStaticParams() {
  const categories = Array.from(
    new Set(allTools.flatMap((tool) => tool.categories || []))
  );

  return Array.from(
    new Set(categories.map((category) => slugifyUrlSegment(category)))
  ).map((slug) => ({ slug }));
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const normalizedSlug = slug.toLowerCase();

  const categoryNames = Array.from(
    new Set(allTools.flatMap((tool) => tool.categories || []))
  );

  const categoryName = categoryNames.find(
    (category) => slugifyUrlSegment(category) === normalizedSlug
  );

  if (!categoryName) {
    notFound();
  }

  const categoryTools = allTools.filter((tool) =>
    tool.categories?.some(
      (category) => slugifyUrlSegment(category) === normalizedSlug
    )
  );

  return (
    <main className="ff-home-page">
      <section
        className="ff-home-panel"
        aria-labelledby="taxonomy-archive-title"
        aria-describedby="taxonomy-archive-description"
      >
        <CategoryToolGrid
          items={categoryTools}
          categoryName={categoryName}
        />
      </section>
    </main>
  );
}
