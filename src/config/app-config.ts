import { darkRootClass } from "./vars.env.public";

export const config = {
  FOO: "BAR",
  app: {
    defaultRouteTransition: "route-transition-blur",
  },
  theme: {
    darkRootClass,
  },
  events: {
    EVENT_PREFERRED_DARK:
      "EVENT_PREFERRED_DARK:af41c216-f71f-5806-b3db-3ae852174062",
    LOCALE_CHANGE: "LOCALE_CHANGE:856e295c-7aff-5736-9301-bf3a7fbfe749",
  },
  locale: {
    defaultLocale: "sr-Latn",
  },
  key: {
    LOCALE_SAVED: "LOCALE_SAVED:762902ed-eef3-58b0-91a9-03f410f3766e",
  },
};

export type TAppConfig = typeof config;
