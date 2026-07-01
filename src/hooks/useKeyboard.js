import { useEffect } from "react";

export function useKeyboard({
  selectedShapeId,
  selectedShapeIds,
  shapes,
  updateShapes,
  setSelectedShapeId,
  setSelectedShapeIds,
  copy,
  paste,
  duplicate,
  undo,
  redo,
}) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Delete" || e.key === "Backspace") {
        let newShapes = shapes;

        if (selectedShapeIds.length > 0) {
          newShapes = shapes.filter(
            (shape) => !selectedShapeIds.includes(shape.id)
          );
        } else if (selectedShapeId) {
          newShapes = shapes.filter((shape) => shape.id !== selectedShapeId);
        } else {
          return;
        }

        updateShapes(newShapes);
        setSelectedShapeId(null);
        setSelectedShapeIds([]);
      }

      if (e.ctrlKey && e.key.toLowerCase() === "c") {
        e.preventDefault();
        copy();
      }

      if (e.ctrlKey && e.key.toLowerCase() === "v") {
        e.preventDefault();
        paste();
      }

      if (e.ctrlKey && e.key.toLowerCase() === "d") {
        e.preventDefault();
        duplicate();
      }

      if (e.ctrlKey && e.key.toLowerCase() === "z") {
        e.preventDefault();
        undo();
      }

      if (e.ctrlKey && e.key.toLowerCase() === "y") {
        e.preventDefault();
        redo();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [
    selectedShapeId,
    selectedShapeIds,
    shapes,
    updateShapes,
    copy,
    paste,
    duplicate,
    undo,
    redo,
  ]);
}