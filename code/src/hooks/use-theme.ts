"use client";

import { useEffect } from "react";
import { useLocalStorage } from "./use-local-storage";
import { STORAGE_KEYS } from "@/utils/storage";
import type { UserPreferences } from "@/types";

const DEFAULT_PREFERENCES: UserPreferences = {
  darkMode: false,
  animationSpeed: "normal",
};

export function useTheme() {
  const [preferences, setPreferences] = useLocalStorage<UserPreferences>(
    STORAGE_KEYS.PREFERENCES,
    DEFAULT_PREFERENCES
  );

  useEffect(() => {
    const root = document.documentElement;
    if (preferences.darkMode) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [preferences.darkMode]);

  const toggleDarkMode = () => {
    setPreferences((prev) => ({ ...prev, darkMode: !prev.darkMode }));
  };

  const setAnimationSpeed = (speed: UserPreferences["animationSpeed"]) => {
    setPreferences((prev) => ({ ...prev, animationSpeed: speed }));
  };

  return {
    preferences,
    toggleDarkMode,
    setAnimationSpeed,
    isDark: preferences.darkMode,
  };
}
