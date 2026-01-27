import { useState, useEffect } from "react";

type ThemeMode = "light" | "dark" | "system";


function App() {
    const [themeMode, setThemeMode] = useState<ThemeMode>(() => {
        const saved = localStorage.getItem("theme-mode");
        return (saved as ThemeMode) || "system";
    });

    const [isDark, setIsDark] = useState(false);

    useEffect(() => {
        const root = document.documentElement;
        const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

        const applyTheme = () => {
            if (themeMode === "dark") {
                root.classList.add("dark");
                setIsDark(true);
            } else if (themeMode === "light") {
                root.classList.remove("dark");
                setIsDark(false);
            } else {
                // system mode
                if (mediaQuery.matches) {
                    root.classList.add("dark");
                    setIsDark(true);
                } else {
                    root.classList.remove("dark");
                    setIsDark(false);
                }
            }
        };

        applyTheme();
        localStorage.setItem("theme-mode", themeMode);

        const handler = () => {
            if (themeMode === "system") {
                applyTheme();
            }
        };

        mediaQuery.addEventListener("change", handler);
        return () => mediaQuery.removeEventListener("change", handler);
    }, [themeMode]);

    const cycleTheme = () => {
        const modes: ThemeMode[] = ["light", "dark", "system"];
        const currentIndex = modes.indexOf(themeMode);
        const nextIndex = (currentIndex + 1) % modes.length;
        setThemeMode(modes[nextIndex]);
    };

    return (
        <div className="min-h-screen bg-background text-text transition-colors duration-200">
            <div className="container mx-auto p-8">
                <div className="flex items-center justify-between mb-8">
                    <h1 className="text-4xl font-bold text-primary">
                        Glen Raven Unified App
                    </h1>
                    <button
                        onClick={cycleTheme}
                        className="px-4 py-2 rounded-lg bg-primary text-white hover:opacity-80 transition-opacity font-medium"
                    >
                        Theme: {themeMode}{" "}
                        {themeMode === "system" &&
                            `(${isDark ? "dark" : "light"})`}
                    </button>
                </div>

                <div className="grid gap-6 max-w-2xl">
                    <div className="p-6 rounded-lg bg-surface border border-border">
                        <h2 className="text-2xl font-semibold mb-4 text-primary">
                            Theme Controls
                        </h2>
                        <div className="flex gap-4">
                            <button
                                onClick={() => setThemeMode("light")}
                                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                                    themeMode === "light"
                                        ? "bg-primary text-white"
                                        : "bg-surface border border-border hover:bg-border"
                                }`}
                            >
                                ☀️ Light
                            </button>
                            <button
                                onClick={() => setThemeMode("dark")}
                                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                                    themeMode === "dark"
                                        ? "bg-primary text-white"
                                        : "bg-surface border border-border hover:bg-border"
                                }`}
                            >
                                🌙 Dark
                            </button>
                            <button
                                onClick={() => setThemeMode("system")}
                                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                                    themeMode === "system"
                                        ? "bg-primary text-white"
                                        : "bg-surface border border-border hover:bg-border"
                                }`}
                            >
                                💻 System
                            </button>
                        </div>
                    </div>

                    <div className="p-6 rounded-lg bg-surface border border-border">
                        <h3 className="text-xl font-semibold mb-2">
                            Current Status
                        </h3>
                        <p className="text-text-secondary">
                            Selected Mode: <strong>{themeMode}</strong>
                        </p>
                        <p className="text-text-secondary">
                            Active Theme:{" "}
                            <strong>{isDark ? "Dark" : "Light"}</strong>
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="p-4 rounded-lg bg-primary text-white">
                            <p className="font-semibold">Primary Color</p>
                        </div>
                        <div className="p-4 rounded-lg bg-secondary text-white">
                            <p className="font-semibold">Secondary Color</p>
                        </div>
                        <div className="p-4 rounded-lg bg-tertiary text-white">
                            <p className="font-semibold">Tertiary Color</p>
                        </div>
                        <div className="p-4 rounded-lg bg-success text-white">
                            <p className="font-semibold">Success Color</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default App;
