import { defineTheme } from "@/kit/customizer/settings"
import { LIBRARY_PRESETS } from "@/kit/theme/library"

/**
 * Chronicle's look, as the Kit customizer sees it. The default preset is the
 * slate and cobalt theme in app/globals.css, so its token lists are empty; the
 * Kit's library presets restyle every surface for anyone who wants another
 * world. `config/theme.test.ts` checks every preset against the Kit contract.
 */
export const THEME = defineTheme({
  defaults: {
    preset: "zozopeak-harbor",
    custom: null,
    radius: "0.625rem",
    font: "hanken",
    scale: "md",
    contentWidth: "full",
    sidebarVariant: "inset",
    sidebarCollapsible: "icon",
    layout: "sidebar",
    direction: "ltr",
  },
  presets: [
    {
      id: "default",
      name: "Chronicle",
      swatches: ["oklch(0.515 0.19 263)", "oklch(0.215 0.028 264)", "oklch(0.974 0.006 255)", "oklch(0.62 0.12 228)"],
      radius: "0.625rem",
      light: {},
      dark: {},
    },
    {
      id: "zozopeak-harbor",
      name: "ZoZoPeak · Harbor",
      swatches: ["#0b172a", "#e7bb67", "#72c5cf", "#f7f2e8"],
      radius: "0.875rem",
      light: {
        background: "#f6f7fa", foreground: "#101f32", card: "#ffffff",
        "card-foreground": "#101f32", popover: "#ffffff", "popover-foreground": "#101f32",
        primary: "#76500d", "primary-foreground": "#ffffff", secondary: "#eef1f7",
        "secondary-foreground": "#101f32", muted: "#eef1f7", "muted-foreground": "#4c5c71",
        accent: "#fcf2de", "accent-foreground": "#624008", border: "#dce3ed",
        input: "#cfd9e7", ring: "#82550b", sidebar: "#edf1f7",
        "sidebar-foreground": "#101f32", "sidebar-primary": "#76500d",
        "sidebar-primary-foreground": "#ffffff", "sidebar-accent": "#e4e9f2",
        "sidebar-accent-foreground": "#101f32", "sidebar-border": "#dce3ed",
        "sidebar-ring": "#82550b", "chart-1": "#95661a", "chart-2": "#167682",
        "chart-3": "#506ba7", "chart-4": "#7189b6", "chart-5": "#9eacc9",
      },
      dark: {
        background: "#091322", foreground: "#f4f2ee", card: "#101e33",
        "card-foreground": "#f4f2ee", popover: "#152741", "popover-foreground": "#f4f2ee",
        primary: "#e7bb67", "primary-foreground": "#221500", secondary: "#1d2c44",
        "secondary-foreground": "#f4f2ee", muted: "#1b2b42", "muted-foreground": "#b0bed1",
        accent: "#29324a", "accent-foreground": "#ffe0a6", border: "#2c3d56",
        input: "#43546d", ring: "#e7bb67", sidebar: "#0b172a",
        "sidebar-foreground": "#f4f2ee", "sidebar-primary": "#e7bb67",
        "sidebar-primary-foreground": "#221500", "sidebar-accent": "#1a2a43",
        "sidebar-accent-foreground": "#f4f2ee", "sidebar-border": "#2c3d56",
        "sidebar-ring": "#e7bb67", "chart-1": "#e7bb67", "chart-2": "#72c5cf",
        "chart-3": "#96ade9", "chart-4": "#657fb0", "chart-5": "#495a7b",
      },
    },
    ...LIBRARY_PRESETS,
  ],
  fonts: [
    { id: "hanken", label: "Hanken Grotesk", variable: "var(--font-hanken)" },
    { id: "system", label: "System UI", variable: "ui-sans-serif, system-ui, sans-serif" },
  ],
})
