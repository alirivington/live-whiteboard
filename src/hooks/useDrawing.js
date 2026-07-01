export function useDrawing() {
  const createPenShape = ({ x, y, tool, color, size }) => {
    return {
      id: crypto.randomUUID(),
      type: "pen",
      points: [{ x, y }],
      color: tool === "eraser" ? "#ffffff" : color,
      strokeWidth: size,
    };
  };

  const updatePenShape = (currentShape, point) => {
    return {
      ...currentShape,
      points: [...currentShape.points, point],
    };
  };
    const createRectShape = ({ x, y, color, size }) => {
    return {
        id: crypto.randomUUID(),
        type: "rect",
        x,
        y,
        startX: x,
        startY: y,
        width: 0,
        height: 0,
        color,
        strokeWidth: size,
    };
    };

    const updateRectShape = (currentShape, point) => {
    return {
        ...currentShape,
        width: point.x - currentShape.startX,
        height: point.y - currentShape.startY,
    };
    };
    const createCircleShape = ({ x, y, color, size }) => {
        return {
            id: crypto.randomUUID(),
            type: "circle",
            x,
            y,
            startX: x,
            startY: y,
            radius: 0,
            color,
            strokeWidth: size,
        };
        };

        const updateCircleShape = (currentShape, point) => {
        const dx = point.x - currentShape.startX;
        const dy = point.y - currentShape.startY;
        const radius = Math.sqrt(dx * dx + dy * dy);

        return {
            ...currentShape,
            radius,
        };
        };
        const createLineShape = ({ x, y, color, size }) => {
            return {
                id: crypto.randomUUID(),
                type: "line",
                x1: x,
                y1: y,
                x2: x,
                y2: y,
                color,
                strokeWidth: size,
            };
            };

            const createArrowShape = ({ x, y, color, size }) => {
            return {
                id: crypto.randomUUID(),
                type: "arrow",
                x1: x,
                y1: y,
                x2: x,
                y2: y,
                color,
                strokeWidth: size,
            };
            };

            const updateLineShape = (currentShape, point) => {
            return {
                ...currentShape,
                x2: point.x,
                y2: point.y,
            };
            };
            const createTextShape = ({ x, y, text, color, size }) => {
                return {
                    id: crypto.randomUUID(),
                    type: "text",
                    x,
                    y,
                    text,
                    color,
                    fontSize: size * 4,
                    strokeWidth: size,
                };
                };

                const createImageShape = ({ x, y, src }) => {
                return {
                    id: crypto.randomUUID(),
                    type: "image",
                    x,
                    y,
                    width: 220,
                    height: 220,
                    src,
                };
                };
        

  return {
    createPenShape,
    updatePenShape,
    createRectShape,
    updateRectShape,
    createCircleShape,
    updateCircleShape,
    createLineShape,
    createArrowShape,
    updateLineShape,
    createTextShape,
    createImageShape,
  };
}