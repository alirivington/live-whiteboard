const API_URL = "http://localhost:3001";

export async function getBoard(room) {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_URL}/boards/${room}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Board load failed.");
  }

  return data;
}

export async function saveBoard(room, shapes) {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_URL}/boards/${room}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      shapes,
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Board save failed.");
  }

  return data;
}

export async function createBoard({ title = "Untitled Board", password = "" } = {}) {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_URL}/boards/create`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
        body: JSON.stringify({
        title,
        password,
      }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Board create failed.");
  }

  return data;
}

export async function getMyBoards() {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_URL}/boards`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to load boards.");
  }

  return data;
}

export async function renameBoard(room, title) {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_URL}/boards/${room}/rename`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ title }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Rename failed.");
  }

  return data;
}

export async function deleteBoard(room) {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_URL}/boards/${room}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Delete failed.");
  }

  return data;
}

export async function unlockBoard(room, password) {
  const response = await fetch(`${API_URL}/boards/${room}/unlock`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      password,
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Unlock failed.");
  }

  return data;
}
export async function getBoardInfo(room) {
  const response = await fetch(`${API_URL}/boards/${room}/info`);

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to load board.");
  }

  return data;
}