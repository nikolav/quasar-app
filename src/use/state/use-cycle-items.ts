import { computed, shallowRef } from "vue";

import type { TJsonLiteral, TNullish, TJsonData } from "@/types";
import { useUtils } from "@/use/utils/use-utils";

interface IUseCycleItemsOptions<TNode = unknown, TKey = unknown> {
  // calc key for node
  key: (node: TNode) => TKey;
  initial?: TNullish<TKey>;
}

export const useCycleItems = <TNode = TJsonData>(
  items: TNode[],
  options: IUseCycleItemsOptions<TNode, TJsonLiteral> = {
    key: (node) => items.indexOf(node),
  },
) => {
  const $$ = useUtils();

  const current = shallowRef<TNullish<TNode>>(
    options.initial
      ? $$.find(items, (node) => options.initial === options.key(node))
      : $$.isEmpty(items)
        ? undefined
        : $$.first(items),
  );

  const currentKey = computed(() =>
    $$.isPresent(current.value) ? options.key(current.value) : undefined,
  );

  const isFirst = computed(
    () => $$.isPresent(current.value) && current.value === $$.first(items),
  );

  const isLast = computed(
    () => $$.isPresent(current.value) && current.value === $$.last(items),
  );

  const size = computed(() => $$.size(items));

  const index = computed(() =>
    $$.findIndex(items, (node) => currentKey.value === options.key(node)),
  );

  const next = () => {
    if ($$.isEmpty(items)) return;
    current.value = $$.isPresent(current.value)
      ? isLast.value
        ? $$.first(items)
        : items[
            $$.findIndex(
              items,
              (node) => currentKey.value === options.key(node),
            ) + 1
          ]
      : $$.first(items);
  };

  const prev = () => {
    if ($$.isEmpty(items)) return;
    current.value = $$.isPresent(current.value)
      ? isFirst.value
        ? $$.last(items)
        : items[
            $$.findIndex(
              items,
              (node) => currentKey.value === options.key(node),
            ) - 1
          ]
      : $$.last(items);
  };

  const random = (sameKeyAllowed = false) => {
    if ($$.isEmpty(items)) return;

    if (!$$.isPresent(current.value)) {
      current.value = $$.sample(items);
      return;
    }

    if (!(1 < $$.size(items))) return;

    let node = $$.sample(items);

    if (sameKeyAllowed) {
      current.value = node;
      return;
    }

    for (; currentKey.value === options.key(node!); node = $$.sample(items));
    current.value = node;
  };

  const active = (key: TJsonLiteral) => {
    current.value = $$.find(items, (node) => key === options.key(node));
  };

  const has = (key: TJsonLiteral) =>
    $$.some(items, (node) => key === options.key(node));

  return {
    current,
    currentKey,
    isFirst,
    isLast,
    size,
    index,

    // set
    next,
    prev,
    active,
    random,

    // query
    has,
  };
};
