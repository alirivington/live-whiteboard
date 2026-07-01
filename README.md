# 🎨 Live Whiteboard

A modern real-time collaborative whiteboard application built with **React, Express, Socket.io, and MongoDB**. Users can create secure whiteboards, collaborate live, and manage boards through a modern dashboard interface.

---

## ✨ Features

- 🔐 JWT Authentication
- 👤 User Registration & Login
- 📋 Personal Dashboard
- 🎨 Real-time Collaborative Drawing
- 📁 Create, Rename & Delete Boards
- 🔒 Password Protected Boards
- 👥 Live Online User Counter
- 🖱 Real-time Cursor Tracking
- ↩️ Undo / Redo
- 🗑 Clear Canvas
- 📤 Export Canvas as Image
- 🔔 Toast Notifications
- 📱 Responsive User Interface

---

## 🖼 Screenshots

### Dashboard

> *(Add dashboard screenshot here)*

![Dashboard](screenshots/dashboard.png)

---

### Whiteboard

> *(Add board screenshot here)*

![Board](screenshots/board.png)

---

### Password Protected Board

> *(Add unlock screen screenshot here)*

![Unlock](screenshots/unlock.png)

---

### Login

> *(Add login screenshot here)*

![Login](screenshots/login.png)

---

## 🛠 Tech Stack

### Frontend

- React
- Vite
- React Router
- Socket.io Client
- Lucide React

### Backend

- Node.js
- Express.js
- Socket.io
- MongoDB
- Mongoose
- JWT
- bcryptjs

---

## 📂 Project Structure

```
live-whiteboard
│
├── public
├── server
│   ├── controllers
│   ├── database
│   ├── middleware
│   ├── models
│   ├── routes
│   └── socket
│
├── src
│   ├── api
│   ├── components
│   ├── context
│   ├── hooks
│   ├── pages
│   ├── socket
│   ├── styles
│   └── utils
│
├── .env.example
├── package.json
└── README.md
```

---

## 🚀 Getting Started

Clone the repository

```bash
git clone https://github.com/alirivington/live-whiteboard.git
```

Install dependencies

```bash
npm install
```

Create a `.env` file

```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=3001
```

Start the frontend

```bash
npm run dev
```

Start the backend

```bash
npm run server
```

---

## 🔒 Environment Variables

The project requires the following environment variables:

| Variable | Description |
|----------|-------------|
| MONGODB_URI | MongoDB Atlas connection string |
| JWT_SECRET | Secret key used to sign JWT tokens |
| PORT | Backend server port |

---

## 💡 Future Improvements

- 📝 Text Tool
- 📌 Sticky Notes
- 🖼 Image Upload
- 📄 PDF Export
- 🎨 Additional Drawing Tools
- 👥 Board Sharing Permissions
- 📱 Mobile Drawing Improvements

---

## 👨‍💻 Author

**Muhammet Ali Demir**

Junior Full Stack Developer | Game Developer

GitHub: https://github.com/alirivington

Portfolio: *(Add your portfolio link here)*

LinkedIn: *(Add your LinkedIn profile here)*

---

## 📄 License

This project is available for educational and portfolio purposes.