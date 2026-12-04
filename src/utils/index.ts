import get from "lodash-es/get";
import isEmpty from "lodash-es/isEmpty";
import random from "lodash-es/random";
import set from "lodash-es/set";

const _cp = Object.assign.bind(Object);

export const utils = {
  // lodash
  get,
  isEmpty,
  random,
  set,

  // core
  core: {
    cp: _cp,
  },

  // local
  cloned: structuredClone.bind(null),
};
