import each from "lodash-es/each";
import get from "lodash-es/get";
import isEmpty from "lodash-es/isEmpty";
import random from "lodash-es/random";
import set from "lodash-es/set";
import reduce from "lodash-es/reduce";

import { onDebug } from "@/utils/on-debug/on-debug";

export const utils = {
  // lodash
  reduce,
  each,
  get,
  isEmpty,
  random,
  set,

  // core
  core: {
    cp: Object.assign.bind(Object),
  },

  // local
  onDebug,
  cloned: structuredClone.bind(null),
};

export type TCommonUtils = typeof utils;
