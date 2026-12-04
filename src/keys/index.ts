import { InjectionKey } from "vue";

import { utils } from "@/utils";

export const TOKEN_APP_COMMON_UTILS = <InjectionKey<typeof utils>>Symbol();
