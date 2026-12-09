import type { Config } from "tailwindcss";
import tailwindcssPlugin from "tailwindcss/plugin";
import pluginContainerQueries from "@tailwindcss/container-queries";
import pluginTypography from "@tailwindcss/typography";
import reduce from "lodash-es/reduce";

import { darkRootClass, twPrefix } from "./src/config/vars.env.public";
import { displayDefaults } from "./src/assets/breakpoints";

export default {
  darkMode: ["selector", `.${darkRootClass}`],

  prefix: twPrefix,

  corePlugins: {
    preflight: false,
  },

  content: ["./index.html", "./src/**/*.{vue,js,ts,jsx,tsx}"],

  // Keep empty unless you *need* dynamic class support
  safelist: [
    { pattern: /^t-(bg|text|border|ring|outline|divide)-q-(.+)$/ },
    { pattern: /^t-(bg|text|border|ring|outline|divide)-q-(.+)\/\d+$/ },
  ],

  // Keep empty unless you intentionally want to prevent some utilities
  blocklist: [],

  theme: {
    extend: {
      screens: reduce(
        displayDefaults?.thresholds ?? {},
        (res, val, breakpoint) => {
          res[breakpoint] = `${val}px`;
          return res;
        },
        <any>{},
      ),

      colors: {
        current: "currentColor",
        transparent: "transparent",
        q: reduce(
          [
            "primary",
            "secondary",
            "accent",

            "positive",
            "negative",
            "info",
            "warning",

            "dark",
            "dark-page",

            "primary-variant",
            "ui",
            "on-surface",
            "surface",
            "surface-variant",
          ],
          (res, color) => {
            res[color] =
              `color-mix(in srgb, var(--q-${color}) calc(<alpha-value> * 100%), transparent)`;
            return res;
          },
          <any>{},
        ),
      },

      fontFamily: {
        "app-base": "var(--app-ff-base)",
        "app-sans": "var(--app-ff-sans)",
        "app-serif": "var(--app-ff-serif)",
        "app-mono": "var(--app-ff-mono)",
        "app-comic": "var(--app-ff-comic)",
      },

      textShadow: {
        sm: "0 1px 2px rgba(0, 0, 0, 0.5)",
        md: "0 2px 4px rgba(0, 0, 0, 0.5)",
        lg: "0 4px 8px rgba(0, 0, 0, 0.5)",
        xl: "0 8px 16px rgba(0, 0, 0, 0.5)",
        glow: "0 0 20px rgba(255, 255, 255, 0.8)",
        neon: "0 0 10px rgba(0, 255, 255, 0.8), 0 0 20px rgba(0, 255, 255, 0.6)",
        "3d": "0 1px 0 #999, 0 2px 0 #888, 0 3px 0 #777, 0 4px 0 #666, 0 5px 0 #555",
      },

      filterShadow: {
        sm: "drop-shadow(0 1px 2px rgba(0, 0, 0, 0.3))",
        md: "drop-shadow(0 2px 4px rgba(0, 0, 0, 0.3))",
        lg: "drop-shadow(0 4px 8px rgba(0, 0, 0, 0.3))",
        xl: "drop-shadow(0 8px 16px rgba(0, 0, 0, 0.3))",
        "2xl": "drop-shadow(0 12px 24px rgba(0, 0, 0, 0.3))",
        glow: "drop-shadow(0 0 20px rgba(255, 255, 255, 0.8))",
        neon: "drop-shadow(0 0 10px rgba(0, 255, 255, 0.8)) drop-shadow(0 0 20px rgba(0, 255, 255, 0.6))",
        colored: "drop-shadow(4px 4px 8px rgba(255, 0, 0, 0.4))",
        sharp: "drop-shadow(2px 2px 0px rgba(0, 0, 0, 0.3))",
        soft: "drop-shadow(0 8px 20px rgba(0, 0, 0, 0.15))",
      },

      // #https://github.com/tailwindlabs/tailwindcss-container-queries
      containers: {
        // custom contaniner sizes
        "chars-default": "81ch",
        "chars-comfortable": "71ch",
        "chars-compact": "51ch",
      },
    },
  },

  plugins: [
    pluginContainerQueries,
    pluginTypography,

    // text-shadow
    tailwindcssPlugin((_) => {
      const utilities = reduce(
        _.theme("textShadow", {}),
        (accum, value, key) => [
          ...accum,
          { [`.text-shadow-${key}`]: { "text-shadow": value } },
        ],
        <any[]>[],
      );
      // _.addUtilities(utilities, ["responsive", "hover"]);
      _.addUtilities(utilities);
    }),

    // filter: drop-shadow
    tailwindcssPlugin((_) => {
      const filterUtilities = reduce(
        _.theme("filterShadow", {}),
        (accum, value, key) => [
          ...accum,
          {
            [`.filter-shadow-${key}`]: {
              filter: value,
              // WebKit prefix for Safari compatibility
              "-webkit-filter": value,
            },
          },
        ],
        <any[]>[],
      );
      // _.addUtilities(filterUtilities, ["responsive", "hover"]);
      _.addUtilities(filterUtilities);
    }),

    // dynamic arbitrary value support (e.g., perspective-[750px])
    tailwindcssPlugin((_) => {
      _.matchUtilities({
        perspective: (value) => ({ perspective: value }),
      });
    }),
  ],
} satisfies Config;
