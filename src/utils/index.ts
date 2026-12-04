import each from "lodash-es/each";
import get from "lodash-es/get";
import isEmpty from "lodash-es/isEmpty";
import random from "lodash-es/random";
import set from "lodash-es/set";

import { onDebug } from "@/utils/on-debug/on-debug";

const _cp = Object.assign.bind(Object);

export const utils = {
  // lodash
  each,
  get,
  isEmpty,
  random,
  set,

  // core
  core: {
    cp: _cp,
  },

  // local
  onDebug,
  cloned: structuredClone.bind(null),
};
