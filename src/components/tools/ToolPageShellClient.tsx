"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type Dispatch,
  type ReactNode,
  type RefObject,
  type SetStateAction,
} from "react";
import { usePathname } from "next/navigation";
import ToolWorkbench from "@/components/ToolWorkbench";
import GlobalToolInformation from "@/components/template/GlobalToolInformation";
import useLocalization from "@/features/localization/useLocalization";
import { consumeToolFileHandoff } from "@/lib/tool-file-handoff";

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
  pageClassName?: string;
  workbenchClassName?: string;
};

type PendingHandoff = {
  slug: string;
  files: File[];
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
  const pathname = usePathname();

  const [hasFiles, setHasFiles] = useState(false);
  const [openFilePicker, setOpenFilePicker] = useState<(() => void) | null>(null);
  const [openUploadMenu, setOpenUploadMenu] = useState<(() => void) | null>(null);
  const [registryVersion, setRegistryVersion] = useState(0);
  const [pendingHandoff, setPendingHandoff] = useState<PendingHandoff | null>(null);

  const uploadMenuAnchorRef = useRef<HTMLButtonElement>(null);
  const uploadMenuRegistryRef = useRef(
    new Map<RefObject<HTMLInputElement | null>, Map<symbol, () => void>>()
  );

  const registerUploadMenu = useCallback(
    (inputRef: RefObject<HTMLInputElement | null>, open: () => void) => {
      const registrationId = Symbol("upload-menu");
      let registrations = uploadMenuRegistryRef.current.get(inputRef);

      if (!registrations) {
        registrations = new Map();
        uploadMenuRegistryRef.current.set(inputRef, registrations);
      }

      registrations.set(registrationId, open);
      setRegistryVersion((version) => version + 1);

      return () => {
        const current = uploadMenuRegistryRef.current.get(inputRef);
        if (!current || !current.has(registrationId)) return;

        current.delete(registrationId);
        if (current.size === 0) {
          uploadMenuRegistryRef.current.delete(inputRef);
        }

        setRegistryVersion((version) => version + 1);
      };
    },
    []
  );

  useEffect(() => {
    if (!pathname) return;

    const slug = pathname.split("/").filter(Boolean).pop();
    if (!slug) return;

    const storageKey = `foxifile-tool-handoff:${slug}`;
    const token = window.sessionStorage.getItem(storageKey);

    console.info("[FoxiFile Handoff] Destination check", {
      slug,
      pathname,
      tokenFound: Boolean(token),
    });

    if (!token) {
      console.warn("[FoxiFile Handoff] No handoff token found for destination", {
        slug,
        storageKey,
      });
      return;
    }

    window.sessionStorage.removeItem(storageKey);

    console.info("[FoxiFile Handoff] Token found; consuming local handoff");

    // Do not cancel this operation during React Strict Mode's
    // development-only effect cleanup/setup cycle.
    void consumeToolFileHandoff(token)
      .then((files) => {
        console.info("[FoxiFile Handoff] IndexedDB consume result", {
          slug,
          filesFound: Boolean(files),
          fileCount: files?.length ?? 0,
          fileNames: files?.map((file) => file.name) ?? [],
        });

        if (!files || files.length === 0) {
          console.warn("[FoxiFile Handoff] No files returned from IndexedDB", {
            slug,
          });
          return;
        }

        setPendingHandoff({ slug, files });
      })
      .catch((error: unknown) => {
        console.error("[FoxiFile Handoff] IndexedDB consume failed", {
          slug,
          error,
        });
        setPendingHandoff(null);
      });
  }, [pathname]);

  useEffect(() => {
    if (!pendingHandoff) return;

    const registrations = Array.from(uploadMenuRegistryRef.current.entries());

    console.info("[FoxiFile Handoff] Upload input registry", {
      slug: pendingHandoff.slug,
      registeredInputCount: registrations.length,
      pendingFileCount: pendingHandoff.files.length,
      registryVersion,
    });

    // Wait until the tool exposes exactly one eligible upload input.
    if (registrations.length !== 1) {
      console.warn("[FoxiFile Handoff] Expected exactly one registered input", {
        slug: pendingHandoff.slug,
        registeredInputCount: registrations.length,
      });
      return;
    }

    const [inputRef, callbacks] = registrations[0];

    console.info("[FoxiFile Handoff] Registered input callbacks", {
      slug: pendingHandoff.slug,
      callbackCount: callbacks.size,
    });

    // The input registration is sufficient; multiple callbacks for the
    // same input do not make the destination ambiguous.
    if (callbacks.size === 0) {
      console.warn("[FoxiFile Handoff] Registered input has no callbacks", {
        slug: pendingHandoff.slug,
      });
      return;
    }

    const input = inputRef.current;

    console.info("[FoxiFile Handoff] Input element status", {
      slug: pendingHandoff.slug,
      inputFound: Boolean(input),
      multiple: input?.multiple ?? null,
      accept: input?.accept ?? null,
    });

    // Retry on the next frame if the registered input is not mounted yet.
    if (!input) {
      console.warn("[FoxiFile Handoff] Registered input is not mounted yet", {
        slug: pendingHandoff.slug,
      });

      const frame = window.requestAnimationFrame(() => {
        setRegistryVersion((version) => version + 1);
      });

      return () => window.cancelAnimationFrame(frame);
    }

    // Do not silently discard files for single-file tools.
    if (!input.multiple && pendingHandoff.files.length > 1) {
      console.error("[FoxiFile Handoff] Multiple files supplied to a single-file input", {
        slug: pendingHandoff.slug,
        fileCount: pendingHandoff.files.length,
      });
      setPendingHandoff(null);
      return;
    }

    try {
      const transfer = new DataTransfer();

      for (const file of pendingHandoff.files) {
        transfer.items.add(file);
      }

      console.info("[FoxiFile Handoff] DataTransfer prepared", {
        slug: pendingHandoff.slug,
        transferFileCount: transfer.files.length,
      });

      input.value = "";
      input.files = transfer.files;

      console.info("[FoxiFile Handoff] Files assigned to input", {
        slug: pendingHandoff.slug,
        assignedFileCount: input.files?.length ?? 0,
        assignedFileNames: Array.from(input.files ?? []).map((file) => file.name),
      });

      const eventDispatched = input.dispatchEvent(
        new Event("change", { bubbles: true }),
      );

      console.info("[FoxiFile Handoff] Change event dispatched", {
        slug: pendingHandoff.slug,
        eventDispatched,
        inputFileCountAfterDispatch: input.files?.length ?? 0,
      });

      setPendingHandoff(null);
    } catch (error) {
      console.error("[FoxiFile Handoff] File assignment or dispatch failed", {
        slug: pendingHandoff.slug,
        error,
      });
      setPendingHandoff(null);
    }
  }, [pendingHandoff, registryVersion]);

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
    <ToolFileStateContext.Provider
      value={{
        hasFiles,
        setHasFiles,
        header,
        setOpenFilePicker,
        setOpenUploadMenu,
        uploadMenuAnchorRef,
        registerUploadMenu,
      }}
    >
      <div className={["ff-tool-page-main", pageClassName].filter(Boolean).join(" ")}>
        <div className="ff-tool-page-stack">
          {!hasFiles && headerPlacement === "shell" && (
            <section className="ff-white-panel ff-tool-heading-panel">
              <div className="ff-tool-header">{header}</div>
            </section>
          )}

          <section
            className={`ff-white-panel ff-tool-workspace-panel ${
              pageClassName?.includes("rotate-image")
                ? "ff-rotate-image-workspace-panel"
                : ""
            }`}
          >
            {!hasFiles && headerPlacement === "workspace-panel" && header}

            {hasFiles && (toolbarOpenAction || openFilePicker) && (
              <div className="ff-uploaded-toolbar">
                <div className="ff-uploaded-toolbar-title">{uploadedTitle}</div>
                <div className="ff-uploaded-toolbar-controls">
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
              </div>
            )}

            <ToolWorkbench
              className={["ff-tool-workbench", workbenchClassName]
                .filter(Boolean)
                .join(" ")}
            >
              {children}
            </ToolWorkbench>
          </section>

          <GlobalToolInformation />
        </div>
      </div>
    </ToolFileStateContext.Provider>
  );
}