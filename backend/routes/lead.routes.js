import exp from 'express'
import {getIO} from '../config/socket.js'

const router = exp.Router()

// Test lead route
router.get('/test-lead', (req, res) => {

    // test data
    const lead = {
        id: Date.now(),
        name: 'Rahul Sharma',
        email: 'rahul@gmail.com',
        phone: '9876543210'
    }

    const io = getIO()
    io.emit('new-lead', lead)

    res.json({ message: 'Test lead sent!', lead})
})

export default router