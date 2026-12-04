import type { Directive as TVueDirective } from "vue";

import type { TElement } from "./element.types";

export type TDirective<T = unknown> = TVueDirective<TElement, T>;
