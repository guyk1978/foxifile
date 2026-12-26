
"use client";

import {
  useEffect,
  useRef,
  useState,
  type ComponentProps,
  type DragEvent,
} from "react";
import UploadSourceMenu from "@/components/UploadSourceMenu";
import { useOptionalToolFileState } from "@/components/tools/ToolPageShellClient";

type UploadSourceMenuProps = ComponentProps<typeof UploadSourceMenu>;

type GlobalToolUploadAreaProps = Omit<
  UploadSourceMenuProps,
  "inputRef"
> & {
  inputRef?: UploadSourceMenuProps["inputRef"];
  onFilesDrop: (files: FileList) => void;
  wrapperClassName?: string;
};

export default function GlobalToolUploadArea({
  inputRef,
  onFilesDrop,
  disabled = false,
  wrapperClassName,
  ...uploadProps
}: GlobalToolUploadAreaProps) {
  const internalInputRef = useRef<HTMLInputElement>(null);
  const resolvedInputRef = inputRef ?? internalInputRef;
  const [isDragging, setIsDragging] = useState(false);
  const toolFileState = useOptionalToolFileState();
  const openMenuRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    if (!toolFileState) return;

    return toolFileState.registerUploadMenu(
      resolvedInputRef,
      () => openMenuRef.current?.()
    );
  }, [toolFileState?.registerUploadMenu, resolvedInputRef]);

  function handleDragOver(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    if (!disabled) setIsDragging(true);
  }

  function handleDragLeave(event: DragEvent<HTMLDivElement>) {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setIsDragging(false);
    }
  }

  function handleDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setIsDragging(false);

    if (!disabled && event.dataTransfer.files.length > 0) {
      onFilesDrop(event.dataTransfer.files);
    }
  }

  return (
    <div
      className={["ff-global-upload-area", wrapperClassName]
        .filter(Boolean)
        .join(" ")}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      style={{
        width: "100%",
        maxWidth: "100%",
        border: isDragging ? "2px dashed #2563EB" : undefined,
        background: isDragging ? "rgba(37, 99, 235, 0.05)" : undefined,
        transition: "all 0.2s ease",
        boxSizing: "border-box",
      }}
    >
      <UploadSourceMenu
        {...uploadProps}
        inputRef={resolvedInputRef}
        openMenuRef={openMenuRef}
        menuAnchorRef={toolFileState?.uploadMenuAnchorRef}
        disabled={disabled}
      />
    </div>
  );
}
