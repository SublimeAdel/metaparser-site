"use client";

import { Link2, RotateCcw, Upload } from "lucide-react";
import { type ChangeEvent, useId, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  EDITABLE_TAGS,
  type MetadataEdits,
  type ParsedMetadata,
  type SimpleField,
  tagValue,
} from "@/domain/metadata";
import { cn } from "@/lib/cn";

interface EditPanelProps {
  base: ParsedMetadata;
  edits: MetadataEdits;
  isEdited: boolean;
  onSimple: (field: SimpleField, value: string) => void;
  onTag: (key: string, value: string) => void;
  onReset: () => void;
}

const IMAGE_TAGS = ["og:image", "twitter:image"];

export function EditPanel({
  base,
  edits,
  isEdited,
  onSimple,
  onTag,
  onReset,
}: EditPanelProps) {
  const [advanced, setAdvanced] = useState(false);

  return (
    <div className="grid gap-5 rounded-2xl border border-hairline bg-paper-2 p-5">
      <div className="flex items-center justify-between gap-2">
        <h3 className="font-display text-lg tracking-tight">
          Edit &amp; preview
        </h3>
        <Button
          variant="ghost"
          size="sm"
          onClick={onReset}
          disabled={!isEdited}
        >
          <RotateCcw className="size-3.5" />
          Reset
        </Button>
      </div>

      <ModeToggle advanced={advanced} onChange={setAdvanced} />

      {advanced ? (
        <AdvancedFields base={base} edits={edits} onTag={onTag} />
      ) : (
        <SimpleFields
          base={base}
          edits={edits}
          onSimple={onSimple}
          onTag={onTag}
        />
      )}
    </div>
  );
}

const MODES = [
  { value: false, label: "Simple" },
  { value: true, label: "Advanced" },
] as const;

/** segmented pill: simple metadata vs raw per-tag editing. */
function ModeToggle({
  advanced,
  onChange,
}: {
  advanced: boolean;
  onChange: (advanced: boolean) => void;
}) {
  return (
    <div
      role="tablist"
      aria-label="Edit mode"
      className="flex gap-1 rounded-full bg-paper-3 p-1"
    >
      {MODES.map((mode) => {
        const active = mode.value === advanced;
        return (
          <button
            key={mode.label}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(mode.value)}
            className={cn(
              "clickable flex-1 rounded-full px-3 py-1.5 text-sm font-medium transition-colors",
              active
                ? "bg-brand text-on-brand shadow-[0_4px_12px_-4px] shadow-brand/50"
                : "text-muted-foreground hover:text-ink",
            )}
          >
            {mode.label}
          </button>
        );
      })}
    </div>
  );
}

function SimpleFields({
  base,
  edits,
  onSimple,
  onTag,
}: {
  base: ParsedMetadata;
  edits: MetadataEdits;
  onSimple: (field: SimpleField, value: string) => void;
  onTag: (key: string, value: string) => void;
}) {
  const titleId = useId();
  const descId = useId();
  const imageId = useId();
  const fileInput = useRef<HTMLInputElement>(null);

  const imageValue =
    tagValue(base, edits, "og:image") || tagValue(base, edits, "twitter:image");

  function onUpload(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      for (const key of IMAGE_TAGS) onTag(key, String(reader.result));
    };
    reader.readAsDataURL(file);
  }

  return (
    <>
      <Field label="Title" htmlFor={titleId}>
        <Input
          id={titleId}
          value={tagValue(base, edits, "title")}
          onChange={(e) => onSimple("title", e.target.value)}
          placeholder="Page title"
        />
      </Field>

      <Field label="Description" htmlFor={descId}>
        <Textarea
          id={descId}
          value={tagValue(base, edits, "description")}
          onChange={(e) => onSimple("description", e.target.value)}
          placeholder="Meta description"
          rows={3}
        />
      </Field>

      <Field label="Share image" htmlFor={imageId}>
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Link2 className="-translate-y-1/2 absolute top-1/2 left-3 size-4 text-muted-foreground" />
            <Input
              id={imageId}
              value={imageValue}
              onChange={(e) => onSimple("image", e.target.value)}
              placeholder="https://…/image.png"
              className="pl-9"
            />
          </div>
          <Button
            type="button"
            variant="outline"
            onClick={() => fileInput.current?.click()}
          >
            <Upload className="size-4" />
            Upload
          </Button>
          <input
            ref={fileInput}
            type="file"
            accept="image/*"
            onChange={onUpload}
            className="hidden"
          />
        </div>
      </Field>
    </>
  );
}

function AdvancedFields({
  base,
  edits,
  onTag,
}: {
  base: ParsedMetadata;
  edits: MetadataEdits;
  onTag: (key: string, value: string) => void;
}) {
  return (
    <div className="grid gap-6">
      <TagGroup
        title="Standard"
        tags={EDITABLE_TAGS.standard}
        base={base}
        edits={edits}
        onTag={onTag}
      />
      <TagGroup
        title="OpenGraph"
        tags={EDITABLE_TAGS.og}
        base={base}
        edits={edits}
        onTag={onTag}
      />
      <TagGroup
        title="Twitter / X"
        tags={EDITABLE_TAGS.twitter}
        base={base}
        edits={edits}
        onTag={onTag}
      />
    </div>
  );
}

function TagGroup({
  title,
  tags,
  base,
  edits,
  onTag,
}: {
  title: string;
  tags: readonly string[];
  base: ParsedMetadata;
  edits: MetadataEdits;
  onTag: (key: string, value: string) => void;
}) {
  return (
    <div className="grid gap-3">
      <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        {title}
      </span>
      {tags.map((key) => (
        <div key={key} className="grid gap-1.5">
          <Label htmlFor={key} className="font-mono text-xs text-brand-strong">
            {key}
          </Label>
          <Input
            id={key}
            value={tagValue(base, edits, key)}
            onChange={(e) => onTag(key, e.target.value)}
            placeholder="—"
            className={cn(key in edits && "border-brand/50")}
          />
        </div>
      ))}
    </div>
  );
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-2">
      <Label htmlFor={htmlFor}>{label}</Label>
      {children}
    </div>
  );
}
