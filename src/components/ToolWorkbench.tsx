import type { ReactNode } from "react";

type ToolWorkbenchProps = {
  children: ReactNode;
  className?: string;
};

export default function ToolWorkbench({
  children,
  className,
}: ToolWorkbenchProps) {
  const classes = ["tool-workbench", className].filter(Boolean).join(" ");

  return <div className={classes}>{children}</div>;
}