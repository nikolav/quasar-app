import each from "lodash-es/each";
import get from "lodash-es/get";
import isEmpty from "lodash-es/isEmpty";
import random from "lodash-es/random";
import set from "lodash-es/set";
import reduce from "lodash-es/reduce";
import noop from "lodash-es/noop";

import { onDebug } from "./on-debug/on-debug";
import { isPresent } from "./is-present/is-present";
import { to$ } from "./obs/to-obs/to-obs";
import { single$ } from "./obs/single/single";
import { window$ } from "./obs/window/window";
import { resolved } from "./obs/resolved/resolved";
import { StatusResult } from "../lib/status-result";

export const utils = {
  // lodash
  noop,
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

  // etc.
  res: StatusResult.init.bind(StatusResult),
  isPresent,
  onDebug,
  cloned: structuredClone.bind(null),

  // streams
  to$,
  single$,
  window$,
  resolved,
};

export type TCommonUtils = typeof utils;
