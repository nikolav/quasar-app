import type { TNullish } from "@/types";

export const isPresent = <T>(x: TNullish<T>): x is T => null != x;
