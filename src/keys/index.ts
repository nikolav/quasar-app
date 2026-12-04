import type { InjectionKey } from "vue";
import type { Subject } from "rxjs";

import type { TEventApp } from "@/types";
import { utils } from "@/utils";

export const TOKEN_APP_COMMON_UTILS = <InjectionKey<typeof utils>>Symbol();
export const TOKEN_APP_EMITTER$ = <InjectionKey<Subject<TEventApp>>>Symbol();
