import { isPresent } from "@/utils/is-present/is-present";

const hasOwn_ = Function.prototype.call.bind(Object.prototype.hasOwnProperty);
export const hasOwn = (node: any, key: string) =>
  isPresent(node) ? hasOwn_(Object(node), key) : false;
