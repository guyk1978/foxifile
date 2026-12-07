import type { ReactNode } from "react";
import ToolPageShellClient from "@/components/tools/ToolPageShellClient";
import ToolPageActions from "@/components/tools/ToolPageActions";
import LocalizedToolHeading from "@/components/tools/LocalizedToolHeading";
import type { ToolCategory } from "@/config/tools";

type ToolTemplateProps = {
  category: ToolCategory;
  title: string;
  description: string;
  slug: string;
  children: ReactNode;
  headerPlacement?: "shell" | "workspace" | "workspace-panel";
  pageClassName?: string;
  workbenchClassName?: string;
};

export default function ToolTemplate({
  category,
  title,
  description,
  slug,
  children,
  headerPlacement = "shell",
  pageClassName,
  workbenchClassName,
}: ToolTemplateProps) {
  const localizedHeading = (
    <LocalizedToolHeading
      category={category}
      title={title}
      description={description}
      slug={slug}
    />
  );
  const toolActions = <ToolPageActions slug={slug} toolName={title} />;
  const header = (
    <div className="ff-tool-header">
      {localizedHeading}
      {toolActions}
    </div>
  );

  return (
    <ToolPageShellClient
      header={header}
      uploadedTitle={localizedHeading}
      uploadedActions={<ToolPageActions slug={slug} toolName={title} />}
      headerPlacement={headerPlacement}
      pageClassName={pageClassName}
      workbenchClassName={workbenchClassName}
    >
      {children}
    </ToolPageShellClient>
  );
}