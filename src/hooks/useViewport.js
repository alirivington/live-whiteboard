import { useState } from "react";

export function useViewport() {
  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState(false);
  const [lastPanPoint, setLastPanPoint] = useState(null);

  const screenToCanvas = (clientX, clientY, rect) => {
    return {
      x: (clientX - rect.left - offset.x) / scale,
      y: (clientY - rect.top - offset.y) / scale,
    };
  };

  const startPan = (e) => {
    setIsPanning(true);
    setLastPanPoint({ x: e.clientX, y: e.clientY });
  };

  const pan = (e) => {
    if (!isPanning || !lastPanPoint) return false;

    const dx = e.clientX - lastPanPoint.x;
    const dy = e.clientY - lastPanPoint.y;

    setOffset((prev) => ({
      x: prev.x + dx,
      y: prev.y + dy,
    }));

    setLastPanPoint({ x: e.clientX, y: e.clientY });

    return true;
  };

  const stopPan = () => {
    setIsPanning(false);
    setLastPanPoint(null);
  };

  const zoom = (e) => {
    e.preventDefault();

    if (e.deltaY < 0) {
      setScale((prev) => Math.min(prev + 0.1, 3));
    } else {
      setScale((prev) => Math.max(prev - 0.1, 0.3));
    }
  };

  return {
    scale,
    offset,
    isPanning,
    screenToCanvas,
    startPan,
    pan,
    stopPan,
    zoom,
  };
}