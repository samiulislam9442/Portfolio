import type { Config } from "tailwindcss";

// CSS-variable colors that still support Tailwind opacity modifiers (bg-primary/10, text-muted/60 …).
const v = (name: string) => (({ opacityValue }: { opacityValue?: string }) =>
  opacityValue === undefined || opacityValue === "1"
    ? `var(--${name})`
    : `color-mix(in srgb, var(--${name}) ${Number(opacityValue) * 100}%, transparent)`) as unknown as string;

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: v("background"),
        surface: v("surface"),
        card: v("card"),
        foreground: v("foreground"),
        muted: v("muted"),
        primary: v("primary"),
        accent: v("accent"),
        border: v("border"),
        fire: v("fire"),
        electric: v("electric"),
        violet: v("violet"),
        destructive: v("destructive"),
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "monospace"],
      },
      keyframes: {
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
        pulseRing: { "0%": { transform: "scale(.8)", opacity: ".7" }, "100%": { transform: "scale(2.2)", opacity: "0" } },
      },
      animation: { marquee: "marquee 38s linear infinite", pulseRing: "pulseRing 2.4s ease-out infinite" },
    },
  },
  plugins: [],
};
export default config;
