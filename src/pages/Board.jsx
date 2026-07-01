import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import Toolbar from "../components/Toolbar";
import Topbar from "../components/Topbar";
import Canvas from "../components/Canvas";
import UnlockBoard from "../components/UnlockBoard";

import { socket } from "../socket/socket";
import { getBoardInfo, unlockBoard } from "../api/boards";
import { useToast } from "../context/ToastContext";

function Board() {
  const { roomId } = useParams();
  const { showToast } = useToast();

  const [tool, setTool] = useState("select");
  const [color, setColor] = useState("#111827");
  const [size, setSize] = useState(5);

  const [undoTrigger, setUndoTrigger] = useState(0);
  const [redoTrigger, setRedoTrigger] = useState(0);
  const [exportTrigger, setExportTrigger] = useState(0);
  const [clearTrigger, setClearTrigger] = useState(0);

  const [onlineUsers, setOnlineUsers] = useState(1);

  const [isUnlocked, setIsUnlocked] = useState(false);
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(true);
  const [boardTitle, setBoardTitle] = useState("Untitled Board");
  
useEffect(() => {
  async function checkBoard() {
    try {
      const data = await getBoardInfo(roomId);

      setBoardTitle(data.title || "Untitled Board");

      const user = JSON.parse(localStorage.getItem("user"));
      const ownerId = data.owner?._id || data.owner;

      if (!data.hasPassword) {
        setIsUnlocked(true);
      } else if (user && String(ownerId) === String(user.id)) {
        setIsUnlocked(true);
      }

      setLoading(false);
    } catch (err) {
      console.error(err);
      showToast("Board could not be loaded", "error");
      setLoading(false);
    }
  }

  checkBoard();
}, [roomId, showToast]);

  useEffect(() => {
    const handleRoomUsers = (data) => {
      setOnlineUsers(data.count);
    };

    socket.on("room-users", handleRoomUsers);

    return () => {
      socket.off("room-users", handleRoomUsers);
    };
  }, []);

  const handleUnlock = async () => {
    try {
      await unlockBoard(roomId, password);

      setIsUnlocked(true);
      showToast("Board unlocked");
    } catch (err) {
      console.error(err);
      showToast("Wrong password", "error");
    }
  };

  if (loading) {
    return (
      <div className="unlock-page">
        <div className="unlock-card">
          <h1>Loading board...</h1>
        </div>
      </div>
    );
  }

  if (!isUnlocked) {
    return (
      <UnlockBoard
        title={boardTitle}
        password={password}
        setPassword={setPassword}
        onUnlock={handleUnlock}
      />
    );
  }

  return (
    <div className="board-page">
      <Toolbar
        tool={tool}
        setTool={setTool}
        color={color}
        setColor={setColor}
        size={size}
        setSize={setSize}
        onUndo={() => setUndoTrigger((prev) => prev + 1)}
        onRedo={() => setRedoTrigger((prev) => prev + 1)}
        onExport={() => setExportTrigger((prev) => prev + 1)}
        onClear={() => setClearTrigger((prev) => prev + 1)}
      />

      <main className="workspace">
        <Topbar room={roomId} onlineUsers={onlineUsers} />

        <Canvas
          room={roomId}
          tool={tool}
          color={color}
          size={size}
          undoTrigger={undoTrigger}
          redoTrigger={redoTrigger}
          exportTrigger={exportTrigger}
          clearTrigger={clearTrigger}
        />
      </main>
    </div>
  );
}

export default Board;