import { useEffect, useRef, useState } from "react";
import { socket } from "../socket/socket";
import { drawShape, drawSelectionBox } from "../utils/drawShape";
import { useHistory } from "../hooks/useHistory";
import { useViewport } from "../hooks/useViewport";
import { useSelection } from "../hooks/useSelection";
import { useDrawing } from "../hooks/useDrawing";
import { getResizeHandle, isPointInsideShape } from "../utils/hitTest";
import { getShapeBounds } from "../utils/drawShape";
import { useClipboard } from "../hooks/useClipboard";
import { useKeyboard } from "../hooks/useKeyboard";
import { useCursor } from "../hooks/useCursor";
import { useBoardPersistence } from "../hooks/useBoardPersistence";

function Canvas({
  room,
  tool,
  color,
  size,
  undoTrigger,
  redoTrigger,
  exportTrigger,
  clearTrigger,
}) {
  const canvasRef = useRef(null);

 const {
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
} = useDrawing();
  const [shapes, setShapes] = useState([]);
  const [history, setHistory] = useState([[]]);
 
  const [resizeHandle, setResizeHandle] = useState(null);
  const {
    cursor,
    updateCursor,
  } = useCursor(shapes, tool, resizeHandle);
  
  const [selectionBox, setSelectionBox] = useState(null);

  const [selectedShapeId, setSelectedShapeId] = useState(null);
  const [selectedShapeIds, setSelectedShapeIds] = useState([]);
  const [remoteCursors, setRemoteCursors] = useState({});
  const animationRef = useRef({});
  const [clipboard, setClipboard] = useState([]);

  const [historyIndex, setHistoryIndex] = useState(0);
  const [currentShape, setCurrentShape] = useState(null);
  const [isDrawing, setIsDrawing] = useState(false);
  
  const [isMoving, setIsMoving] = useState(false);
  const [lastMousePos, setLastMousePos] = useState(null);
  const { updateShapes, undo, redo } = useHistory({
    shapes,
    setShapes,
    history,
    setHistory,
    historyIndex,
    setHistoryIndex,
    setSelectedShapeId,
    socket,
    room,
    });

    useBoardPersistence({
      room,
      shapes,
      setShapes,
      setHistory,
      setHistoryIndex,
    });
  const {
    scale,
    offset,
    isPanning,
    screenToCanvas,
    startPan,
    pan,
    stopPan,
    zoom,
    } = useViewport();
   const { selectShape, moveSelectedShape, stopMoving } = useSelection({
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
  });
  const {
  copy,
  paste,
  duplicate,
} = useClipboard({
  shapes,
  selectedShapeId,
  selectedShapeIds,
  updateShapes,
  setSelectedShapeId,
  setSelectedShapeIds,
});

useKeyboard({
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
});

const user = JSON.parse(localStorage.getItem("user"));

const username = user?.name || "Anonymous";
const [userColor] = useState(() => {
  const colors = [
    "#ef4444",
    "#3b82f6",
    "#22c55e",
    "#f59e0b",
    "#a855f7",
    "#ec4899",
    "#14b8a6",
    "#f97316",
  ];

  return colors[Math.floor(Math.random() * colors.length)];
});




      const renderCanvas = () => {
          const canvas = canvasRef.current;
          if (!canvas) return;

          const ctx = canvas.getContext("2d");
          ctx.setTransform(1, 0, 0, 1, 0, 0);
          ctx.clearRect(0, 0, canvas.width, canvas.height);

          ctx.setTransform(scale, 0, 0, scale, offset.x, offset.y);
          
          shapes.forEach((shape) => drawShape(ctx, shape));

          const selectedShape = shapes.find((shape) => shape.id === selectedShapeId);
          if (selectedShape) drawSelectionBox(ctx, selectedShape);

          selectedShapeIds.forEach((id) => {
            const shape = shapes.find((s) => s.id === id);

            if (shape) {
              drawSelectionBox(ctx, shape);
            }
          });

        if (currentShape) drawShape(ctx, currentShape);
    
        if (selectionBox) {

        ctx.save();

        ctx.strokeStyle="#2563eb";
        ctx.setLineDash([6,4]);

        ctx.strokeRect(
            selectionBox.startX,
            selectionBox.startY,
            selectionBox.x-selectionBox.startX,
            selectionBox.y-selectionBox.startY
        );        
        ctx.restore();
          }
         Object.values(remoteCursors).forEach((cursor) => {
            // Mouse pointer
            ctx.save();

            ctx.translate(cursor.renderX, cursor.renderY);

            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(0, 18);
            ctx.lineTo(5, 13);
            ctx.lineTo(9, 24);
            ctx.lineTo(12, 23);
            ctx.lineTo(8, 12);
            ctx.lineTo(18, 12);
            ctx.closePath();

            ctx.fillStyle = cursor.color;
            ctx.fill();

            ctx.lineWidth = 2;
            ctx.strokeStyle = "#111827";
            ctx.stroke();

            ctx.restore();

            // Username
            ctx.save();

            const labelX = cursor.renderX + 18;
            const labelY = cursor.renderY - 22;
            const paddingX = 8;
            const labelHeight = 22;

            ctx.font = "12px sans-serif";

            const textWidth = ctx.measureText(cursor.name).width;
            const labelWidth = textWidth + paddingX * 2;

            ctx.fillStyle = cursor.color;
            ctx.beginPath();
            ctx.roundRect(labelX, labelY, labelWidth, labelHeight, 8);
            ctx.fill();

            ctx.fillStyle = "#ffffff";
            ctx.fillText(cursor.name, labelX + paddingX, labelY + 15);

            ctx.restore();
          });

        };


    useEffect(() => {
        const animate = () => {
          setRemoteCursors((prev) => {
            const updated = {};

            Object.entries(prev).forEach(([id, cursor]) => {
              updated[id] = {
                ...cursor,
                renderX: cursor.renderX + (cursor.targetX - cursor.renderX) * 0.2,
                renderY: cursor.renderY + (cursor.targetY - cursor.renderY) * 0.2,
              };
            });

            return updated;
          });

          animationRef.current = requestAnimationFrame(animate);
        };

        animationRef.current = requestAnimationFrame(animate);

        return () => {
          cancelAnimationFrame(animationRef.current);
        };
      }, []);
      
      useEffect(() => {
        const handleCursorDisconnect = (id) => {
          setRemoteCursors((prev) => {
            const updated = { ...prev };
            delete updated[id];
            return updated;
          });
        };

        socket.on("cursor-disconnect", handleCursorDisconnect);

        return () => {
          socket.off("cursor-disconnect", handleCursorDisconnect);
        };
      }, []);

    useEffect(() => {
        renderCanvas();
      }, [
        shapes,
        currentShape,
        selectedShapeId,
        selectedShapeIds,
        scale,
        offset,
        selectionBox,
        remoteCursors,
      ]);

      useEffect(() => {
        const resizeCanvas = () => {
          const canvas = canvasRef.current;
          if (!canvas) return;

          const wrapper = canvas.parentElement;
          canvas.width = wrapper.clientWidth;
          canvas.height = wrapper.clientHeight;

          renderCanvas();
        };

        resizeCanvas();
        window.addEventListener("resize", resizeCanvas);

        return () => window.removeEventListener("resize", resizeCanvas);
      }, []);

      const getMousePosition = (e) => {
        const rect = canvasRef.current.getBoundingClientRect();

          return screenToCanvas(e.clientX, e.clientY, rect);
      };

  

      const startDrawing = (e) => {
        if (e.button === 1 || e.ctrlKey) {
          startPan(e);
          return;
        }

        const { x, y } = getMousePosition(e);

        if (tool === "select") {
          const clickedShape = [...shapes]
            .reverse()
            .find((shape) => isPointInsideShape({ x, y }, shape));

          const selectedShape = shapes.find((shape) => shape.id === selectedShapeId);
          const clickedHandle = selectedShape
            ? getResizeHandle({ x, y }, selectedShape)
            : null;

          if (clickedShape || clickedHandle) {
            selectShape({ x, y });
          } else {
            setSelectedShapeId(null);
            setSelectionBox({
              startX: x,
              startY: y,
              x,
              y,
            });
          }

          return;
        }

          if (tool === "text") {
            const text = prompt("Enter text:");
            if (!text) return;
            const textShape = createTextShape({ x, y, text, color, size });
            updateShapes([...shapes, textShape]);
          }

          if (tool === "image") {
            const input = document.createElement("input");
            input.type = "file";
            input.accept = "image/*";

            input.onchange = () => {
              const file = input.files[0];
              if (!file) return;

              const reader = new FileReader();

              reader.onload = () => {
              const imageShape = createImageShape({
                    x,
                    y,
                    src: reader.result,
                  });

                  updateShapes([...shapes, imageShape]);
              };

              reader.readAsDataURL(file);
            };

            input.click();
            return;
          }

          setIsDrawing(true);

          if (tool === "pen" || tool === "eraser") {
            setCurrentShape(createPenShape({ x, y, tool, color, size }));
          }

          if (tool === "rect") {
            setCurrentShape(createRectShape({ x, y, color, size }));
          }

          if (tool === "circle") {
            setCurrentShape(createCircleShape({ x, y, color, size }));
          }

          if (tool === "line") {
            setCurrentShape(createLineShape({ x, y, color, size }));
          }

          if (tool === "arrow") {
            setCurrentShape(createArrowShape({ x, y, color, size }));
          }
        };

      const draw = (e) => {
      
        if (pan(e)) return;

        const { x, y } = getMousePosition(e);
       socket.emit("cursor-move", {
            room,
            cursor: {
              x,
              y,
              name: username,
              color: userColor,
            },
          });

        if (tool === "select") {
          if (selectionBox) {
            setSelectionBox((prev) => ({
              ...prev,
              x,
              y,
            }));

            return;
          }
          updateCursor({ x, y });
        

          if (moveSelectedShape({ x, y })) return;
        }

        if (!isDrawing || !currentShape) return;

        if (currentShape.type === "pen") {
          setCurrentShape(updatePenShape(currentShape, { x, y }));
        }

        if (currentShape.type === "rect") {
          setCurrentShape(updateRectShape(currentShape, { x, y }));
        }

        if (currentShape.type === "circle") {
          setCurrentShape(updateCircleShape(currentShape, { x, y }));
        }

        if (currentShape.type === "line" || currentShape.type === "arrow") {
          setCurrentShape(updateLineShape(currentShape, { x, y }));
        }
      };

      const stopDrawing = () => {
        if (isPanning) {
        stopPan();
        return;
        }
    if (tool === "select") {

      if (selectionBox) {

        const left = Math.min(selectionBox.startX, selectionBox.x);
        const right = Math.max(selectionBox.startX, selectionBox.x);

        const top = Math.min(selectionBox.startY, selectionBox.y);
        const bottom = Math.max(selectionBox.startY, selectionBox.y);

        const selected = shapes.filter((shape) => {

          const bounds = getShapeBounds(shape);

          if (!bounds) return false;

          return (
            bounds.x >= left &&
            bounds.y >= top &&
            bounds.x + bounds.width <= right &&
            bounds.y + bounds.height <= bottom
          );

        });

        setSelectedShapeIds(selected.map((shape) => shape.id));

        setSelectionBox(null);
        return;
      }

      updateShapes(shapes);
      stopMoving();
      return;
    }

        if (!isDrawing || !currentShape) return;

        const finalShape = currentShape;

        updateShapes([...shapes, finalShape]);

        setCurrentShape(null);
        setIsDrawing(false);
      };

      useEffect(() => {
        socket.on("canvas-state", (newShapes) => {
          setShapes(newShapes);
          setHistory([newShapes]);
          setHistoryIndex(0);
          setSelectedShapeId(null);
        });

        return () => {
          socket.off("canvas-state");
        };
      }, []);

      useEffect(() => {
        const handleRemoteCursor = ({ id, cursor }) => {
          setRemoteCursors((prev) => {

              const previous = prev[id];

              return {
                ...prev,
                [id]: {
                  ...cursor,

                  renderX: previous?.renderX ?? cursor.x,
                  renderY: previous?.renderY ?? cursor.y,

                  targetX: cursor.x,
                  targetY: cursor.y,
                },
              };

          });
        };

          socket.on("remote-cursor", handleRemoteCursor);

          return () => {
            socket.off("remote-cursor", handleRemoteCursor);
          };
        }, []);

 
    useEffect(() => {
    if (undoTrigger === 0) return;
    undo();
    }, [undoTrigger]);

    useEffect(() => {
    if (redoTrigger === 0) return;
    redo();
    }, [redoTrigger]);

    useEffect(() => {
      if (exportTrigger === 0) return;

      const canvas = canvasRef.current;
      if (!canvas) return;

      const link = document.createElement("a");
      link.download = `live-whiteboard-${room}.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
    }, [exportTrigger]);

    useEffect(() => {
      if (clearTrigger === 0) return;

      updateShapes([]);
      setSelectedShapeId(null);
    }, [clearTrigger]);


  return (
    <div className="canvas-wrapper">
     <canvas
            ref={canvasRef}
            className="whiteboard-canvas"
            style={{
                cursor,
              }}
            onMouseDown={startDrawing}
            onMouseMove={draw}
            onMouseUp={stopDrawing}
            onMouseLeave={stopDrawing}
            onContextMenu={(e) => e.preventDefault()}
            onWheel={zoom}
          />
    </div>
  );
}

export default Canvas;