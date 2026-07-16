"use client";

import Link from "next/link";
import { Feather } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#4F46E5] text-white">
            <Feather className="h-4 w-4" />
          </div>
          <span className="text-lg font-semibold tracking-tight">
            PostPilot AI
          </span>
        </Link>

        <Link
          href="/dashboard"
          className={cn(
            buttonVariants({ size: "sm" }),
            "bg-[#4F46E5] hover:bg-[#4338CA] text-white"
          )}
        >
          Start Demo
        </Link>
      </div>
    </nav>
  );
}
