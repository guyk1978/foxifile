"use client";

import { createContext, useContext, useState, type Dispatch, type ReactNode, type SetStateAction } from "react";
import ToolWorkbench from "@/components/ToolWorkbench";
import GlobalToolInformation from "@/components/template/GlobalToolInformation";
import useLocalization from "@/features/localization/useLocalization";

type ToolFileState = {
  hasFiles: boolean;
  setHasFiles: (value: boolean) => void;
  header: ReactNode;
  setOpenFilePicker: Dispatch<SetStateAction<(() => void) | null>>;
};

const ToolFileStateContext = createContext<ToolFileState | null>(null);

export function useToolFileState() {
  const context = useContext(ToolFileStateContext);

  if (!context) {
    throw new Error("useToolFileState must be used inside the tool page shell.");
  }

  return context;
}

type ToolPageShellClientProps = {
  children: ReactNode;
  header: ReactNode;
  uploadedTitle: ReactNode;
  uploadedActions: ReactNode;
  headerPlacement?: "shell" | "workspace" | "workspace-panel";

  // Kept temporarily for compatibility with the existing router.
  pageClassName?: string;
  workbenchClassName?: string;
};

export default function ToolPageShellClient({
  children,
  header,
  uploadedTitle,
  uploadedActions,
  headerPlacement = "shell",
  pageClassName,
  workbenchClassName,
}: ToolPageShellClientProps) {
  const { t } = useLocalization();
  const [hasFiles, setHasFiles] = useState(false);
  const [openFilePicker, setOpenFilePicker] = useState<(() => void) | null>(null);

  return (
    <ToolFileStateContext.Provider value={{ hasFiles, setHasFiles, header, setOpenFilePicker }}>
      <div className={["ff-tool-page-main", pageClassName].filter(Boolean).join(" ")}>
        <div className="ff-tool-page-stack">
          {!hasFiles && headerPlacement === "shell" && (
            <section className="ff-white-panel ff-tool-heading-panel">
              <div className="ff-tool-header">{header}</div>
            </section>
          )}

          <section className={`ff-white-panel ff-tool-workspace-panel ${pageClassName?.includes("rotate-image") ? "ff-rotate-image-workspace-panel" : ""}`}>
            {!hasFiles && headerPlacement === "workspace-panel" && header}
            {hasFiles && openFilePicker && (
              <div className="ff-uploaded-toolbar">
                <div className="ff-uploaded-toolbar-title">{uploadedTitle}</div>
                <button
                  type="button"
                  className="ff-uploaded-toolbar-add"
                  onClick={() => openFilePicker()}
                >
                  {t("common.addMoreFiles")}
                </button>
                <div className="ff-uploaded-toolbar-actions">{uploadedActions}</div>
              </div>
            )}
            <ToolWorkbench className={["ff-tool-workbench", workbenchClassName].filter(Boolean).join(" ")}>
              {children}
            </ToolWorkbench>
          </section>

          <GlobalToolInformation />
        </div>
      </div>
    </ToolFileStateContext.Provider>
  );
}

