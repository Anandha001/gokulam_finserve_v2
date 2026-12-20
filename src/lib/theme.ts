/**
 * Sovereign Private Banking color tokens for SVG charts, sliders, OG images,
 * and inline style props. Kept in sync with `@theme` in `src/app/globals.css`.
 */
export const THEME_COLORS = {
  navy: "#0B1F3A",
  navyDeep: "#061326",
  navyMid: "#14325B",
  navyWash: "#EEF3F9",

  canvas: "#F8FAFC",
  surface: "#FFFFFF",
  surfaceSubtle: "#F1F5F9",

  ink: "#0F172A",
  inkMuted: "#475569",
  mist: "#CBD5E1",
  hairline: "#E2E8F0",

  gold: "#C6922E",
  goldBright: "#E3B857",
  goldDeep: "#9A6E1C",
  goldWash: "#FBF6EA",

  emerald: "#057A55",
  emeraldDeep: "#045D41",
  emeraldWash: "#ECFDF5",

  amber: "#B47818",
  amberDeep: "#8A5A0F",
  amberWash: "#FEF8EC",

  sapphire: "#1D4ED8",
  sapphireDeep: "#1E3A8A",
  sapphireWash: "#EFF6FF",

  teal: "#0F766E",
  tealDeep: "#115E59",
  tealWash: "#F0FDFA",

  danger: "#BE123C",
  dangerWash: "#FFF1F2",
} as const;

export const SLIDER_GRADIENTS = {
  gold: ["#9A6E1C", "#E3B857"],
  navy: ["#0B1F3A", "#1E4478"],
  emerald: ["#045D41", "#10B981"],
  amber: ["#8A5A0F", "#D9A036"],
  sapphire: ["#1E3A8A", "#3B82F6"],
  teal: ["#115E59", "#14B8A6"],
} as const;

export type SliderGradientKey = keyof typeof SLIDER_GRADIENTS;
