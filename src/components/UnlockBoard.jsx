function UnlockBoard({
  title,
  password,
  setPassword,
  onUnlock,
}) {
  return (
    <div className="unlock-page">
      <div className="unlock-card">
        <h1>🔒 Protected Board</h1>

        <p>
          "{title}" is password protected.
        </p>

        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={onUnlock}>
          Unlock
        </button>
      </div>
    </div>
  );
}

export default UnlockBoard;