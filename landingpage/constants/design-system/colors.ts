
export type ColorShade = { name: string; hex: string; tailwind: string };
export type ColorGroup = { name: string; shades: ColorShade[] };
export type ColorCategory = {
  id: string;
  name: string;
  metadata?: {
    description?: string;
  };
  groups: ColorGroup[];
};


export const brandColors: ColorShade[] = [
  {
    "name": "h1",
    "hex": "#407255",
    "tailwind": "bg-brand-h1"
  },
  {
    "name": "h2",
    "hex": "#39DBCA",
    "tailwind": "bg-brand-h2"
  },
  {
    "name": "h3",
    "hex": "#1F7B71",
    "tailwind": "bg-brand-h3"
  },
  {
    "name": "h4-main",
    "hex": "#31BBAC",
    "tailwind": "bg-brand-h4-main"
  },
  {
    "name": "h5",
    "hex": "#25A093",
    "tailwind": "bg-brand-h5"
  },
  {
    "name": "white-0",
    "hex": "#FFFFFF",
    "tailwind": "bg-brand-white-0"
  },
  {
    "name": "white-50",
    "hex": "#FFFFFF",
    "tailwind": "bg-brand-white-50"
  },
  {
    "name": "gray-50",
    "hex": "#B7B7B7",
    "tailwind": "bg-brand-gray-50"
  }
];
export const globalColors: ColorGroup[] = [
  {
    "name": "neutral",
    "shades": [
      {
        "name": "0",
        "hex": "#FFFFFF",
        "tailwind": "bg-global-neutral-0"
      },
      {
        "name": "10",
        "hex": "#FCFCFE",
        "tailwind": "bg-global-neutral-10"
      },
      {
        "name": "20",
        "hex": "#F7F9FB",
        "tailwind": "bg-global-neutral-20"
      },
      {
        "name": "30",
        "hex": "#F0F2F7",
        "tailwind": "bg-global-neutral-30"
      },
      {
        "name": "40",
        "hex": "#E8ECF3",
        "tailwind": "bg-global-neutral-40"
      },
      {
        "name": "50",
        "hex": "#E1E5EF",
        "tailwind": "bg-global-neutral-50"
      },
      {
        "name": "60",
        "hex": "#D9DFEB",
        "tailwind": "bg-global-neutral-60"
      },
      {
        "name": "70",
        "hex": "#A3A7B0",
        "tailwind": "bg-global-neutral-70"
      },
      {
        "name": "80",
        "hex": "#6D7076",
        "tailwind": "bg-global-neutral-80"
      },
      {
        "name": "90",
        "hex": "#36383B",
        "tailwind": "bg-global-neutral-90"
      },
      {
        "name": "100",
        "hex": "#000000",
        "tailwind": "bg-global-neutral-100"
      }
    ]
  },
  {
    "name": "red",
    "shades": [
      {
        "name": "50",
        "hex": "#FEF2F2",
        "tailwind": "bg-global-red-50"
      },
      {
        "name": "100",
        "hex": "#FEE2E2",
        "tailwind": "bg-global-red-100"
      },
      {
        "name": "200",
        "hex": "#FECACA",
        "tailwind": "bg-global-red-200"
      },
      {
        "name": "300",
        "hex": "#FCA5A5",
        "tailwind": "bg-global-red-300"
      },
      {
        "name": "400",
        "hex": "#F87171",
        "tailwind": "bg-global-red-400"
      },
      {
        "name": "500",
        "hex": "#EF4444",
        "tailwind": "bg-global-red-500"
      },
      {
        "name": "600",
        "hex": "#DC2626",
        "tailwind": "bg-global-red-600"
      },
      {
        "name": "700",
        "hex": "#B91C1C",
        "tailwind": "bg-global-red-700"
      },
      {
        "name": "800",
        "hex": "#991B1B",
        "tailwind": "bg-global-red-800"
      },
      {
        "name": "900",
        "hex": "#7F1D1D",
        "tailwind": "bg-global-red-900"
      }
    ]
  },
  {
    "name": "orange",
    "shades": [
      {
        "name": "50",
        "hex": "#FFF7ED",
        "tailwind": "bg-global-orange-50"
      },
      {
        "name": "100",
        "hex": "#FFEDD5",
        "tailwind": "bg-global-orange-100"
      },
      {
        "name": "200",
        "hex": "#FED7AA",
        "tailwind": "bg-global-orange-200"
      },
      {
        "name": "300",
        "hex": "#FDBA74",
        "tailwind": "bg-global-orange-300"
      },
      {
        "name": "400",
        "hex": "#FB923C",
        "tailwind": "bg-global-orange-400"
      },
      {
        "name": "500",
        "hex": "#F97316",
        "tailwind": "bg-global-orange-500"
      },
      {
        "name": "600",
        "hex": "#EA580C",
        "tailwind": "bg-global-orange-600"
      },
      {
        "name": "700",
        "hex": "#C2410C",
        "tailwind": "bg-global-orange-700"
      },
      {
        "name": "800",
        "hex": "#9A3412",
        "tailwind": "bg-global-orange-800"
      },
      {
        "name": "900",
        "hex": "#7C2D12",
        "tailwind": "bg-global-orange-900"
      }
    ]
  },
  {
    "name": "lime-yellow",
    "shades": [
      {
        "name": "50",
        "hex": "#FEFCE8",
        "tailwind": "bg-global-lime-yellow-50"
      },
      {
        "name": "100",
        "hex": "#FEF9C3",
        "tailwind": "bg-global-lime-yellow-100"
      },
      {
        "name": "200",
        "hex": "#FEF08A",
        "tailwind": "bg-global-lime-yellow-200"
      },
      {
        "name": "300",
        "hex": "#FDE047",
        "tailwind": "bg-global-lime-yellow-300"
      },
      {
        "name": "400",
        "hex": "#FACC15",
        "tailwind": "bg-global-lime-yellow-400"
      },
      {
        "name": "500",
        "hex": "#EAB308",
        "tailwind": "bg-global-lime-yellow-500"
      },
      {
        "name": "600",
        "hex": "#CA8A04",
        "tailwind": "bg-global-lime-yellow-600"
      },
      {
        "name": "700",
        "hex": "#A16207",
        "tailwind": "bg-global-lime-yellow-700"
      },
      {
        "name": "800",
        "hex": "#854D0E",
        "tailwind": "bg-global-lime-yellow-800"
      },
      {
        "name": "900",
        "hex": "#713F12",
        "tailwind": "bg-global-lime-yellow-900"
      }
    ]
  },
  {
    "name": "purple",
    "shades": [
      {
        "name": "50",
        "hex": "#FAF5FF",
        "tailwind": "bg-global-purple-50"
      },
      {
        "name": "100",
        "hex": "#F3E8FF",
        "tailwind": "bg-global-purple-100"
      },
      {
        "name": "200",
        "hex": "#E9D5FF",
        "tailwind": "bg-global-purple-200"
      },
      {
        "name": "300",
        "hex": "#D8B4FE",
        "tailwind": "bg-global-purple-300"
      },
      {
        "name": "400",
        "hex": "#C084FC",
        "tailwind": "bg-global-purple-400"
      },
      {
        "name": "500",
        "hex": "#A855F7",
        "tailwind": "bg-global-purple-500"
      },
      {
        "name": "600",
        "hex": "#9333EA",
        "tailwind": "bg-global-purple-600"
      },
      {
        "name": "700",
        "hex": "#7E22CE",
        "tailwind": "bg-global-purple-700"
      },
      {
        "name": "800",
        "hex": "#6B21A8",
        "tailwind": "bg-global-purple-800"
      },
      {
        "name": "900",
        "hex": "#581C87",
        "tailwind": "bg-global-purple-900"
      }
    ]
  },
  {
    "name": "green",
    "shades": [
      {
        "name": "50",
        "hex": "#F0FDF4",
        "tailwind": "bg-global-green-50"
      },
      {
        "name": "100",
        "hex": "#DCFCE7",
        "tailwind": "bg-global-green-100"
      },
      {
        "name": "200",
        "hex": "#BBF7D0",
        "tailwind": "bg-global-green-200"
      },
      {
        "name": "300",
        "hex": "#86EFAC",
        "tailwind": "bg-global-green-300"
      },
      {
        "name": "400",
        "hex": "#4ADE80",
        "tailwind": "bg-global-green-400"
      },
      {
        "name": "500",
        "hex": "#22C55E",
        "tailwind": "bg-global-green-500"
      },
      {
        "name": "600",
        "hex": "#16A34A",
        "tailwind": "bg-global-green-600"
      },
      {
        "name": "700",
        "hex": "#15803D",
        "tailwind": "bg-global-green-700"
      },
      {
        "name": "800",
        "hex": "#166534",
        "tailwind": "bg-global-green-800"
      },
      {
        "name": "900",
        "hex": "#14532D",
        "tailwind": "bg-global-green-900"
      }
    ]
  },
  {
    "name": "blue",
    "shades": [
      {
        "name": "50",
        "hex": "#EFF6FF",
        "tailwind": "bg-global-blue-50"
      },
      {
        "name": "100",
        "hex": "#DBEAFE",
        "tailwind": "bg-global-blue-100"
      },
      {
        "name": "200",
        "hex": "#BFDBFE",
        "tailwind": "bg-global-blue-200"
      },
      {
        "name": "300",
        "hex": "#93C5FD",
        "tailwind": "bg-global-blue-300"
      },
      {
        "name": "400",
        "hex": "#60A5FA",
        "tailwind": "bg-global-blue-400"
      },
      {
        "name": "500",
        "hex": "#3B82F6",
        "tailwind": "bg-global-blue-500"
      },
      {
        "name": "600",
        "hex": "#2563EB",
        "tailwind": "bg-global-blue-600"
      },
      {
        "name": "700",
        "hex": "#1D4ED8",
        "tailwind": "bg-global-blue-700"
      },
      {
        "name": "800",
        "hex": "#1E40AF",
        "tailwind": "bg-global-blue-800"
      },
      {
        "name": "900",
        "hex": "#1E3A8A",
        "tailwind": "bg-global-blue-900"
      }
    ]
  }
];
export const functionalColors: ColorGroup[] = [
  {
    "name": "informative",
    "shades": [
      {
        "name": "background-primary",
        "hex": "#3B82F6",
        "tailwind": "bg-functional-informative-background-primary"
      },
      {
        "name": "background-secondary",
        "hex": "#EFF6FF",
        "tailwind": "bg-functional-informative-background-secondary"
      },
      {
        "name": "background-tertiary",
        "hex": "#FFFFFF",
        "tailwind": "bg-functional-informative-background-tertiary"
      },
      {
        "name": "border-primary",
        "hex": "#3B82F6",
        "tailwind": "bg-functional-informative-border-primary"
      },
      {
        "name": "border-secondary",
        "hex": "#BFDBFE",
        "tailwind": "bg-functional-informative-border-secondary"
      },
      {
        "name": "border-tertiary",
        "hex": "#EFF6FF",
        "tailwind": "bg-functional-informative-border-tertiary"
      },
      {
        "name": "content-primary",
        "hex": "#3B82F6",
        "tailwind": "bg-functional-informative-content-primary"
      },
      {
        "name": "content-secondary",
        "hex": "#2563EB",
        "tailwind": "bg-functional-informative-content-secondary"
      },
      {
        "name": "content-tertiary",
        "hex": "#1D4ED8",
        "tailwind": "bg-functional-informative-content-tertiary"
      },
      {
        "name": "button-primary",
        "hex": "#3B82F6",
        "tailwind": "bg-functional-informative-button-primary"
      },
      {
        "name": "button-secondary",
        "hex": "#EFF6FF",
        "tailwind": "bg-functional-informative-button-secondary"
      }
    ]
  },
  {
    "name": "success",
    "shades": [
      {
        "name": "background-primary",
        "hex": "#22C55E",
        "tailwind": "bg-functional-success-background-primary"
      },
      {
        "name": "background-secondary",
        "hex": "#F0FDF4",
        "tailwind": "bg-functional-success-background-secondary"
      },
      {
        "name": "background-tertiary",
        "hex": "#FFFFFF",
        "tailwind": "bg-functional-success-background-tertiary"
      },
      {
        "name": "border-primary",
        "hex": "#22C55E",
        "tailwind": "bg-functional-success-border-primary"
      },
      {
        "name": "border-secondary",
        "hex": "#BBF7D0",
        "tailwind": "bg-functional-success-border-secondary"
      },
      {
        "name": "border-tertiary",
        "hex": "#F0FDF4",
        "tailwind": "bg-functional-success-border-tertiary"
      },
      {
        "name": "content-primary",
        "hex": "#22C55E",
        "tailwind": "bg-functional-success-content-primary"
      },
      {
        "name": "content-secondary",
        "hex": "#16A34A",
        "tailwind": "bg-functional-success-content-secondary"
      },
      {
        "name": "content-tertiary",
        "hex": "#15803D",
        "tailwind": "bg-functional-success-content-tertiary"
      },
      {
        "name": "button-primary",
        "hex": "#22C55E",
        "tailwind": "bg-functional-success-button-primary"
      },
      {
        "name": "button-secondary",
        "hex": "#F0FDF4",
        "tailwind": "bg-functional-success-button-secondary"
      }
    ]
  },
  {
    "name": "partial",
    "shades": [
      {
        "name": "success-background-primary",
        "hex": "#EAB308",
        "tailwind": "bg-functional-partial-success-background-primary"
      },
      {
        "name": "success-background-secondary",
        "hex": "#FEFCE8",
        "tailwind": "bg-functional-partial-success-background-secondary"
      },
      {
        "name": "success-background-tertiary",
        "hex": "#FFFFFF",
        "tailwind": "bg-functional-partial-success-background-tertiary"
      },
      {
        "name": "success-border-primary",
        "hex": "#EAB308",
        "tailwind": "bg-functional-partial-success-border-primary"
      },
      {
        "name": "success-border-secondary",
        "hex": "#FEF08A",
        "tailwind": "bg-functional-partial-success-border-secondary"
      },
      {
        "name": "success-border-tertiary",
        "hex": "#FEFCE8",
        "tailwind": "bg-functional-partial-success-border-tertiary"
      },
      {
        "name": "success-content-primary",
        "hex": "#EAB308",
        "tailwind": "bg-functional-partial-success-content-primary"
      },
      {
        "name": "success-content-secondary",
        "hex": "#CA8A04",
        "tailwind": "bg-functional-partial-success-content-secondary"
      },
      {
        "name": "success-content-tertiary",
        "hex": "#A16207",
        "tailwind": "bg-functional-partial-success-content-tertiary"
      },
      {
        "name": "success-button-primary",
        "hex": "#EAB308",
        "tailwind": "bg-functional-partial-success-button-primary"
      },
      {
        "name": "success-button-secondary",
        "hex": "#FEFCE8",
        "tailwind": "bg-functional-partial-success-button-secondary"
      }
    ]
  },
  {
    "name": "warning",
    "shades": [
      {
        "name": "background-primary",
        "hex": "#F97316",
        "tailwind": "bg-functional-warning-background-primary"
      },
      {
        "name": "background-secondary",
        "hex": "#FFF7ED",
        "tailwind": "bg-functional-warning-background-secondary"
      },
      {
        "name": "background-tertiary",
        "hex": "#FFFFFF",
        "tailwind": "bg-functional-warning-background-tertiary"
      },
      {
        "name": "border-primary",
        "hex": "#F97316",
        "tailwind": "bg-functional-warning-border-primary"
      },
      {
        "name": "border-secondary",
        "hex": "#FED7AA",
        "tailwind": "bg-functional-warning-border-secondary"
      },
      {
        "name": "border-tertiary",
        "hex": "#FFF7ED",
        "tailwind": "bg-functional-warning-border-tertiary"
      },
      {
        "name": "content-primary",
        "hex": "#F97316",
        "tailwind": "bg-functional-warning-content-primary"
      },
      {
        "name": "content-secondary",
        "hex": "#EA580C",
        "tailwind": "bg-functional-warning-content-secondary"
      },
      {
        "name": "content-tertiary",
        "hex": "#C2410C",
        "tailwind": "bg-functional-warning-content-tertiary"
      },
      {
        "name": "button-primary",
        "hex": "#F97316",
        "tailwind": "bg-functional-warning-button-primary"
      },
      {
        "name": "button-secondary",
        "hex": "#FFF7ED",
        "tailwind": "bg-functional-warning-button-secondary"
      }
    ]
  },
  {
    "name": "error",
    "shades": [
      {
        "name": "background-primary",
        "hex": "#EF4444",
        "tailwind": "bg-functional-error-background-primary"
      },
      {
        "name": "background-secondary",
        "hex": "#FEF2F2",
        "tailwind": "bg-functional-error-background-secondary"
      },
      {
        "name": "background-tertiary",
        "hex": "#FFFFFF",
        "tailwind": "bg-functional-error-background-tertiary"
      },
      {
        "name": "border-primary",
        "hex": "#EF4444",
        "tailwind": "bg-functional-error-border-primary"
      },
      {
        "name": "border-secondary",
        "hex": "#FECACA",
        "tailwind": "bg-functional-error-border-secondary"
      },
      {
        "name": "border-tertiary",
        "hex": "#FEF2F2",
        "tailwind": "bg-functional-error-border-tertiary"
      },
      {
        "name": "content-primary",
        "hex": "#EF4444",
        "tailwind": "bg-functional-error-content-primary"
      },
      {
        "name": "content-secondary",
        "hex": "#DC2626",
        "tailwind": "bg-functional-error-content-secondary"
      },
      {
        "name": "content-tertiary",
        "hex": "#B91C1C",
        "tailwind": "bg-functional-error-content-tertiary"
      },
      {
        "name": "button-primary",
        "hex": "#EF4444",
        "tailwind": "bg-functional-error-button-primary"
      },
      {
        "name": "button-secondary",
        "hex": "#FEF2F2",
        "tailwind": "bg-functional-error-button-secondary"
      }
    ]
  },
  {
    "name": "pending",
    "shades": [
      {
        "name": "background-primary",
        "hex": "#A855F7",
        "tailwind": "bg-functional-pending-background-primary"
      },
      {
        "name": "background-secondary",
        "hex": "#FAF5FF",
        "tailwind": "bg-functional-pending-background-secondary"
      },
      {
        "name": "background-tertiary",
        "hex": "#FFFFFF",
        "tailwind": "bg-functional-pending-background-tertiary"
      },
      {
        "name": "border-primary",
        "hex": "#A855F7",
        "tailwind": "bg-functional-pending-border-primary"
      },
      {
        "name": "border-secondary",
        "hex": "#E9D5FF",
        "tailwind": "bg-functional-pending-border-secondary"
      },
      {
        "name": "border-tertiary",
        "hex": "#FAF5FF",
        "tailwind": "bg-functional-pending-border-tertiary"
      },
      {
        "name": "content-primary",
        "hex": "#A855F7",
        "tailwind": "bg-functional-pending-content-primary"
      },
      {
        "name": "content-secondary",
        "hex": "#9333EA",
        "tailwind": "bg-functional-pending-content-secondary"
      },
      {
        "name": "content-tertiary",
        "hex": "#7E22CE",
        "tailwind": "bg-functional-pending-content-tertiary"
      },
      {
        "name": "button-primary",
        "hex": "#A855F7",
        "tailwind": "bg-functional-pending-button-primary"
      },
      {
        "name": "button-secondary",
        "hex": "#FAF5FF",
        "tailwind": "bg-functional-pending-button-secondary"
      }
    ]
  }
];


export const themeColors: ColorGroup[] = [
  {
    name: "Base",
    shades: [
      { name: "background", hex: "#FFFFFF", tailwind: "bg-background" },
      { name: "foreground", hex: "#36383B", tailwind: "bg-foreground" },
    ]
  },
  {
    name: "Card",
    shades: [
      { name: "card", hex: "#FFFFFF", tailwind: "bg-card" },
      { name: "card-foreground", hex: "#36383B", tailwind: "bg-card-foreground" },
    ]
  },
  {
    name: "Popover",
    shades: [
      { name: "popover", hex: "#FFFFFF", tailwind: "bg-popover" },
      { name: "popover-foreground", hex: "#36383B", tailwind: "bg-popover-foreground" },
    ]
  },
  {
    name: "Primary",
    shades: [
      { name: "primary", hex: "#31BBAC", tailwind: "bg-primary" },
      { name: "primary-foreground", hex: "#F7F9FB", tailwind: "bg-primary-foreground" },
    ]
  },
  {
    name: "Secondary",
    shades: [
      { name: "secondary", hex: "#F0F2F7", tailwind: "bg-secondary" },
      { name: "secondary-foreground", hex: "#36383B", tailwind: "bg-secondary-foreground" },
    ]
  },
  {
    name: "Muted",
    shades: [
      { name: "muted", hex: "#F7F9FB", tailwind: "bg-muted" },
      { name: "muted-foreground", hex: "#A3A7B0", tailwind: "bg-muted-foreground" },
    ]
  },
  {
    name: "Accent",
    shades: [
      { name: "accent", hex: "#E1E5EF", tailwind: "bg-accent" },
      { name: "accent-foreground", hex: "#000000", tailwind: "bg-accent-foreground" },
    ]
  },
  {
    name: "Destructive",
    shades: [
      { name: "destructive", hex: "#EF4444", tailwind: "bg-destructive" },
      { name: "destructive-foreground", hex: "#B91C1C", tailwind: "bg-destructive-foreground" },
    ]
  },
  {
    name: "Form",
    shades: [
      { name: "border", hex: "#E8ECF3", tailwind: "bg-border" },
      { name: "input", hex: "#E8ECF3", tailwind: "bg-input" },
      { name: "ring", hex: "#31BBAC", tailwind: "bg-ring" },
    ]
  },
  {
    name: "Chart",
    shades: [
      { name: "chart-1", hex: "#F97316", tailwind: "bg-chart-1" },
      { name: "chart-2", hex: "#22C55E", tailwind: "bg-chart-2" },
      { name: "chart-3", hex: "#3B82F6", tailwind: "bg-chart-3" },
      { name: "chart-4", hex: "#EAB308", tailwind: "bg-chart-4" },
      { name: "chart-5", hex: "#A855F7", tailwind: "bg-chart-5" },
    ]
  },
  {
    name: "Sidebar",
    shades: [
      { name: "sidebar", hex: "#F7F9FB", tailwind: "bg-sidebar" },
      { name: "sidebar-foreground", hex: "#36383B", tailwind: "bg-sidebar-foreground" },
      { name: "sidebar-primary", hex: "#31BBAC", tailwind: "bg-sidebar-primary" },
      { name: "sidebar-primary-foreground", hex: "#F7F9FB", tailwind: "bg-sidebar-primary-foreground" },
      { name: "sidebar-accent", hex: "#E1E5EF", tailwind: "bg-sidebar-accent" },
      { name: "sidebar-accent-foreground", hex: "#000000", tailwind: "bg-sidebar-accent-foreground" },
      { name: "sidebar-border", hex: "#E8ECF3", tailwind: "bg-sidebar-border" },
      { name: "sidebar-ring", hex: "#31BBAC", tailwind: "bg-sidebar-ring" },
    ]
  }
];

export const colorCategories: ColorCategory[] = [
  {
    id: "theme",
    name: "Theme Colors",
    metadata: { description: "Semantic colors defined in globals.css for the current theme." },
    groups: themeColors,
  },
  {
    id: "brand",
    name: "Brand Colors",
    metadata: { description: "Core brand colors used across the application." },
    groups: [{ name: "Brand", shades: brandColors }],
  },
  {
    id: "global",
    name: "Global Colors",
    metadata: { description: "Global color palette and scales." },
    groups: globalColors,
  },
  {
    id: "functional",
    name: "Functional Colors",
    metadata: { description: "Colors for semantic states (informative, success, warning, error, etc)." },
    groups: functionalColors,
  }
];
