
import { Server } from 'socket.io'

let io

const initializeSocket = (server) => {

    io = new Server(server, {
        cors: {
            origin: "*",
            methods: ["GET", "POST"]
        }
    })

    io.on("connection", (socket) => {
        console.log("Client connected:", socket.id)

        socket.on("disconnect", () => {
            console.log("Client disconnected:", socket.id)
        })
    })

    return io
}

const getIO = () => {
    if (!io) {
        throw new Error("Socket.IO has not been initialized")
    }

    return io
}

export { initializeSocket, getIO }
