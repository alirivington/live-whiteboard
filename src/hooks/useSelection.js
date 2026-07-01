import { isPointInsideShape, getResizeHandle } from "../utils/hitTest";

export function useSelection({
  shapes,
  setShapes,
  selectedShapeId,
  setSelectedShapeId,
  selectedShapeIds,
  isMoving,
  setIsMoving,
  lastMousePos,
  setLastMousePos,
  resizeHandle,
  setResizeHandle,
}) {
  const moveShape = (shape, dx, dy) => {
    if (shape.type === "pen") {
      return {
        ...shape,
        points: shape.points.map((point) => ({
          x: point.x + dx,
          y: point.y + dy,
        })),
      };
    }

    if (
      shape.type === "rect" ||
      shape.type === "circle" ||
      shape.type === "text" ||
      shape.type === "image"
    ) {
      return {
        ...shape,
        x: shape.x + dx,
        y: shape.y + dy,
        startX: shape.startX !== undefined ? shape.startX + dx : shape.startX,
        startY: shape.startY !== undefined ? shape.startY + dy : shape.startY,
      };
    }

    if (shape.type === "line" || shape.type === "arrow") {
      return {
        ...shape,
        x1: shape.x1 + dx,
        y1: shape.y1 + dy,
        x2: shape.x2 + dx,
        y2: shape.y2 + dy,
      };
    }

    return shape;
  };

  const resizeShape = (shape, point) => {
    if (shape.type === "rect" || shape.type === "image") {
      const newShape = { ...shape };

      switch (resizeHandle) {
        case "mr":
          newShape.width = point.x - shape.x;
          break;

        case "bm":
          newShape.height = point.y - shape.y;
          break;

        case "br":
          newShape.width = point.x - shape.x;
          newShape.height = point.y - shape.y;
          break;

        case "ml": {
          const right = shape.x + shape.width;
          newShape.x = point.x;
          newShape.width = right - point.x;
          break;
        }

        case "tm": {
          const bottom = shape.y + shape.height;
          newShape.y = point.y;
          newShape.height = bottom - point.y;
          break;
        }

        case "tr": {
          const bottom = shape.y + shape.height;
          newShape.y = point.y;
          newShape.width = point.x - shape.x;
          newShape.height = bottom - point.y;
          break;
        }

        case "bl": {
          const right = shape.x + shape.width;
          newShape.x = point.x;
          newShape.width = right - point.x;
          newShape.height = point.y - shape.y;
          break;
        }

        case "tl": {
          const right = shape.x + shape.width;
          const bottom = shape.y + shape.height;

          newShape.x = point.x;
          newShape.y = point.y;
          newShape.width = right - point.x;
          newShape.height = bottom - point.y;
          break;
        }

        default:
          return shape;
      }

      return newShape;
    }

    if (shape.type === "circle") {
      const dx = point.x - shape.x;
      const dy = point.y - shape.y;

      return {
        ...shape,
        radius: Math.sqrt(dx * dx + dy * dy),
      };
    }

    return shape;
  };

  const selectShape = (point) => {
    const selectedShape = shapes.find((shape) => shape.id === selectedShapeId);

    if (selectedShape) {
      const handle = getResizeHandle(point, selectedShape);

      if (handle) {
        setResizeHandle(handle);
        setIsMoving(false);
        setLastMousePos(point);
        return;
      }
    }

    const clickedShape = [...shapes]
      .reverse()
      .find((shape) => isPointInsideShape(point, shape));

    if (clickedShape) {
      setSelectedShapeId(clickedShape.id);
      setResizeHandle(null);
      setIsMoving(true);
      setLastMousePos(point);
    } else {
      setSelectedShapeId(null);
      setResizeHandle(null);
      setIsMoving(false);
      setLastMousePos(null);
    }
  };

  const moveSelectedShape = (point) => {
    if (resizeHandle && selectedShapeId) {
      setShapes((prev) =>
        prev.map((shape) =>
          shape.id === selectedShapeId ? resizeShape(shape, point) : shape
        )
      );

      setLastMousePos(point);
      return true;
    }

    if (!isMoving || !lastMousePos) {
      return false;
    }

    const dx = point.x - lastMousePos.x;
    const dy = point.y - lastMousePos.y;

    setShapes((prev) =>
      prev.map((shape) => {
        const shouldMove = selectedShapeIds.length
          ? selectedShapeIds.includes(shape.id)
          : shape.id === selectedShapeId;

        return shouldMove ? moveShape(shape, dx, dy) : shape;
      })
    );

    setLastMousePos(point);
    return true;
  };

  const stopMoving = () => {
    setIsMoving(false);
    setLastMousePos(null);
    setResizeHandle(null);
  };

  return {
    selectShape,
    moveSelectedShape,
    stopMoving,
    resizeHandle,
  };
}