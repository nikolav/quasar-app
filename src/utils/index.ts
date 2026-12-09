import difference from "lodash-es/difference";
import each from "lodash-es/each";
import every from "lodash-es/every";
import filter from "lodash-es/filter";
import find from "lodash-es/find";
import findIndex from "lodash-es/findIndex";
import first from "lodash-es/first";
import get from "lodash-es/get";
import hasPath from "lodash-es/has";
import indexOf from "lodash-es/indexOf";
import isEmpty from "lodash-es/isEmpty";
import keys from "lodash-es/keys";
import last from "lodash-es/last";
import noop from "lodash-es/noop";
import omit from "lodash-es/omit";
import pick from "lodash-es/pick";
import random from "lodash-es/random";
import reduce from "lodash-es/reduce";
import sample from "lodash-es/sample";
import set from "lodash-es/set";
import size from "lodash-es/size";
import some from "lodash-es/some";
import transform from "lodash-es/transform";
import trim from "lodash-es/trim";
import unset from "lodash-es/unset";
import values from "lodash-es/values";

import { onDebug } from "./on-debug/on-debug";
import { isPresent } from "./is-present/is-present";
import { hasOwn } from "./has-own/has-own";
import { copy } from "./copy/copy";
import { idGen } from "./id-gen/id-gen";
import { StatusResult } from "../lib/status-result";
import { resolved } from "./obs/resolved/resolved";
import { to$ } from "./obs/to-obs/to-obs";
import { single$ } from "./obs/single/single";
import { window$ } from "./obs/window/window";
import { elRoot$ } from "./obs/dom/el-root";

export const utils = {
  // lodash
  indexOf,
  findIndex,
  size,
  last,
  first,
  difference,
  filter,
  find,
  every,
  hasPath,
  keys,
  omit,
  pick,
  sample,
  some,
  transform,
  trim,
  unset,
  values,
  noop,
  reduce,
  each,
  get,
  isEmpty,
  random,
  set,

  // core
  core: {
    cp: copy,
    owns: hasOwn,
  },

  // etc.
  idGen,
  True: () => true,
  False: () => false,
  res: StatusResult.init.bind(StatusResult),
  isPresent,
  onDebug,
  cloned: structuredClone.bind(null),

  // streams
  resolved,
  to$,
  single$,
  window$,
  elRoot$,
};

export type TCommonUtils = typeof utils;
