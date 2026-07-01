import { useState } from "react";

function cloneWithOffset(shape, offset = 20) {
  const newShape = structuredClone(shape);

  newShape.id = crypto.randomUUID();

  if (newShape.x !== undefined) newShape.x += offset;
  if (newShape.y !== undefined) newShape.y += offset;

  if (newShape.startX !== undefined) newShape.startX += offset;
  if (newShape.startY !== undefined) newShape.startY += offset;

  if (newShape.x1 !== undefined) newShape.x1 += offset;
  if (newShape.y1 !== undefined) newShape.y1 += offset;
  if (newShape.x2 !== undefined) newShape.x2 += offset;
  if (newShape.y2 !== undefined) newShape.y2 += offset;

  if (newShape.points) {
    newShape.points = newShape.points.map((p) => ({
      x: p.x + offset,
      y: p.y + offset,
    }));
  }

  return newShape;
}

export function useClipboard({
  shapes,
  selectedShapeId,
  selectedShapeIds,
  updateShapes,
  setSelectedShapeId,
  setSelectedShapeIds,
}) {
  const [clipboard, setClipboard] = useState([]);

  const getSelectedShapes = () => {
    return shapes.filter((shape) =>
      selectedShapeIds.length
        ? selectedShapeIds.includes(shape.id)
        : shape.id === selectedShapeId
    );
  };

  const copy = () => {
    const copied = getSelectedShapes();
    setClipboard(copied);
  };

  const paste = () => {
    if (!clipboard.length) return;

    const pasted = clipboard.map((shape) => cloneWithOffset(shape));

    updateShapes([...shapes, ...pasted]);

    setSelectedShapeIds(pasted.map((shape) => shape.id));
    setSelectedShapeId(null);
    setClipboard(pasted);
  };

  const duplicate = () => {
    const selected = getSelectedShapes();

    if (!selected.length) return;

    const duplicated = selected.map((shape) => cloneWithOffset(shape));

    updateShapes([...shapes, ...duplicated]);

    setSelectedShapeIds(duplicated.map((shape) => shape.id));
    setSelectedShapeId(null);
    setClipboard(duplicated);
  };

  return {
    copy,
    paste,
    duplicate,
  };
}