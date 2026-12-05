// IMPORTS
import exp from 'express'
import cors from 'cors'
import { config } from 'dotenv'
import http from 'http'

import { initializeSocket } from './config/socket.js'

import leadRoutes from './routes/lead.routes.js'
import webhookRoutes from './routes/webhook.routes.js'

config()

const app = exp()
const PORT = process.env.PORT || 5000

const server = http.createServer(app)

// =====================================================
// MIDDLEWARE
// =====================================================

app.use(cors())
app.use(exp.json())

// =====================================================
// SOCKET.IO INITIALIZATION
// =====================================================

initializeSocket(server)

// =====================================================
// ROUTES
// =====================================================

app.get('/', (req, res) => {
    res.send('Meta Lead Backend is running!')
})

app.use('/', leadRoutes)
app.use('/webhook', webhookRoutes)

// =====================================================
// SERVER
// =====================================================

server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})
