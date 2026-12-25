/** @type {import('tailwindcss').Config} */
const v = (name) => `rgb(var(--${name}) / <alpha-value>)`;

/**
 * Редизайн 2026-12: черно-бяло. Вътрешните страници са писани за тъмен фон (text-white, bg-white/[0.04], slate-*),
 * затова `white`, `slate`, `ink` и `accent` минават през променливи в src/index.css и там са обърнати за светъл фон.
 * Новите секции ползват само paper / night / fog / line / mute, които значат точно каквото пише.
 */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Sofia Sans Variable"', "ui-sans-serif", "system-ui", "sans-serif"],
      },
      colors: {
        paper: "#ffffff",
        night: "#0a0a0a",
        fog: "#f4f4f3",
        line: "#e2e2e0",
        mute: "#565654",
        white: v("white"),
        ink: { DEFAULT: v("ink"), panel: v("ink-panel"), raised: v("ink-raised") },
        accent: { DEFAULT: v("accent"), text: v("accent-text") },
        slate: Object.fromEntries([50, 100, 200, 300, 400, 500, 600, 700, 800, 900].map((n) => [n, v(`slate-${n}`)])),
      },
    },
  },
  plugins: [],
};
