"use client";

import {
  Copy,
  Heart,
  Trash2,
  RefreshCw,
  Expand,
  Shrink,
  Briefcase,
  Smile,
  Code2,
  SmilePlus,
  Ban,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

interface PostActionsProps {
  isFavorite: boolean;
  onCopy: () => void;
  onToggleFavorite: () => void;
  onDelete: () => void;
  onRegenerate: () => void;
  onModify: (action: string) => void;
}

const modifyActions = [
  { action: "expand", icon: Expand, label: "Expand" },
  { action: "shorten", icon: Shrink, label: "Shorten" },
  { action: "more-professional", icon: Briefcase, label: "More Professional" },
  { action: "more-friendly", icon: Smile, label: "More Friendly" },
  { action: "more-technical", icon: Code2, label: "More Technical" },
  { action: "add-emojis", icon: SmilePlus, label: "Add Emojis" },
  { action: "remove-emojis", icon: Ban, label: "Remove Emojis" },
];

export function PostActions({
  isFavorite,
  onCopy,
  onToggleFavorite,
  onDelete,
  onRegenerate,
  onModify,
}: PostActionsProps) {
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-1.5">
        <Button variant="outline" size="sm" onClick={onCopy} className="gap-1.5">
          <Copy className="h-3.5 w-3.5" />
          Copy
        </Button>

        <Button
          variant="outline"
          size="sm"
          onClick={onToggleFavorite}
          className="gap-1.5"
        >
          <Heart
            className={`h-3.5 w-3.5 ${
              isFavorite ? "fill-red-500 text-red-500" : ""
            }`}
          />
          {isFavorite ? "Saved" : "Favorite"}
        </Button>

        <Button variant="outline" size="sm" onClick={onRegenerate} className="gap-1.5">
          <RefreshCw className="h-3.5 w-3.5" />
          Regenerate
        </Button>

        <Button
          variant="outline"
          size="sm"
          onClick={onDelete}
          className="gap-1.5 text-destructive hover:text-destructive"
        >
          <Trash2 className="h-3.5 w-3.5" />
          Delete
        </Button>
      </div>

      <Separator />

      <div className="flex flex-wrap gap-1.5">
        {modifyActions.map((m) => (
          <Button
            key={m.action}
            variant="ghost"
            size="sm"
            className="gap-1.5 text-xs text-muted-foreground hover:text-foreground"
            onClick={() => onModify(m.action)}
          >
            <m.icon className="h-3 w-3" />
            {m.label}
          </Button>
        ))}
      </div>
    </div>
  );
}
