import { InjectionKey } from "vue";

import { $$ } from "@/utils";

export const TOKEN_APP_COMMON_UTILS = <InjectionKey<typeof $$>>Symbol();
