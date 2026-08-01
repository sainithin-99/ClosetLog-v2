import { Moon, Sun } from "lucide-react";

import Page from "../components/ui/Page";
import Card from "../components/ui/Card";

import { useTheme } from "../context/ThemeContext";

export default function Settings() {
  const { theme, toggleTheme } = useTheme();

  return (
    <Page>
      <div className="space-y-6">

        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Settings
          </h1>

          <p className="mt-2 text-neutral-500 dark:text-neutral-400">
            Customize your ClosetLog experience.
          </p>
        </div>

        {/* Theme */}

        <Card className="p-5">

          <div className="flex items-center justify-between">

            <div className="flex items-center gap-4">

              <div className="rounded-2xl bg-neutral-100 p-3 dark:bg-neutral-800">
                {theme === "dark" ? (
                  <Moon size={22} />
                ) : (
                  <Sun size={22} />
                )}
              </div>

              <div>
                <h2 className="font-semibold">
                  Dark Mode
                </h2>

                <p className="text-sm text-neutral-500 dark:text-neutral-400">
                  Switch between light and dark theme.
                </p>
              </div>

            </div>

            <button
              onClick={toggleTheme}
              className={`relative h-8 w-14 rounded-full transition ${
                theme === "dark"
                  ? "bg-blue-600"
                  : "bg-neutral-300"
              }`}
            >
              <span
                className={`absolute top-1 h-6 w-6 rounded-full bg-white transition ${
                  theme === "dark"
                    ? "left-7"
                    : "left-1"
                }`}
              />
            </button>

          </div>

        </Card>

        {/* About */}

        <Card className="p-5">

          <h2 className="font-semibold">
            ClosetLog
          </h2>

          <p className="mt-2 text-sm text-neutral-500 dark:text-neutral-400">
            Version 2.0
          </p>

          <p className="mt-4 text-sm text-neutral-500 dark:text-neutral-400">
            Built with React, Vite and ❤️
          </p>

        </Card>

      </div>
    </Page>
  );
}