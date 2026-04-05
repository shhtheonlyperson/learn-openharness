"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import {
  LOCALE_COOKIE_NAME,
  THEME_COOKIE_NAME,
  type LocalePreference,
  type ThemePreference,
} from "@/lib/preferences";

type PreferenceControlsProps = {
  labels: {
    title: string;
    themeLabel: string;
    localeLabel: string;
    options: {
      system: string;
      light: string;
      dark: string;
      auto: string;
      en: string;
      zh_TW: string;
    };
  };
  initialThemePreference: ThemePreference;
  initialLocalePreference: LocalePreference;
};

const COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

function writeCookie(name: string, value: string) {
  document.cookie = `${name}=${encodeURIComponent(value)}; path=/; max-age=${COOKIE_MAX_AGE}; samesite=lax`;
}

export function PreferenceControls({
  labels,
  initialThemePreference,
  initialLocalePreference,
}: PreferenceControlsProps) {
  const router = useRouter();
  const [themePreference, setThemePreference] = useState(initialThemePreference);
  const [localePreference, setLocalePreference] = useState(initialLocalePreference);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    if (themePreference === "system") {
      document.documentElement.removeAttribute("data-theme");
      return;
    }

    document.documentElement.dataset.theme = themePreference;
  }, [themePreference]);

  function handleThemeChange(nextThemePreference: ThemePreference) {
    setThemePreference(nextThemePreference);
    writeCookie(THEME_COOKIE_NAME, nextThemePreference);
  }

  function handleLocaleChange(nextLocalePreference: LocalePreference) {
    setLocalePreference(nextLocalePreference);
    writeCookie(LOCALE_COOKIE_NAME, nextLocalePreference);

    startTransition(() => {
      router.refresh();
    });
  }

  return (
    <div className="preference-panel surface-card p-4 sm:p-5">
      <p className="study-label">{labels.title}</p>

      <div className="mt-4 grid gap-4">
        <div className="preference-group">
          <p className="study-label">{labels.themeLabel}</p>
          <div className="preference-segment" role="group" aria-label={labels.themeLabel}>
            {(
              [
                ["system", labels.options.system],
                ["light", labels.options.light],
                ["dark", labels.options.dark],
              ] as const
            ).map(([value, label]) => (
              <button
                key={value}
                type="button"
                className="preference-button"
                data-active={themePreference === value}
                aria-pressed={themePreference === value}
                onClick={() => handleThemeChange(value)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="preference-group">
          <p className="study-label">{labels.localeLabel}</p>
          <div className="preference-segment" role="group" aria-label={labels.localeLabel}>
            {(
              [
                ["auto", labels.options.auto],
                ["en", labels.options.en],
                ["zh_TW", labels.options.zh_TW],
              ] as const
            ).map(([value, label]) => (
              <button
                key={value}
                type="button"
                className="preference-button"
                data-active={localePreference === value}
                aria-pressed={localePreference === value}
                disabled={isPending}
                onClick={() => handleLocaleChange(value)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
