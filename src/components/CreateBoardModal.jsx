import { useState } from "react";

function CreateBoardModal({ open, onClose, onCreate }) {
  const [title, setTitle] = useState("Untitled Board");
  const [password, setPassword] = useState("");

  if (!open) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <h2>Create New Board</h2>

        <p>Create a board with an optional password.</p>

        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Board title"
        />

        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password optional"
        />

        <div className="modal-actions">
          <button className="secondary-btn" onClick={onClose}>
            Cancel
          </button>

          <button
            onClick={() =>
              onCreate({
                title: title || "Untitled Board",
                password,
              })
            }
          >
            Create
          </button>
        </div>
      </div>
    </div>
  );
}

export default CreateBoardModal;