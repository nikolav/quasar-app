import { firstValueFrom } from "rxjs";
import { filter } from "rxjs/operators";

import type { TMaybeAsync } from "@/types";

import { isPresent } from "../../is-present/is-present";
import { to$ } from "../to-obs/to-obs";

// get Promise<T> of first value from stream; optional !nullable
export const resolved = <T = unknown>(
  stream: TMaybeAsync<T>,
  present = false,
) =>
  firstValueFrom(
    to$(stream).pipe(filter((val) => (present ? isPresent(val) : true))),
  );
