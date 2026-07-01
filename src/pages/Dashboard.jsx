import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { LogOut, Plus, Search, LayoutDashboard } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { createBoard, getMyBoards, renameBoard, deleteBoard} from "../api/boards";
import { useToast } from "../context/ToastContext";
import ConfirmModal from "../components/ConfirmModal";
import { Lock } from "lucide-react";
import CreateBoardModal from "../components/CreateBoardModal";
function Dashboard() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const [roomCode, setRoomCode] = useState("");
  const [boards, setBoards] = useState([]);
  const [renamingRoom, setRenamingRoom] = useState(null);
  const [renameTitle, setRenameTitle] = useState("");
  const { showToast } = useToast();
  const [deleteBoardRoom, setDeleteBoardRoom] = useState(null);
  const [deleteBoardTitle, setDeleteBoardTitle] = useState("");
  const [createModalOpen, setCreateModalOpen] = useState(false);


  useEffect(() => {
    async function loadBoards() {
      try {
        const data = await getMyBoards();
        setBoards(data);
      } catch (err) {
        console.error(err);
      }
    }

    loadBoards();
  }, []);

const handleCreateBoard = async ({ title, password }) => {
  try {
    const board = await createBoard({ title, password });

    showToast("Board created");
    setCreateModalOpen(false);
    navigate(`/board/${board.room}`);
  } catch (err) {
    console.error(err);
    showToast("Board create failed", "error");
  }
};
  const joinBoard = () => {
    if (!roomCode.trim()) return;
    navigate(`/board/${roomCode.toUpperCase()}`);
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const openRename = (board) => {
  setRenamingRoom(board.room);
  setRenameTitle(board.title);
};

const handleRename = async () => {
  if (!renameTitle.trim()) return;

  try {
    const updated = await renameBoard(renamingRoom, renameTitle);

    setBoards((prev) =>
      prev.map((board) =>
        board.room === updated.room
          ? { ...board, title: updated.title, updatedAt: updated.updatedAt }
          : board
      )
    );

    setRenamingRoom(null);
    setRenameTitle("");
    showToast("Board renamed");
  } catch (err) {
    showToast("Rename failed", "error");
  }
};

const openDeleteModal = (board) => {
  setDeleteBoardRoom(board.room);
  setDeleteBoardTitle(board.title);
};
const handleDelete = async () => {
  try {
    await deleteBoard(deleteBoardRoom);

    setBoards((prev) =>
      prev.filter((board) => board.room !== deleteBoardRoom)
    );

    showToast("Board deleted");

    setDeleteBoardRoom(null);
    setDeleteBoardTitle("");
  } catch (err) {
    console.error(err);
    showToast("Delete failed", "error");
  }
};

  return (
    <div className="dashboard">
      <header className="dashboard-nav">
        <div className="brand">
          <LayoutDashboard size={22} />
          <span>Live Whiteboard</span>
        </div>

        <div className="dashboard-user">
          <span>{user?.name}</span>
          <button onClick={handleLogout}>
            <LogOut size={16} />
            Logout
          </button>
        </div>
      </header>

      <main className="dashboard-shell">
        <section className="dashboard-hero">
          <div>
            <p className="eyebrow">Realtime collaboration workspace</p>
            <h1>Welcome back, {user?.name} 👋</h1>
            <p className="hero-text">
              Create, manage and continue your collaborative whiteboards.
            </p>
          </div>

          <button className="new-board-btn" onClick={() => setCreateModalOpen(true)}>
            <Plus size={18} />
            New Board
          </button>
        </section>

        <section className="dashboard-stats">
          <div className="stat-card">
            <span>Total Boards</span>
            <strong>{boards.length}</strong>
          </div>

          <div className="stat-card">
            <span>Last Updated</span>
            <strong>{boards[0] ? "Recently" : "-"}</strong>
          </div>
        </section>

        <section className="join-panel">
          <div className="join-input">
            <Search size={18} />
            <input
              placeholder="Enter board code"
              value={roomCode}
              onChange={(e) => setRoomCode(e.target.value)}
            />
          </div>

          <button onClick={joinBoard}>Join Board</button>
        </section>

        <section className="boards-section">
          <div className="section-title">
            <h2>My Boards</h2>
            <span>{boards.length} board{boards.length !== 1 ? "s" : ""}</span>
          </div>

          <div className="boards-grid">
            {boards.length === 0 ? (
              <div className="empty-board">
                <h3>No boards yet</h3>
                <p>Create your first whiteboard to get started.</p>
              </div>
            ) : (
              boards.map((board) => (
                <article key={board._id} className="board-card">
                  <div className="board-card-icon">✦</div>

                  <div>
                    <h3 className="board-title">
                      {board.passwordHash && <Lock size={16} />}
                      {board.title}
                    </h3>
                    <p>Room: {board.room}</p>
                    <small>
                      Updated {new Date(board.updatedAt).toLocaleString()}
                    </small>
                  </div>

                  <div className="board-card-actions">
                    <button onClick={() => navigate(`/board/${board.room}`)}>
                      Open
                    </button>
                    <button onClick={() => openRename(board)}>Rename</button>
                    <button
                      className="danger"
                      onClick={() => openDeleteModal(board)}
                    >
                      Delete
                    </button>
                  </div>
                </article>
              ))
            )}
          </div>
        </section>
        {renamingRoom && (
          <div className="modal-overlay">
            <div className="modal-card">
              <h3>Rename Board</h3>

              <input
                value={renameTitle}
                onChange={(e) => setRenameTitle(e.target.value)}
                placeholder="Board title"
              />

              <div className="modal-actions">
                <button onClick={() => setRenamingRoom(null)}>Cancel</button>
                <button onClick={handleRename}>Save</button>
              </div>
            </div>
          </div>
        )}
        <ConfirmModal
          open={deleteBoardRoom !== null}
          title="Delete Board"
          message={`Are you sure you want to delete "${deleteBoardTitle}"?\n\nThis action cannot be undone.`}
          confirmText="Delete"
          cancelText="Cancel"
          onCancel={() => {
            setDeleteBoardRoom(null);
            setDeleteBoardTitle("");
          }}
          onConfirm={handleDelete}
        />
        <CreateBoardModal
          open={createModalOpen}
          onClose={() => setCreateModalOpen(false)}
          onCreate={handleCreateBoard}
        />
        
      </main>
    </div>
  );
}

export default Dashboard;