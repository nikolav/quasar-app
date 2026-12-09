import type { InjectionKey } from "vue";
import type { Observable, Subject } from "rxjs";

import type { TCashDomClient, TEventApp } from "@/types";
import type { TAppConfig } from "@/config/app-config";
import type { TCommonUtils } from "@/utils";

export const TOKEN_APP_COMMON_UTILS = <InjectionKey<TCommonUtils>>Symbol();
export const TOKEN_APP_EMITTER$ = <InjectionKey<Subject<TEventApp>>>Symbol();
export const TOKEN_APP_CONFIG = <InjectionKey<TAppConfig>>Symbol();
export const TOKEN_CASHDOM = <InjectionKey<Observable<{ $: TCashDomClient }>>>(
  Symbol()
);
