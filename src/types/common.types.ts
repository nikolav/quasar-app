export type TNullish<T = unknown> = T | undefined | null;
export type TFunction<TRes = void, TArg = unknown> = (...args: TArg[]) => TRes;

/** watch() dep style: value or getter fn. */
export type TWatchDep<T = unknown> = T | (() => T);
