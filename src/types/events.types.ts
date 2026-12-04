export type TEventApp<TPayload = unknown> = {
  type: string;
  payload?: TPayload;
};
