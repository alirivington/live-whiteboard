import { useState } from "react";
import { getResizeHandle } from "../utils/hitTest";

export function useCursor(shapes, tool, resizeHandle) {
  const [hoverHandle, setHoverHandle] = useState(null);

  const updateCursor = (point) => {
    if (tool !== "select") {
      setHoverHandle(null);
      return;
    }

    const hovered = shapes
      .map((shape) => ({
        shape,
        handle: getResizeHandle(point, shape),
      }))
      .find((item) => item.handle);

    setHoverHandle(hovered ? hovered.handle : null);
  };

  const activeHandle = resizeHandle || hoverHandle;

  const cursor =
    activeHandle === "tl" || activeHandle === "br"
      ? "nwse-resize"
      : activeHandle === "tr" || activeHandle === "bl"
      ? "nesw-resize"
      : activeHandle === "ml" || activeHandle === "mr"
      ? "ew-resize"
      : activeHandle === "tm" || activeHandle === "bm"
      ? "ns-resize"
      : tool === "select"
      ? "default"
      : "crosshair";

  return {
    cursor,
    updateCursor,
  };
}