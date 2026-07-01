import { useEffect, useRef } from "react";
import { socket } from "../socket/socket";

export function useBoardPersistence({
  room,
  shapes,
  setShapes,
  setHistory,
  setHistoryIndex,
}) {
  const hasLoaded = useRef(false);

  useEffect(() => {
    if (!room) return;

    hasLoaded.current = false;
    socket.emit("join-room", room);

    const loadBoard = async () => {
      try {
        const response = await fetch(`http://localhost:3001/boards/${room}`);
        const data = await response.json();

        const loadedShapes = data.shapes || [];

        setShapes(loadedShapes);
        setHistory([loadedShapes]);
        setHistoryIndex(0);

        hasLoaded.current = true;
      } catch (err) {
        console.error("Board load failed:", err);
        hasLoaded.current = true;
      }
    };

    loadBoard();
  }, [room]);

  useEffect(() => {
    if (!room) return;
    if (!hasLoaded.current) return;

    const timeout = setTimeout(async () => {
      try {
        await fetch(`http://localhost:3001/boards/${room}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            shapes,
          }),
        });
      } catch (err) {
        console.error("Board save failed:", err);
      }
    }, 1000);

    return () => clearTimeout(timeout);
  }, [room, shapes]);
}