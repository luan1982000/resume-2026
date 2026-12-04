export const THEMES = {
  LIGHT: "light",
  DARK: "dark",
} as const;

export type ThemeMode = (typeof THEMES)[keyof typeof THEMES];

export const TABS = {
  HOME: "Home",
  ABOUT: "About",
  PROJECT: "Projects",
  ACHIEVEMENT: "Achievements",
  ACHIVEVEMENT: "Achievements",
  CONTACT: "Contact",
  BUY_ME_COFFEE: "Donate",
} as const;

export const ROUTES = {
  HOME: "/",
  ABOUT: "/about",
  PROJECT: "/project",
  ACHIEVEMENT: "/achievement",
  CONTACT: "/contact",
  DONATE: "/donate",
} as const;
