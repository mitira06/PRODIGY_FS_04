const socket = io();

let user = "";
let room = "";

function joinChat() {
  user = document.getElementById("username").value;
  room = document.getElementById("room").value;

  socket.emit("join_room", room);

  document.getElementById("login").style.display = "none";
  document.getElementById("chat").style.display = "block";
}

function sendMessage() {
  const msg = document.getElementById("msg").value;

  if (msg.trim() !== "") {
    socket.emit("send_message", {
      user: user,
      room: room,
      message: msg
    });
  }

  document.getElementById("msg").value = "";
}

socket.on("message", (data) => {
  const messages = document.getElementById("messages");
  const div = document.createElement("div");

  // check message owner
  if (data.startsWith(user + ":")) {
    div.className = "message sent";
  } else {
    div.className = "message received";
  }

  div.innerText = data;
  messages.appendChild(div);
  messages.scrollTop = messages.scrollHeight;
});
