
import exp from 'express'

const router = exp.Router()

// =====================================================
// META WEBHOOK VERIFICATION
// =====================================================

router.get('/', (req, res) => {

    const mode = req.query['hub.mode']
    const token = req.query['hub.verify_token']
    const challenge = req.query['hub.challenge']

    if (
        mode === 'subscribe' &&
        token === process.env.META_VERIFY_TOKEN
    ) {
        console.log('WEBHOOK VERIFIED')
        return res.status(200).send(challenge)
    }

    return res.sendStatus(403)
})

router.post('/', (req, res) => {
    console.log('WEBHOOK RECEIVED')
    
    const body = req.body

    console.log(JSON.stringify(body, null, 2))

    return res.status(200).send('EVENT_RECEIVED')
})

export default router
