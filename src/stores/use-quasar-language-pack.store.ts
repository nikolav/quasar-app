import { Lang } from "quasar";
import { defineStore, acceptHMRUpdate } from "pinia";
import { defer, EMPTY, Observable, of } from "rxjs";
import { catchError, map, tap } from "rxjs/operators";
import get_ from "lodash-es/get";
import keys_ from "lodash-es/keys";
import reduce_ from "lodash-es/reduce";

import messages from "@/i18n";
import { reQPackName } from "@/utils/re";
import { single$ } from "@/utils/obs/single/single";
import { hasOwn } from "@/utils/has-own/has-own";
import { onDebug } from "@/utils/on-debug/on-debug";

const loaders = reduce_(
  import.meta.glob("../../node_modules/quasar/lang/*.js"),
  (res, loader, path) => {
    //
    const iso = get_(path.match(reQPackName), "[1]");
    if (iso) {
      res[iso] = loader;
    }
    return res;
  },
  <Record<string, any>>{},
);

const packages = keys_(loaders);

// collect locale:pack maps; have entry in loaders
const pack = reduce_(
  messages,
  (res, _1, locale) => {
    const iso = Lang.getClosestIsoName(locale, packages);
    if (iso) {
      res[locale] = iso;
    }
    return res;
  },
  <Record<string, string>>{},
);

// get loaders for available locales
const packLoader$ = reduce_(
  pack,
  (res, iso, locale) => {
    res[locale] = single$(
      defer(
        () =>
          new Observable<{ pack: any }>((observer) => {
            (async () => {
              // load language pack
              const mod = await loaders[iso]();
              observer.next({
                pack: mod.default,
              });
            })();
          }),
      ),
    );
    return res;
  },
  <Record<string, Observable<{ pack: any }>>>{},
);

export const useStoreQuasarLanguagePack = defineStore("q-language-pack", () => {
  const setLanguagePack = (locale: string) =>
    hasOwn(pack, locale)
      ? packLoader$[locale]!.pipe(
          tap(({ pack }) => {
            onDebug({ "setting qasar language pack": pack });
            Lang.set(pack);
          }),
          map(() => locale),
          catchError((error) => {
            onDebug({
              "error:useQuasarLanguagePack/setLanguagePack": error,
            });
            return of(null);
          }),
        )
      : EMPTY;

  return {
    set: setLanguagePack,
    pack,
    packages,
  };
});

if (import.meta.hot) {
  import.meta.hot.accept(
    acceptHMRUpdate(useStoreQuasarLanguagePack, import.meta.hot),
  );
}
