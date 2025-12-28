import express from "express";
import http from "http";
import { Server } from "socket.io";
import { exec } from "child_process";

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "*" } // allow frontend from any origin
});

const PYTHON = "python"; // or "python3" depending on your system
const PY_SCRIPT = "./mouse.py"; // path to Python script

io.on("connection", (socket) => {
  console.log("Client connected:", socket.id);


  // Mouse movement
  socket.on("move", ({ dx, dy }) => {
    exec(`${PYTHON} ${PY_SCRIPT} move ${dx} ${dy}`);
  });

  // Left click
  socket.on("left-click", () => exec(`${PYTHON} ${PY_SCRIPT} left_click`));

  // Right click
  socket.on("right-click", () => exec(`${PYTHON} ${PY_SCRIPT} right_click`));

  // Arrow keys (optional: can also be handled via keyboard)
  socket.on("move-up", () => exec(`${PYTHON} ${PY_SCRIPT} key up`));
  socket.on("move-down", () => exec(`${PYTHON} ${PY_SCRIPT} key down`));
  socket.on("move-left", () => exec(`${PYTHON} ${PY_SCRIPT} key left`));
  socket.on("move-right", () => exec(`${PYTHON} ${PY_SCRIPT} key right`));

  // Keyboard keys
  socket.on("key", (key) => exec(`${PYTHON} ${PY_SCRIPT} key ${key}`));

  // Combos (shortcuts)
  socket.on("combo", (keys) => exec(`${PYTHON} ${PY_SCRIPT} combo ${keys.join(",")}`));

  // Alt-Held mode for Alt+Tab
  socket.on("alt-tab", () => exec(`${PYTHON} ${PY_SCRIPT} alt_tab_down`));
  socket.on("tab-press", () => exec(`${PYTHON} ${PY_SCRIPT} tab_press`));
  socket.on("alt-release", () => exec(`${PYTHON} ${PY_SCRIPT} alt_up`));
});

server.listen(5000, () => console.log("Server running on port 5000"));
