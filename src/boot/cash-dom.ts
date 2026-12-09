import { defineBoot } from "#q-app";

import { defer, EMPTY, Observable } from "rxjs";
import { catchError, switchMap } from "rxjs/operators";

import type { TCashDomClient } from "@/types";
import { TOKEN_CASHDOM } from "@/keys";
import { single$ } from "@/utils/obs/single/single";
import { onDebug } from "@/utils/on-debug/on-debug";
import { window$ } from "@/utils/obs/window/window";

// "async" is optional;
// more info on params: https://v2.quasar.dev/quasar-cli-vite/boot-files
export default defineBoot(async (cx) => {
  // something to do
  const dom$: Observable<{ $: TCashDomClient }> = single$(
    window$.pipe(
      switchMap(() =>
        defer(() => import("cash-dom")).pipe(
          switchMap(
            ({ default: $ }) =>
              new Observable<{ $: TCashDomClient }>((obs) => {
                $(() => {
                  obs.next({ $ });
                  obs.complete();
                });
              }),
          ),
        ),
      ),
      catchError((error) => {
        onDebug({ "cash-dom:init:error": error });
        return EMPTY;
      }),
    ),
  );

  cx.app.provide(TOKEN_CASHDOM, dom$);
});
