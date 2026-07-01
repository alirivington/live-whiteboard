import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Home() {
  const [roomCode, setRoomCode] = useState("");
  const navigate = useNavigate();

  const createRoom = () => {
    const code = Math.random().toString(36).substring(2, 8).toUpperCase();
    navigate(`/board/${code}`);
  };

  const joinRoom = () => {
    if (!roomCode.trim()) return;
    navigate(`/board/${roomCode.toUpperCase()}`);
  };

  return (
    <div className="home">
      <div className="home-card">
        <h1>Live Whiteboard</h1>
        <p>Create a room, share the code, and draw together in real time.</p>

        <div style={{ display: "flex", gap: "12px", marginBottom: "20px" }}>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </div>

        <button className="primary-btn" onClick={createRoom}>
          Create Room
        </button>

        <div className="divider">
          <span>or</span>
        </div>

        <div className="join-box">
          <input
            type="text"
            placeholder="Room Code"
            value={roomCode}
            onChange={(e) => setRoomCode(e.target.value)}
          />

          <button onClick={joinRoom}>Join</button>
        </div>
      </div>
    </div>
  );
}

export default Home;