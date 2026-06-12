// ─── Threads design tokens ───────────────────────────────────────────────
// Single source of truth for the app's look. Import from here instead of
// hard-coding hex values inside components.

// Backgrounds (darkest → lightest)
export const bgDeep = "#0B0E14"; // app canvas
export const bgSurface = "#10141C"; // sidebars / panels
export const bgElevated = "#161C26"; // cards, header, dialogs
export const bgHover = "#1D2531"; // hover states
export const bgInput = "#1A2230"; // text fields

// Borders
export const borderSubtle = "#222A38";
export const borderStrong = "#2F3B52";

// Text
export const textPrimary = "#E8ECF4";
export const textSecondary = "#9AA4B8";
export const textMuted = "#5F6B80";

// Accent (indigo-violet) — the brand colour
export const accent = "#7C5CFC";
export const accentDark = "#6847E8";
export const accentSoft = "rgba(124, 92, 252, 0.16)";
export const accentGradient = "linear-gradient(135deg, #7C5CFC 0%, #4D9FFF 100%)";
export const accentTextGradient = "linear-gradient(90deg, #9D7FFF 0%, #4D9FFF 100%)";

// Semantic
export const online = "#34D399";
export const danger = "#F87171";
export const dangerSoft = "rgba(248, 113, 113, 0.14)";
export const warning = "#FBBF24";
export const info = "#4D9FFF";
export const infoSoft = "rgba(77, 159, 255, 0.16)";

// Message bubbles
export const bubbleMine = "linear-gradient(135deg, #6847E8 0%, #7C5CFC 100%)";
export const bubbleTheirs = bgElevated;

// ─── Legacy aliases (kept so older imports keep working) ─────────────────
export const grayColor = bgSurface;
export const matBlack = bgDeep;
export const lightBlue = info;
export const orange = warning;
export const orangeLight = "rgba(251, 191, 36, 0.2)";
export const purple = accent;
export const purpleLight = accentSoft;
export const headerColour = bgElevated;
export const bgcolour = bgDeep;
export const bgGradient = accentGradient;
