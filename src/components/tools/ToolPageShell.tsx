import type { ReactNode } from "react";
import ToolTemplate from "@/components/template/ToolTemplate";
import type { ToolCategory } from "@/config/tools";

type ToolPageShellProps = {
  category: ToolCategory;
  title: string;
  description: string;
  slug: string;
  children: ReactNode;

  // Retained temporarily for compatibility with the old router.
  // The universal template does not use tool-specific layout classes.
  pageClassName?: string;
  workbenchClassName?: string;

  headerPlacement?: "shell" | "workspace" | "workspace-panel";
};

export default function ToolPageShell(props: ToolPageShellProps) {
  return (
    <ToolTemplate
      category={props.category}
      title={props.title}
      description={props.description}
      slug={props.slug}
      headerPlacement={props.headerPlacement}
      pageClassName={props.pageClassName}
      workbenchClassName={props.workbenchClassName}
    >
      {props.children}
    </ToolTemplate>
  );
}