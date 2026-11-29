import io from "socket.io-client";

const BACKEND_PORT = 5000;

export const socket = io(`http://localhost:${BACKEND_PORT}`);
