const palette = {
  night: {
    950: "#070908",
    900: "#0b0d0c",
    850: "#101311",
    800: "#141815",
    700: "#1c211d",
    600: "#262c27",
    500: "#343b35",
    400: "#4a524b",
  },
  bone: {
    50: "#f4eedf",
    100: "#e8dfc9",
    200: "#d6cbb0",
    300: "#b9ae93",
    400: "#8f8873",
    500: "#6b6656",
  },
  brass: {
    200: "#ead39b",
    300: "#dcbb72",
    400: "#c9a35a",
    500: "#a8843f",
    600: "#7d612c",
    700: "#4f3e1d",
  },
  hanko: {
    300: "#e0645a",
    400: "#cc3b30",
    500: "#b3261e",
    600: "#871a14",
    700: "#55100c",
  },
  spirit: {
    200: "#bfeedb",
    300: "#8fdcbc",
    400: "#6fc2a0",
    500: "#3f9a78",
    600: "#24604b",
  },
  sodium: {
    300: "#f2b469",
    400: "#e08a2c",
    500: "#b8661a",
  },
} as const;

const colors = {
  bg: {
    page: palette.night[900],
    sunken: palette.night[950],
  },
  surface: {
    1: palette.night[850],
    2: palette.night[800],
    3: palette.night[700],
    paper: palette.bone[100],
  },
  fg: {
    1: palette.bone[50],
    2: palette.bone[200],
    3: palette.bone[400],
    disabled: palette.bone[500],
    onPaper: palette.night[900],
    onAccent: palette.night[950],
  },
  accent: {
    base: palette.brass[400],
    hover: palette.brass[300],
    press: palette.brass[500],
  },
  danger: palette.hanko[400],
  dangerStrong: palette.hanko[500],
  success: palette.spirit[400],
  warning: palette.sodium[400],
  info: palette.spirit[300],
  border: {
    hair: "rgba(232,223,201,.12)",
    1: "rgba(232,223,201,.22)",
    strong: "rgba(232,223,201,.45)",
    brass: palette.brass[500],
    focus: palette.brass[300],
  },
  link: {
    base: palette.brass[300],
    hover: palette.bone[50],
  },
  scrim: "rgba(7,9,8,.78)",
  selection: {
    bg: palette.hanko[500],
    fg: palette.bone[50],
  },
} as const;

const typography = {
  fontImportUrl:
    "https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400..900;1,6..96,400..900&family=Spectral:ital,wght@0,300;0,400;0,500;0,600;1,400&family=Courier+Prime:wght@400;700&family=Shippori+Mincho+B1:wght@500;700;800&display=swap",
  family: {
    display: '"Bodoni Moda", "Didot", "Bodoni 72", serif',
    body: '"Spectral", "Georgia", serif',
    mono: '"Courier Prime", "Courier New", monospace',
    kanji: '"Shippori Mincho B1", "Yu Mincho", "Hiragino Mincho ProN", serif',
  },
  size: {
    mega: "clamp(64px, 10vw, 152px)",
    display: "clamp(48px, 6.4vw, 96px)",
    h1: "56px",
    h2: "40px",
    h3: "28px",
    h4: "21px",
    bodyLg: "19px",
    body: "17px",
    bodySm: "15px",
    label: "13px",
    micro: "11px",
  },
  lineHeight: {
    tight: 0.92,
    heading: 1.05,
    body: 1.6,
    label: 1.3,
  },
  letterSpacing: {
    mega: "-0.02em",
    display: "-0.01em",
    caps: "0.18em",
    label: "0.22em",
    body: "0",
  },
  weight: {
    display: 800,
    heading: 700,
    body: 400,
    strong: 600,
  },
} as const;

const space = {
  1: "4px",
  2: "8px",
  3: "12px",
  4: "16px",
  5: "24px",
  6: "32px",
  7: "48px",
} as const;

const radius = {
  sm: "2px",
  md: "3px",
  pill: "999px",
} as const;

export const theme = {
  palette,
  colors,
  typography,
  space,
  radius,
} as const;

export type Theme = typeof theme;
export default theme;
