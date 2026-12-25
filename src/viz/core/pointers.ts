/** Các con trỏ đứng cùng một ô thì gộp thành một nhãn, ví dụ "l, mid". */
export const pointersAt = (positions: Record<string, number | undefined>) =>
  [...Map.groupBy(Object.entries(positions), ([, index]) => index)].flatMap(([index, group]) =>
    index === undefined ? [] : { index, label: group.map(([name]) => name).join(', ') },
  );
