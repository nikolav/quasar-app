import { darkRootClass } from "./vars.env.public";

export const config = {
  FOO: "BAR",
  theme: {
    darkRootClass,
  },
  events: {
    EVENT_PREFERRED_DARK:
      "EVENT_PREFERRED_DARK:af41c216-f71f-5806-b3db-3ae852174062",
  },
};

export type TAppConfig = typeof config;
