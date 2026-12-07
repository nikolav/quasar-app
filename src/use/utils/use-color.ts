import { shallowRef } from "vue";

export const useColor = (c?: any) => {
  const color = shallowRef(c);

  return { color };
};
