import {
  MousePointer2,
  Pencil,
  Square,
  Circle,
  ArrowRight,
  Minus,
  Type,
  Trash2,
  Image,
  Eraser,
  Undo2,
  Redo2,
  Download,
  Settings,
} from "lucide-react";

function Toolbar({ tool, setTool, color, setColor, size, setSize, onUndo, onRedo, onExport ,onClear,}) {
  return (
    <aside className="toolbar">
      <h2>Tools</h2>
      <button
        className={tool === "select" ? "active" : ""}
        onClick={() => setTool("select")}
        >           
        <MousePointer2 size={18} /> Select
        </button>

      <button className={tool === "pen" ? "active" : ""} onClick={() => setTool("pen")}>
        <Pencil size={18} /> Pen
      </button>

      <button className={tool === "rect" ? "active" : ""} onClick={() => setTool("rect")}>
        <Square size={18} /> Rect
      </button>

      <button className={tool === "circle" ? "active" : ""} onClick={() => setTool("circle")}>
        <Circle size={18} /> Circle
      </button>

      <button className={tool === "arrow" ? "active" : ""} onClick={() => setTool("arrow")}>
        <ArrowRight size={18} /> Arrow
      </button>

      <button className={tool === "line" ? "active" : ""} onClick={() => setTool("line")}>
        <Minus size={18} /> Line
      </button>

      <button className={tool === "text" ? "active" : ""} onClick={() => setTool("text")}>
        <Type size={18} /> Text
      </button>

      <button className={tool === "image" ? "active" : ""} onClick={() => setTool("image")}>
        <Image size={18} /> Image
      </button>

      <button className={tool === "eraser" ? "active" : ""} onClick={() => setTool("eraser")}>
        <Eraser size={18} /> Eraser
      </button>

      <div className="tool-divider" />

      <label className="tool-label">
        Colour
        <input type="color" value={color} onChange={(e) => setColor(e.target.value)} />
      </label>

      <label className="tool-label">
        Brush Size: {size}
        <input
          type="range"
          min="1"
          max="40"
          value={size}
          onChange={(e) => setSize(Number(e.target.value))}
        />
      </label>

      <div className="tool-divider" />

      <button onClick={onUndo}>
        <Undo2 size={18} /> Undo
        </button>
      <button onClick={onRedo}>
        <Redo2 size={18} /> Redo
        </button>
      <button onClick={onExport}>
        <Download size={18} /> Export
        </button>
        <button onClick={onClear}>
        <Trash2 size={18} /> Clear
        </button>
      <button><Settings size={18} /> Settings</button>
    </aside>
  );
}

export default Toolbar;