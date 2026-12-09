export type {
  Selector as TCashDomSelector,
  Context as TCashDomContext,
  Cash as TCashDomCash,
} from "cash-dom";

export type TCashDomClient = typeof import("cash-dom").default;
