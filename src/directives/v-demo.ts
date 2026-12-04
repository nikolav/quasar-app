import { appDefineVueDirective } from "@/lib/app-define-vue-directive";

export const vDemo = appDefineVueDirective((el, binding) => {
  console.log({ "v-demo:el": el });
});
