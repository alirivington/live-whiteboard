export function drawShape(ctx, shape) {
  ctx.lineWidth = shape.strokeWidth;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.strokeStyle = shape.color;

  if (shape.type === "pen") {
    ctx.beginPath();

    shape.points.forEach((point, index) => {
      if (index === 0) ctx.moveTo(point.x, point.y);
      else ctx.lineTo(point.x, point.y);
    });

    ctx.stroke();
  }

  if (shape.type === "rect") {
    ctx.strokeRect(shape.x, shape.y, shape.width, shape.height);
  }

  if (shape.type === "circle") {
    ctx.beginPath();
    ctx.arc(shape.x, shape.y, shape.radius, 0, Math.PI * 2);
    ctx.stroke();
  }

  if (shape.type === "line") {
    ctx.beginPath();
    ctx.moveTo(shape.x1, shape.y1);
    ctx.lineTo(shape.x2, shape.y2);
    ctx.stroke();
  }

  if (shape.type === "arrow") {
    const headLength = 16;
    const angle = Math.atan2(shape.y2 - shape.y1, shape.x2 - shape.x1);

    ctx.beginPath();
    ctx.moveTo(shape.x1, shape.y1);
    ctx.lineTo(shape.x2, shape.y2);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(shape.x2, shape.y2);
    ctx.lineTo(
      shape.x2 - headLength * Math.cos(angle - Math.PI / 6),
      shape.y2 - headLength * Math.sin(angle - Math.PI / 6)
    );
    ctx.moveTo(shape.x2, shape.y2);
    ctx.lineTo(
      shape.x2 - headLength * Math.cos(angle + Math.PI / 6),
      shape.y2 - headLength * Math.sin(angle + Math.PI / 6)
    );
    ctx.stroke();
  }
  if (shape.type === "text") {
    ctx.font = `${shape.fontSize}px Arial`;
    ctx.fillStyle = shape.color;
    ctx.fillText(shape.text, shape.x, shape.y);
    }
    if (shape.type === "image") {
        const img = new Image();

        img.src = shape.src;

        img.onload = () => {
            ctx.drawImage(
            img,
            shape.x,
            shape.y,
            shape.width,
            shape.height
            );
        };
        }
}
export function getShapeBounds(shape) {
  if (shape.type === "rect") {
    return {
      x: shape.x,
      y: shape.y,
      width: shape.width,
      height: shape.height,
    };
  }

  if (shape.type === "circle") {
    return {
      x: shape.x - shape.radius,
      y: shape.y - shape.radius,
      width: shape.radius * 2,
      height: shape.radius * 2,
    };
  }

  if (shape.type === "line" || shape.type === "arrow") {
    return {
      x: Math.min(shape.x1, shape.x2),
      y: Math.min(shape.y1, shape.y2),
      width: Math.abs(shape.x2 - shape.x1),
      height: Math.abs(shape.y2 - shape.y1),
    };
  }

  if (shape.type === "text") {
    return {
      x: shape.x,
      y: shape.y - shape.fontSize,
      width: shape.text.length * shape.fontSize * 0.6,
      height: shape.fontSize,
    };
  }

  if (shape.type === "image") {
    return {
      x: shape.x,
      y: shape.y,
      width: shape.width,
      height: shape.height,
    };
  }

  return null;
}

export function drawSelectionBox(ctx, shape) {
  const bounds = getShapeBounds(shape);
  if (!bounds) return;

  const x = Math.min(bounds.x, bounds.x + bounds.width);
  const y = Math.min(bounds.y, bounds.y + bounds.height);
  const width = Math.abs(bounds.width);
  const height = Math.abs(bounds.height);

  ctx.save();

  ctx.strokeStyle = "#2563eb";
  ctx.lineWidth = 2;
  ctx.setLineDash([6, 4]);
  ctx.strokeRect(x, y, width, height);

  ctx.setLineDash([]);

  const handleSize = 8;

  const handles = [
    { x, y },
    { x: x + width / 2, y },
    { x: x + width, y },
    { x, y: y + height / 2 },
    { x: x + width, y: y + height / 2 },
    { x, y: y + height },
    { x: x + width / 2, y: y + height },
    { x: x + width, y: y + height },
  ];

  handles.forEach((handle) => {
    ctx.fillStyle = "#ffffff";
    ctx.strokeStyle = "#2563eb";
    ctx.lineWidth = 2;

    ctx.beginPath();
    ctx.rect(
      handle.x - handleSize / 2,
      handle.y - handleSize / 2,
      handleSize,
      handleSize
    );
    ctx.fill();
    ctx.stroke();
  });

  ctx.restore();
}