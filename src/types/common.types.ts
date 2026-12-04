export type TNullish<T = unknown> = T | undefined | null;
export type TFunction<TRes = void, TArg = unknown> = (...args: TArg[]) => TRes;
