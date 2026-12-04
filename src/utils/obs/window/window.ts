import type { Observable } from "rxjs";
import { defer, EMPTY, of } from "rxjs";

import { single$ } from "../single/single";

export const window$: Observable<Window> = single$(
  defer(() => (globalThis.window ? of(globalThis.window) : EMPTY)),
);
