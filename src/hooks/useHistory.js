export function useHistory({
  shapes,
  setShapes,
  history,
  setHistory,
  historyIndex,
  setHistoryIndex,
  setSelectedShapeId,
  socket,
  room,
}) {
  const updateShapes = (newShapes, sync = true) => {
    setShapes(newShapes);

    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push(newShapes);

    setHistory(newHistory);
    setHistoryIndex(newHistory.length - 1);

    if (sync) {
      socket.emit("canvas-state", {
        roomCode: room,
        shapes: newShapes,
      });
    }
  };

  const undo = () => {
    if (historyIndex <= 0) return;

    const newIndex = historyIndex - 1;
    const previousShapes = history[newIndex];

    setShapes(previousShapes);
    setHistoryIndex(newIndex);
    setSelectedShapeId(null);

    socket.emit("canvas-state", {
      roomCode: room,
      shapes: previousShapes,
    });
  };

  const redo = () => {
    if (historyIndex >= history.length - 1) return;

    const newIndex = historyIndex + 1;
    const nextShapes = history[newIndex];

    setShapes(nextShapes);
    setHistoryIndex(newIndex);
    setSelectedShapeId(null);

    socket.emit("canvas-state", {
      roomCode: room,
      shapes: nextShapes,
    });
  };

  return {
    updateShapes,
    undo,
    redo,
  };
}