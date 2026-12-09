import { map } from "rxjs/operators";

import { window$ } from "../window/window";

export const elRoot$ = window$.pipe(map((w) => w.document.documentElement));
