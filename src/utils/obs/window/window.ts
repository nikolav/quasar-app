import type { Observable } from "rxjs";
import { EMPTY, of } from "rxjs";

import { single$ } from "../single/single";

export const window$: Observable<Window> = single$(
  globalThis.window ? of(globalThis.window) : EMPTY,
);
