import { first, shareReplay } from "rxjs/operators";

import type { TMaybeAsync } from "@/types";
import { isPresent } from "../../is-present/is-present";
import { to$ } from "../to-obs/to-obs";

export const single$ = <T = unknown>(stream: TMaybeAsync<T>) =>
  to$(stream).pipe(
    first(isPresent),
    shareReplay({ bufferSize: 1, refCount: false }),
  );
