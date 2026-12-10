import { io } from "socket.io-client";

const socket = io(
  import.meta.env.VITE_SOCKET_URL ||
    import.meta.env.VITE_API_URL ||
    "https://pulsework-ai-uign.onrender.com",
  {
    withCredentials: true,
    autoConnect: false,
    auth: (cb) => {
      cb({ token: localStorage.getItem("token") });
    },
  }
);

socket.on("connect", () => {
  console.log("Socket Connected:", socket.id);
});

socket.on("connect_error", (error) => {
  console.log("Socket Connection Error:", error.message);
});

export default socket;
