import { Copy, Users, Share2, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";



function Topbar({ room, onlineUsers }) {
  const { showToast } = useToast();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const copyRoom = async () => {
    await navigator.clipboard.writeText(room);

    showToast("Room code copied");
  };

  const shareBoard = async () => {
    const url = `${window.location.origin}/board/${room}`;

    await navigator.clipboard.writeText(url);

    showToast("Board link copied");
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };



  return (
    <header className="topbar">
      <div className="topbar-left">
        <h2>Live Whiteboard</h2>
      </div>

      <div className="topbar-right">
        <span className="welcome">
          {user?.name}
        </span>

        <div className="users">
          <Users size={18} />
          <span>
            {onlineUsers} User{onlineUsers !== 1 ? "s" : ""}
          </span>
        </div>

        <div className="room-code">
          <span>{room}</span>
        </div>

        <button onClick={copyRoom}>
          <Copy size={18} />
          Copy
        </button>

         <button onClick={shareBoard}>
          <Share2 size={18} />
          Share
        </button>

        <button onClick={handleLogout}>
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </header>
  );
}

export default Topbar;