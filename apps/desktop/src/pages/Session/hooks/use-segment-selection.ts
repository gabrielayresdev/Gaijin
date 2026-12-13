import React from "react";

export function useSegmentSelection() {
  const [selected, setSelected] = React.useState<number[]>([]);

  const toggle = (id: number) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id],
    );
  };

  return {
    selected,
    isSelected: (id: number) => selected.includes(id),
    toggle,
  };
}
