import { inject } from "vue";
import { map, take } from "rxjs/operators";

import type { TCashDomContext, TCashDomSelector } from "@/types";
import { TOKEN_CASHDOM } from "@/keys";

export const useDom = (
  selector: TCashDomSelector,
  context?: TCashDomContext,
) => {
  const dom$ = inject(TOKEN_CASHDOM)!;

  return dom$!.pipe(
    take(1),
    map(({ $ }) => $(selector, context)),
  );
};
