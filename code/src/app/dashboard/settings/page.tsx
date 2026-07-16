"use client";

import { useRouter } from "next/navigation";
import { Moon, Sun, Zap, RotateCcw } from "lucide-react";
import { toast } from "sonner";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useTheme } from "@/hooks/use-theme";
import { clearAll } from "@/utils/storage";
import type { UserPreferences } from "@/types";

const speedOptions: { value: UserPreferences["animationSpeed"]; label: string }[] = [
  { value: "slow", label: "Slow" },
  { value: "normal", label: "Normal" },
  { value: "fast", label: "Fast" },
];

export default function SettingsPage() {
  const { preferences, toggleDarkMode, setAnimationSpeed, isDark } = useTheme();
  const router = useRouter();

  const handleReset = () => {
    clearAll();
    toast.success("All demo data has been reset");
    router.push("/");
  };

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-8">
        <h2 className="text-lg font-semibold">Settings</h2>
        <p className="text-sm text-muted-foreground">
          Customize your PostPilot AI experience.
        </p>
      </div>

      <div className="space-y-6">
        <div className="rounded-2xl border border-border bg-card p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {isDark ? (
                <Moon className="h-5 w-5 text-[#4F46E5]" />
              ) : (
                <Sun className="h-5 w-5 text-[#4F46E5]" />
              )}
              <div>
                <Label className="text-sm font-medium">Dark Mode</Label>
                <p className="text-xs text-muted-foreground">
                  Toggle between light and dark theme
                </p>
              </div>
            </div>
            <Switch checked={isDark} onCheckedChange={toggleDarkMode} />
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6">
          <div className="mb-4 flex items-center gap-3">
            <Zap className="h-5 w-5 text-[#4F46E5]" />
            <div>
              <Label className="text-sm font-medium">Animation Speed</Label>
              <p className="text-xs text-muted-foreground">
                Control the streaming text animation speed
              </p>
            </div>
          </div>

          <div className="flex gap-2">
            {speedOptions.map((opt) => (
              <button
                key={opt.value}
                onClick={() => {
                  setAnimationSpeed(opt.value);
                  toast.success(`Animation speed set to ${opt.label}`);
                }}
                className={`flex-1 rounded-lg border px-4 py-2 text-sm font-medium transition-colors ${
                  preferences.animationSpeed === opt.value
                    ? "border-[#4F46E5] bg-[#4F46E5]/10 text-[#4F46E5]"
                    : "border-border text-muted-foreground hover:bg-muted"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <Separator />

        <div className="rounded-2xl border border-destructive/20 bg-card p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <RotateCcw className="h-5 w-5 text-destructive" />
              <div>
                <Label className="text-sm font-medium">Reset Demo Data</Label>
                <p className="text-xs text-muted-foreground">
                  Clear all posts, favorites, and settings
                </p>
              </div>
            </div>
            <Button
              variant="destructive"
              size="sm"
              onClick={handleReset}
            >
              Reset All
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
