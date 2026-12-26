"use client";

import { createContext, useCallback, useContext, useRef, useState, type Dispatch, type ReactNode, type RefObject, type SetStateAction } from "react";
import ToolWorkbench from "@/components/ToolWorkbench";
import GlobalToolInformation from "@/components/template/GlobalToolInformation";
import useLocalization from "@/features/localization/useLocalization";

type ToolFileState = {
  hasFiles: boolean;
  setHasFiles: (value: boolean) => void;
  header: ReactNode;
  setOpenFilePicker: Dispatch<SetStateAction<(() => void) | null>>;
  setOpenUploadMenu: Dispatch<SetStateAction<(() => void) | null>>;
  uploadMenuAnchorRef: RefObject<HTMLButtonElement | null>;
  registerUploadMenu: (
    inputRef: RefObject<HTMLInputElement | null>,
    open: () => void
  ) => () => void;
};

const ToolFileStateContext = createContext<ToolFileState | null>(null);

export function useOptionalToolFileState() {
  return useContext(ToolFileStateContext);
}

export function useToolFileState() {
  const context = useOptionalToolFileState();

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
  const [openUploadMenu, setOpenUploadMenu] = useState<(() => void) | null>(null);
  const uploadMenuAnchorRef = useRef<HTMLButtonElement>(null);
  const uploadMenuRegistryRef = useRef(
    new Map<RefObject<HTMLInputElement | null>, Map<symbol, () => void>>()
  );
  const [, forceUploadMenuRegistryUpdate] = useState(0);

  const registerUploadMenu = useCallback(
    (inputRef: RefObject<HTMLInputElement | null>, open: () => void) => {
      const registrationId = Symbol("upload-menu");
      let registrations = uploadMenuRegistryRef.current.get(inputRef);

      if (!registrations) {
        registrations = new Map();
        uploadMenuRegistryRef.current.set(inputRef, registrations);
      }

      registrations.set(registrationId, open);
      forceUploadMenuRegistryUpdate((version) => version + 1);

      return () => {
        const current = uploadMenuRegistryRef.current.get(inputRef);
        if (!current || !current.has(registrationId)) return;

        current.delete(registrationId);
        if (current.size === 0) {
          uploadMenuRegistryRef.current.delete(inputRef);
        }

        forceUploadMenuRegistryUpdate((version) => version + 1);
      };
    },
    []
  );

  const registeredUploadMenus = uploadMenuRegistryRef.current;
  const onlyInputRegistrations =
    registeredUploadMenus.size === 1
      ? registeredUploadMenus.values().next().value
      : undefined;
  const registeredCallbacks = onlyInputRegistrations
    ? Array.from(onlyInputRegistrations.values())
    : [];
  const registeredOpenUploadMenu =
    registeredCallbacks[registeredCallbacks.length - 1] ?? null;

  const toolbarOpenAction =
    openUploadMenu ??
    (registeredUploadMenus.size > 1
      ? null
      : registeredOpenUploadMenu ?? openFilePicker);

  return (
    <ToolFileStateContext.Provider value={{ hasFiles, setHasFiles, header, setOpenFilePicker, setOpenUploadMenu, uploadMenuAnchorRef, registerUploadMenu }}>
      <div className={["ff-tool-page-main", pageClassName].filter(Boolean).join(" ")}>
        <div className="ff-tool-page-stack">
          {!hasFiles && headerPlacement === "shell" && (
            <section className="ff-white-panel ff-tool-heading-panel">
              <div className="ff-tool-header">{header}</div>
            </section>
          )}

          <section className={`ff-white-panel ff-tool-workspace-panel ${pageClassName?.includes("rotate-image") ? "ff-rotate-image-workspace-panel" : ""}`}>
            {!hasFiles && headerPlacement === "workspace-panel" && header}
            {hasFiles && (toolbarOpenAction || openFilePicker) && (
              <div className="ff-uploaded-toolbar">
                <div className="ff-uploaded-toolbar-title">{uploadedTitle}</div>
                {toolbarOpenAction && (
                  <button
                    type="button"
                    className="ff-uploaded-toolbar-add"
                    ref={uploadMenuAnchorRef}
                    aria-haspopup="menu"
                    onClick={() => toolbarOpenAction()}
                  >
                    {t("common.addMoreFiles")}
                  </button>
                )}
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

