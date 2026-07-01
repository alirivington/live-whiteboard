import { getShapeBounds } from "./drawShape";

export function isPointInsideShape(point, shape) {
  const bounds = getShapeBounds(shape);
  if (!bounds) return false;

  return (
    point.x >= bounds.x &&
    point.x <= bounds.x + bounds.width &&
    point.y >= bounds.y &&
    point.y <= bounds.y + bounds.height
  );
}

export function getResizeHandle(point, shape) {
  const bounds = getShapeBounds(shape);
  if (!bounds) return null;

  const x = Math.min(bounds.x, bounds.x + bounds.width);
  const y = Math.min(bounds.y, bounds.y + bounds.height);
  const width = Math.abs(bounds.width);
  const height = Math.abs(bounds.height);

  const size = 14;

  const handles = [
    { name: "tl", x, y },
    { name: "tm", x: x + width / 2, y },
    { name: "tr", x: x + width, y },

    { name: "ml", x, y: y + height / 2 },
    { name: "mr", x: x + width, y: y + height / 2 },

    { name: "bl", x, y: y + height },
    { name: "bm", x: x + width / 2, y: y + height },
    { name: "br", x: x + width, y: y + height },
  ];

  return (
    handles.find(
      (handle) =>
        point.x >= handle.x - size &&
        point.x <= handle.x + size &&
        point.y >= handle.y - size &&
        point.y <= handle.y + size
    )?.name || null
  );
}