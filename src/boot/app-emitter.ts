import { defineBoot } from "#q-app";
import { Subject } from "rxjs";

import type { TEventApp } from "@/types";
import { TOKEN_APP_EMITTER$ } from "@/keys";

const emitter$ = new Subject<TEventApp>();

export default defineBoot(async ({ app }) => {
  app.provide(TOKEN_APP_EMITTER$, emitter$);
});
