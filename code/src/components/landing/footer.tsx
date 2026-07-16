import { Feather } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border py-12 px-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 text-center">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#4F46E5] text-white">
            <Feather className="h-3.5 w-3.5" />
          </div>
          <span className="font-semibold">PostPilot AI</span>
        </div>
        <p className="text-sm text-muted-foreground">
          Built with Cursor &mdash; Demo for IxDF Ecuador
        </p>
        <p className="text-xs text-muted-foreground/60">
          &copy; {new Date().getFullYear()} PostPilot AI. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
